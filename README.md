&#x20;\<p align="center">   \<a href="[https://annadan-00.vercel.app/](https://annadan-00.vercel.app/)">     \<img src="docs/assets/annadan-community-banner.jpg" alt="Annadan community food rescue illustration" width="100%">   \</a> \</p>

\<p align="center">   \<img src="images/annadan-watermark.jpeg" alt="Annadan logo — Share Food, Spread Happiness" width="190"> \</p>

\<h1 align="center">Annadan — Community Food Rescue Platform\</h1>

\<p align="center">\<strong>Connect • Donate • Nourish\</strong>\</p>

\<p align="center">
&#x20; \<a href="[https://annadan-00.vercel.app/](https://annadan-00.vercel.app/)">\<img src="[https://img.shields.io/badge/LIVE_DEMO-Visit_Annadan-246b45?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/LIVE_DEMO-Visit_Annadan-246b45?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Visit the live Annadan application">\</a>
&#x20; \<img src="[https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-e88925?style=for-the-badge](https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-e88925?style=for-the-badge)" alt="HTML CSS JavaScript">
&#x20; \<img src="[https://img.shields.io/badge/Backend-Supabase-3f8f67?style=for-the-badge&logo=supabase&logoColor=white](https://img.shields.io/badge/Backend-Supabase-3f8f67?style=for-the-badge\&logo=supabase\&logoColor=white)" alt="Supabase">
\</p>

\<p align="center">
&#x20; \<em>A community-focused platform that helps connect food donors, receivers, NGOs, and volunteers to redistribute surplus food and reduce avoidable food waste.\</em>
\</p>

---

## 🌐 Live application

