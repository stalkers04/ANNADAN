import { supabase } from './supabase-client.js';
const app = await window.AnnadanReady;
if (app) {
  const form = document.querySelector('#feedback-form');
  const status = document.querySelector('#feedback-status');
  const choices = [...form.querySelectorAll('input[name="rating"]')];
  choices.forEach((choice) => choice.addEventListener('change', () => {
    choices.forEach((option) => option.closest('label').classList.toggle('selected', Number(option.value) <= Number(choice.value)));
    document.querySelector('#rating-caption').textContent = `${choice.value} out of 5 stars`;
  }));
  form.addEventListener('submit', async (event) => {
    event.preventDefault(); if (!form.reportValidity()) return;
    const data = new FormData(form); const submit = form.querySelector('button'); submit.disabled = true;
    try {
      const { error } = await supabase.from('community_feedback').insert({
        user_id: app.profile.id, topic: data.get('topic'), rating: Number(data.get('rating')), comment: String(data.get('comment') || '').trim()
      });
      if (error) throw error;
      form.reset(); choices.forEach((choice) => choice.closest('label').classList.remove('selected'));
      document.querySelector('#rating-caption').textContent = 'Select a rating from 1 to 5.';
      status.textContent = 'Thank you. Your feedback was saved.';
    } catch (error) { status.textContent = error.message || 'Could not save feedback.'; }
    finally { submit.disabled = false; }
  });
}
