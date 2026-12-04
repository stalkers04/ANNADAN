import { createClient } from 'npm:@supabase/supabase-js@2.95.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

type Citation = { type?: string; title?: string; url?: string; uri?: string };
type OutputPart = { type?: string; text?: string; annotations?: Citation[] };

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return Response.json({ error: 'Method not allowed.' }, { status: 405, headers: corsHeaders });

  try {
    const authHeader = req.headers.get('Authorization') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '');
    if (!token) return Response.json({ error: 'Sign in is required.' }, { status: 401, headers: corsHeaders });

    const publishableKeys = (() => {
      try { return JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS') || '{}'); }
      catch { return {}; }
    })();
    const supabaseKey = Deno.env.get('SUPABASE_PUBLISHABLE_KEY') || Deno.env.get('SUPABASE_ANON_KEY') || publishableKeys.default || '';
    const supabase = createClient(Deno.env.get('SUPABASE_URL') ?? '', supabaseKey, {
      global: { headers: { Authorization: 'Bearer ' + token } },
    });
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) return Response.json({ error: 'Your session is invalid. Sign in again.' }, { status: 401, headers: corsHeaders });

    const body = await req.json();
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    if (!message || message.length > 4000) {
      return Response.json({ error: 'Enter a question of up to 4,000 characters.' }, { status: 400, headers: corsHeaders });
    }

    const apiKey = Deno.env.get('GEMINI_API_KEY');
    if (!apiKey) {
      return Response.json({ error: 'Gemini is not configured. Add GEMINI_API_KEY in Supabase → Edge Function Secrets.' }, { status: 503, headers: corsHeaders });
    }

    const model = Deno.env.get('GEMINI_MODEL') || 'gemini-3.8-flash';
    const projectKnowledge = [
      'ANNADAN PROJECT KNOWLEDGE:',
      '- Annadan is a community food-rescue web app connecting food donors, receiver organisations/NGOs, and volunteers to reduce food waste.',
      '- Roles are donor, NGO/receiver, volunteer, and admin.',
      '- Donors can publish food listings and review incoming claims. Only receiver/NGO/requester accounts can request food. Volunteers can browse food but cannot create requests.',
      '- Listings include title, description, category, quantity/unit, source, pickup address/instructions, pickup deadline, reservation quantity and status.',
      '- Receiver requests create pending food claims. Donors can approve or reject; request owners can cancel; approved claims can be completed by donor/admin.',
      '- The Supabase database includes profiles, food_listings, food_claims, partner_packages, partner_applications, community_sponsors and community_feedback. Row Level Security protects user data.',
      '- Community Partner display tiers are proposed monthly prices: Community Supporter ₹499, Impact Partner ₹1,499, Champion Partner ₹4,999. Join Us submits an application only; payment collection is not integrated.',
      '- Sponsor ticker shows only approved active sponsor records; never invent sponsor identities.',
      '- More Tools can show the consenting user current browser location on OpenStreetMap. Food listing addresses are not yet geocoded to map markers.',
      '- Explain onboarding, roles, donation/claim workflow, partnerships, limitations and troubleshooting. Never claim unavailable capabilities.',
      '- Food-safety content is guidance, not official certification. For food-safety, medical or emergency decisions, defer to qualified local authorities.',
      '',
      'ANSWERING RULES:',
      '1. Use the project facts above for Annadan questions; do not invent features, payments, sponsors, users or metrics.',
      '2. Answer broader questions too. For current external facts, use Google Search when available and prefer official sources.',
      '3. Include real citations returned by Google Search; never fabricate sources.',
      '4. Respond in the user language, including Bengali, Hindi or English.',
      '5. Never ask for passwords, API keys, OTPs or private user data.'
    ].join('\n');
    const prompt = projectKnowledge + '\n\nUSER QUESTION:\n' + message;

    const sendInteraction = async (useGoogleSearch: boolean) => {
      const requestBody = {
        model,
        input: prompt,
        store: false,
        ...(useGoogleSearch ? { tools: [{ type: 'google_search' }] } : {}),
      };
      const apiResponse = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify(requestBody),
      });
      const apiResult = await apiResponse.json();
      return { apiResponse, apiResult };
    };

    // Prefer live Google Search. If search grounding is blocked by tier/quota,
    // retry once without the search tool so a basic Gemini answer can still work.
    let { apiResponse: response, apiResult: result } = await sendInteraction(true);
    let searchUnavailable = false;
    if (response.status === 429) {
      console.warn('Google Search grounding was rate-limited; retrying without the search tool.');
      const fallback = await sendInteraction(false);
      response = fallback.apiResponse;
      result = fallback.apiResult;
      searchUnavailable = fallback.apiResponse.ok;
    }

    if (!response.ok) {
      const providerMessage = result?.error?.message || 'Unknown provider error';
      console.error('Gemini API error:', response.status, providerMessage);
      if (response.status === 429) {
        return Response.json({
          error: 'The Gemini API project has reached its model quota or rate limit. Check https://ai.dev/rate-limit and https://aistudio.google.com/billing. Your API key is connected correctly.'
        }, { status: 429, headers: corsHeaders });
      }
      return Response.json({
        error: 'Gemini provider rejected the request (HTTP ' + response.status + '). Check API key validity, model access and Google AI Studio usage details.'
      }, { status: 502, headers: corsHeaders });
    }

    const outputParts: OutputPart[] = (result?.steps || [])
      .filter((step: { type?: string }) => step.type === 'model_output')
      .flatMap((step: { content?: OutputPart[] }) => step.content || [])
      .filter((part: OutputPart) => part.type === 'text');
    const answer = outputParts.map((part) => part.text || '').join('\n').trim();
    const seen = new Set<string>();
    const sources = outputParts.flatMap((part) => part.annotations || [])
      .filter((citation) => citation.type === 'url_citation')
      .map((citation) => ({ title: citation.title || 'Source', url: citation.url || citation.uri || '' }))
      .filter((citation) => {
        try {
          const url = new URL(citation.url);
          if (!['https:', 'http:'].includes(url.protocol) || seen.has(url.href)) return false;
          seen.add(url.href);
          return true;
        } catch { return false; }
      });

    if (!answer) return Response.json({ error: 'Gemini returned an empty response. Try a shorter question.' }, { status: 502, headers: corsHeaders });
    return Response.json({ answer, sources, searchUnavailable }, { headers: corsHeaders });
  } catch (error) {
    console.error('Annadan Gemini function error:', error);
    return Response.json({ error: 'The assistant is temporarily unavailable.' }, { status: 500, headers: corsHeaders });
  }
});
