/* Prepare a reviewable email draft; no message is sent by this page. */
(() => {
  'use strict';
  const form = document.getElementById('contactForm');
  if (!form) return;

  const recipient = 'edunovagrievances@gmail.com';
  const status = document.getElementById('formStatus');
  const draft = document.getElementById('email-draft');
  const draftTitle = document.getElementById('draft-title');
  const subjectPreview = form.querySelector('[data-draft-subject]');
  const bodyPreview = form.querySelector('[data-draft-body]');
  const emailLink = form.querySelector('[data-draft-link]');
  const copyButton = form.querySelector('[data-copy-draft]');
  const fields = Object.fromEntries(['name', 'email', 'subject', 'message'].map(id => [id, document.getElementById(id)]));
  let preparedEmail = '';
  form.noValidate = true;

  const showError = (id, message) => {
    const error = document.getElementById(`${id}-error`);
    if (!error) return;
    error.textContent = message;
    error.hidden = !message;
    if (message) fields[id].setAttribute('aria-invalid', 'true');
    else fields[id].removeAttribute('aria-invalid');
  };

  form.addEventListener('input', event => {
    if (!Object.values(fields).includes(event.target)) return;
    showError(event.target.id, '');
    draft.hidden = true;
    preparedEmail = '';
    emailLink.setAttribute('href', `mailto:${recipient}`);
    status.textContent = '';
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries(Object.entries(fields).map(([id, field]) => [id, field.value.trim()]));
    const errors = {
      name: values.name ? '' : 'Please enter your full name.',
      email: !values.email ? 'Please enter your email address.' : !fields.email.validity.valid ? 'Please enter a valid email address.' : '',
      message: values.message ? '' : 'Please enter a message.'
    };
    Object.entries(errors).forEach(([id, message]) => showError(id, message));
    const firstInvalid = Object.keys(errors).find(id => errors[id]);
    if (firstInvalid) {
      draft.hidden = true;
      status.textContent = 'Please check the highlighted fields before preparing your email.';
      fields[firstInvalid].focus();
      return;
    }

    // Keep the subject on a single line and encode user input as mailto values.
    const subject = values.subject.replace(/[\r\n]+/g, ' ') || 'EduNova enquiry';
    const body = `Hello EduNova,\n\n${values.message}\n\nName: ${values.name}\nReply email: ${values.email}`;
    preparedEmail = `To: ${recipient}\nSubject: ${subject}\n\n${body}`;
    subjectPreview.textContent = `Subject: ${subject}`;
    bodyPreview.textContent = body;
    emailLink.setAttribute('href', `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    draft.hidden = false;
    status.textContent = 'Your draft is ready. Open your email app to review and send it, or copy the email below.';
    draftTitle.focus();
  });

  copyButton.addEventListener('click', async () => {
    if (!preparedEmail) return;
    try {
      await navigator.clipboard.writeText(preparedEmail);
      status.textContent = `Draft copied. Paste it into an email to ${recipient}, then review and send.`;
    } catch {
      status.textContent = 'Copy is unavailable here. Select and copy the draft below, or choose Open email app.';
    }
  });
})();
