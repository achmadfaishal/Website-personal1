/* Contact page: validates the form, then prepares the message for Gmail / email app.
   No backend needed. To switch to a form service later (Formspree, Netlify Forms),
   replace the code inside `showReady()` with a fetch() POST. */

const TO = 'achmadfaishal48@gmail.com';
const DRAFT_KEY = 'contact-draft';

const form = document.getElementById('contact-form');
const done = document.getElementById('form-done');
const summary = document.getElementById('form-summary');
const message = document.getElementById('f-message');
const count = document.getElementById('f-count');

const fields = {
  name: {
    el: document.getElementById('f-name'),
    check: (v) => (v.trim().length < 2 ? 'Enter your name (at least 2 letters).' : ''),
  },
  email: {
    el: document.getElementById('f-email'),
    check: (v) => {
      const t = v.trim();
      if (!t) return 'Enter your email so I can reply.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t) ? '' : "That email doesn't look right. Example: name@email.com.";
    },
  },
  message: {
    el: message,
    check: (v) => (v.trim().length < 10 ? 'Write a message of at least 10 characters.' : ''),
  },
};

const setError = (key, msg) => {
  const { el } = fields[key];
  const err = document.getElementById(`${el.id}-err`);
  err.textContent = msg;
  el.toggleAttribute('aria-invalid', Boolean(msg));
  el.closest('.field').classList.toggle('has-error', Boolean(msg));
};

const validate = (key) => {
  const msg = fields[key].check(fields[key].el.value);
  setError(key, msg);
  return !msg;
};

/* Validate on blur; once a field has an error, re-check while typing */
Object.keys(fields).forEach((key) => {
  const { el } = fields[key];
  el.addEventListener('blur', () => { if (el.value.trim()) validate(key); });
  el.addEventListener('input', () => {
    if (el.hasAttribute('aria-invalid')) validate(key);
    saveDraft();
  });
});

/* Character counter */
const updateCount = () => { count.textContent = message.value.length; };
message.addEventListener('input', updateCount);

/* Draft autosave (per browser tab) */
const readValues = () => ({
  name: fields.name.el.value.trim(),
  email: fields.email.el.value.trim(),
  topic: form.querySelector('input[name="topic"]:checked')?.value || 'Other',
  subject: document.getElementById('f-subject').value.trim(),
  message: message.value.trim(),
});
function saveDraft() {
  try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(readValues())); } catch (e) { /* ignore */ }
}
form.addEventListener('change', saveDraft);
document.getElementById('f-subject').addEventListener('input', saveDraft);
try {
  const d = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null');
  if (d) {
    fields.name.el.value = d.name || '';
    fields.email.el.value = d.email || '';
    document.getElementById('f-subject').value = d.subject || '';
    message.value = d.message || '';
    const r = form.querySelector(`input[name="topic"][value="${CSS.escape(d.topic || '')}"]`);
    if (r) r.checked = true;
  }
} catch (e) { /* ignore */ }
updateCount();

/* Build the email */
const buildEmail = (v) => {
  const subject = `[Portfolio] ${v.topic}${v.subject ? ` — ${v.subject}` : ''}`;
  const body = `Hi Faishal,\n\n${v.message}\n\n---\nName: ${v.name}\nEmail: ${v.email}\nTopic: ${v.topic}`;
  return { subject, body };
};

let lastEmail = null;

const showReady = (v) => {
  lastEmail = buildEmail(v);
  const s = encodeURIComponent(lastEmail.subject);
  const b = encodeURIComponent(lastEmail.body);
  document.getElementById('send-gmail').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${TO}&su=${s}&body=${b}`;
  document.getElementById('send-mailto').href = `mailto:${TO}?subject=${s}&body=${b}`;
  form.hidden = true;
  done.hidden = false;
  done.focus();
  done.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const results = Object.keys(fields).map((k) => [k, validate(k)]);
  const firstBad = results.find(([, ok]) => !ok);
  if (firstBad) {
    summary.hidden = false;
    summary.focus();
    return;
  }
  summary.hidden = true;
  showReady(readValues());
});

/* Copy message */
const status = document.getElementById('copy-status');
document.getElementById('copy-msg').addEventListener('click', async () => {
  if (!lastEmail) return;
  const text = `To: ${TO}\nSubject: ${lastEmail.subject}\n\n${lastEmail.body}`;
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Message copied. Paste it into your email or favorite chat app.';
  } catch (err) {
    status.textContent = `Couldn't copy automatically. Send it manually to ${TO}.`;
  }
});

/* Back to editing */
document.getElementById('edit-msg').addEventListener('click', () => {
  done.hidden = true;
  form.hidden = false;
  status.textContent = '';
  message.focus();
});