**Try Annadan:** [**https://annadan-00.vercel.app/**](https://annadan-00.vercel.app/)

The live link above opens the deployed application. The repository contains the static frontend and the Supabase integration files used by the project.

## ✨ What is Annadan?

Annadan is a community food-rescue platform built around a simple idea: good food should reach people who need it. Donors can publish surplus food listings, while receivers and NGOs can discover available food and submit requests. Volunteers can browse listings and support local coordination.

The frontend is built with HTML, CSS, and JavaScript ES modules. Supabase provides authentication and the application data layer. A Supabase Edge Function connects the authenticated Annadan Assistant to the Gemini API.

## 🧭 How it works

\<p align="center">
&#x20; \<img src="docs/assets/donation-workflow\.svg" alt="Annadan donation workflow showing donors, the platform, receivers and NGOs, volunteers, and Supabase services" width="100%">
\</p>

1. **Donors** publish surplus food listings and pickup details.
2. **Receivers and NGOs** browse available listings and submit food requests.
3. **Donors** review incoming requests and can approve, reject, or complete claims.
4. **Volunteers** can browse listings and support community coordination.

## 🚀 Features

| Feature                   | Description                                                                                                                                               |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🔐 Authentication         | Account registration, sign-in, email confirmation, and profile access through Supabase Auth.                                                              |
| 👥 Role-based experience  | Donor, receiver/NGO, volunteer, and administrator roles with different workflows.                                                                         |
| 🍲 Food donations         | Donors can publish surplus food listings with donation and pickup details.                                                                                |
| 🔎 Food discovery         | Eligible users can browse available listings and submit food requests.                                                                                    |
| 📋 Request management     | Donors can review incoming claims, approve or reject requests, and mark approved claims as completed. Requesters can review or cancel their own requests. |
| 🤝 Community partnerships | Visitors can review partner packages and submit a partnership application.                                                                                |
| 🏷️ Sponsor directory     | Active community sponsor records can be displayed in the application.                                                                                     |
| 👤 Profile and activity   | Users can review account details and activity associated with donations and requests.                                                                     |
| 💬 Community feedback     | Authenticated users can submit feedback stored in Supabase.                                                                                               |
| 🤖 Annadan Assistant      | Gemini-powered assistant for questions about the platform, donation workflows, and food safety. Google Search grounding depends on API access and quota.  |
| 📍 Location tools         | Browser location permission and a Leaflet/OpenStreetMap map showing the user's location.                                                                  |

## 🧑‍🤝‍🧑 User roles

| Role               | Main capabilities                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------------------- |
| **Donor**          | Publish food listings and manage requests received for those listings.                             |
| **Receiver / NGO** | Browse available food and request donations.                                                       |
| **Volunteer**      | Browse food listings and support coordination; food-request actions are not enabled for this role. |
| **Administrator**  | Administrative permissions are governed by the existing profile and database policies.             |

## 🛠️ Technology stack

\<p>
&#x20; \<img src="[https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=flat-square\&logo=html5\&logoColor=white)" alt="HTML5">
&#x20; \<img src="[https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=flat-square\&logo=css3\&logoColor=white)" alt="CSS3">
&#x20; \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=222](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square\&logo=javascript\&logoColor=222)" alt="JavaScript">
&#x20; \<img src="[https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square\&logo=supabase\&logoColor=white)" alt="Supabase">
&#x20; \<img src="[https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white](https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square\&logo=googlegemini\&logoColor=white)" alt="Google Gemini">
&#x20; \<img src="[https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white](https://img.shields.io/badge/Vercel-000000?style=flat-square\&logo=vercel\&logoColor=white)" alt="Vercel">
&#x20; \<img src="[https://img.shields.io/badge/Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white](https://img.shields.io/badge/Leaflet-199900?style=flat-square\&logo=leaflet\&logoColor=white)" alt="Leaflet">
\</p>

| Technology                     | Purpose                             |
| ------------------------------ | ----------------------------------- |
| HTML5, CSS3                    | Page structure, layout, and styling |
| JavaScript ES modules          | Frontend application logic          |
| Supabase Auth                  | User authentication                 |
| Supabase Postgres              | Application data                    |
| PostgreSQL RLS                 | Database access control             |
| Supabase Edge Functions (Deno) | Server-side integrations            |
| Google Gemini API              | AI assistant                        |
| Leaflet / OpenStreetMap        | Location map                        |
| Vercel                         | Static frontend hosting             |

## 📄 Application pages

| Page                             | Purpose                                                    |
| -------------------------------- | ---------------------------------------------------------- |
| `index.html`                     | Role-aware dashboard and food discovery overview           |
| `login.html` / `register.html`   | Sign-in and account registration                           |
| `auth-callback.html`             | Supabase email-confirmation callback                       |
| `create-donation.html`           | Publish a food donation (donor role)                       |
| `donations.html`                 | Browse available food and submit requests (eligible roles) |
| `requests.html`                  | Review incoming claims or the user's own food requests     |
| `profile.html` / `activity.html` | Account details and recent activity                        |
| `community-partners.html`        | Partner packages and partnership application               |
| `gemini-assistant.html`          | Gemini-powered Annadan Assistant                           |
| `feedback.html`                  | Submit community feedback                                  |
| `features.html`                  | Additional tools, checklist, map, and tracking preview     |
| `impact.html`                    | Impact summary view                                        |
| `settings.html`                  | Account and notification settings interface                |

## 💻 Run locally

This is a static frontend and does not require a frontend build step. It uses JavaScript modules, so serve the project over HTTP rather than opening HTML files directly with `file://`.

1. **Clone the repository:**

   ```bash
   git clone https://github.com/<your-username>/<your-repository>.git
   cd <your-repository>
   ```

2. **Start a local HTTP server:**

   ```bash
   python -m http.server 5500
   ```

   On Windows, you can also use `py -m http.server 5500`.

3. **Open the application:**

   ```text
   http://localhost:5500/login.html
   ```

## ☁️ Deploy to Vercel

1. Push the repository to GitHub.

2. In Vercel, select **Add New → Project** and import the repository.

3. Use the following settings:

   | Setting          | Value       |
   | ---------------- | ----------- |
   | Framework Preset | Other       |
   | Root Directory   | `./`        |
   | Build Command    | Leave empty |
   | Output Directory | `.`         |
   | Install Command  | Leave empty |

4. Deploy the project. The static frontend is served from the repository root, where `index.html` is located.

5. Configure the deployed domain in Supabase Authentication URL settings as described below.

## 🔧 Supabase configuration

The frontend connects to the Supabase project configured in `js/supabase-client.js`. Before using a separate Supabase project, update the frontend configuration and apply the SQL migrations in `supabase/migrations/` to that project.

In **Supabase Dashboard → Authentication → URL Configuration**, configure the production site URL and allow the relevant redirect URLs. For the current deployment, use:

```text
Site URL:
https://annadan-00.vercel.app

Allowed redirect URLs:
https://annadan-00.vercel.app/**
https://annadan-00.vercel.app/auth-callback.html
http://localhost:5500/**
http://127.0.0.1:5500/**
```

The registration flow uses `auth-callback.html` to complete email confirmation and establish the session in the browser.

### Gemini Assistant setup

The assistant is served through the `gemini-assistant` Supabase Edge Function. Configure the `GEMINI_API_KEY` secret in **Supabase Dashboard → Edge Functions → Secrets**. Keep the key in Supabase secrets; do not put it in frontend JavaScript, HTML, GitHub, or a public environment file.

The assistant's Google Search grounding capability may depend on the Gemini API plan, availability, and quota. If grounding is unavailable, the assistant may still respond without live search, depending on API access.

## 🔒 Database and security

The project uses Supabase tables for application data, including:

- `profiles`
- `food_listings`
- `food_claims`
- `partner_packages`
- `partner_applications`
- `community_sponsors`
- `community_feedback`

Database Row Level Security (RLS) and database-side role checks are important parts of the authorization model. Client-side visibility rules are used for the interface and must not be treated as the security boundary.

The Supabase publishable key is intended for browser use. **Never commit a Supabase secret key, service-role key, Gemini API key, or other privileged credential.** Keep server-side credentials in Supabase Edge Function Secrets.

## 🚧 Current scope and limitations

The repository includes the frontend flows and Supabase integrations described above. The following capabilities are not fully implemented as production services in this build:

- Partner package prices are proposed display prices. Submitting a partner application does not charge a user or activate a paid subscription; a payment provider and approved commercial terms are still required.
- Food image upload and managed image storage are not integrated.
- Transactional email/SMS notifications are not implemented as a general notification service; Supabase Auth emails are separate.
- Volunteer assignment and live GPS delivery tracking are not implemented. The tracking view is a preview, not a live courier-tracking system.
- The map displays the user's browser location after permission is granted. It does not plot food donations because listings currently store pickup addresses as text rather than geographic coordinates.
- Impact figures should not be presented as independently audited community-wide impact reporting.
- Food listing details are not official food-safety certification. Donations should be checked by people operating the service and handled under applicable food-safety requirements.

## 📁 Project structure

```text
.
├── index.html
├── login.html
├── register.html
├── auth-callback.html
├── create-donation.html
├── donations.html
├── requests.html
├── profile.html
├── activity.html
├── community-partners.html
├── gemini-assistant.html
├── feedback.html
├── features.html
├── impact.html
├── settings.html
├── css/
│   └── style.css
├── js/
│   ├── app-shell.js
│   ├── auth.js
│   ├── dashboard.js
│   ├── supabase-client.js
│   └── ...
├── images/
│   └── annadan-watermark.jpeg
├── docs/
│   └── assets/
│       ├── annadan-community-banner.jpg
│       └── donation-workflow.svg
└── supabase/
    ├── functions/
    │   └── gemini-assistant/
    │       └── index.ts
    └── migrations/
```

## 🤝 Contributing

Contributions, bug reports, and suggestions are welcome. When proposing a change, describe the problem, expected behavior, and steps to reproduce it. Avoid including personal data, access tokens, API keys, or other secrets in issues and pull requests.

## 📜 License

No license file is currently included in this repository. Unless a license is added, standard copyright applies and reuse should not be assumed to be permitted.

---

\<p align="center">
&#x20; \<strong>Annadan — Share Food, Spread Happiness.\</strong>
\</p>

\<p align="center">
&#x20; \<a href="[https://annadan-00.vercel.app/](https://annadan-00.vercel.app/)">Visit the Live Website\</a>
\</p>
