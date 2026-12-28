/* CV-request composer. Drafts remain editable and nothing is sent automatically.
   Outlook.com web compose supports URL parameters on compatible signed-in browsers.
   LinkedIn does not provide a supported public profile URL that prepopulates a private message. */
(function () {
  'use strict';
  const composer = document.getElementById('cv-composer');
  if (!composer) return;
  const email = 'alshaimaa.bi.analyst@outlook.com';
  const profile = 'https://www.linkedin.com/in/al-shaimaa-gamal-abdelghany-592180159/';
  const tabEmail = document.getElementById('channel-email');
  const tabLinkedIn = document.getElementById('channel-linkedin');
  const subjectWrap = document.getElementById('cv-subject-wrap');
  const subject = document.getElementById('cv-subject');
  const message = document.getElementById('cv-message');
  const recipient = document.getElementById('cv-recipient');
  const fields = document.getElementById('cv-fields');
  const continueLink = document.getElementById('cv-continue');
  const fallback = document.getElementById('cv-fallback');
  const helper = document.getElementById('cv-helper');
  const copy = document.getElementById('cv-copy');
  const status = document.getElementById('cv-status');
  const preferred = {
    email: 'Hi AlShaimaa,\n\nI came across your portfolio and would love to learn more about your professional experience and technical expertise.\n\nCould you please share your latest CV?\n\nThank you!',
    linkedin: 'Hi AlShaimaa,\n\nI discovered your portfolio and would love to learn more about your Data & AI engineering experience. Would you be happy to share your latest CV?\n\nThank you!'
  };
  const saved = {email: {subject: subject.value, message: message.value}, linkedin: {message: preferred.linkedin}};
  let channel = 'email';
  function mailto() {
    return 'mailto:' + email + '?subject=' + encodeURIComponent(subject.value) + '&body=' + encodeURIComponent(message.value);
  }
  function outlookUrl() {
    const params = new URLSearchParams({to: email, subject: subject.value, body: message.value});
    return 'https://outlook.live.com/mail/0/deeplink/compose?' + params.toString();
  }
  function update() {
    status.textContent = '';
    if (channel === 'email') {
      continueLink.href = outlookUrl();
      fallback.href = mailto();
    } else {
      continueLink.href = profile;
    }
  }
  function setChannel(next) {
    if (next === channel) return;
    saved[channel] = {subject: subject.value, message: message.value};
    channel = next;
    subject.value = next === 'email' ? (saved.email.subject || 'CV Request | AlShaimaa Abdelghany') : '';
    message.value = saved[next].message;
    const onEmail = next === 'email';
    tabEmail.setAttribute('aria-selected', String(onEmail));
    tabLinkedIn.setAttribute('aria-selected', String(!onEmail));
    tabEmail.tabIndex = onEmail ? 0 : -1;
    tabLinkedIn.tabIndex = onEmail ? -1 : 0;
    subjectWrap.hidden = !onEmail;
    fields.setAttribute('aria-labelledby', onEmail ? 'channel-email' : 'channel-linkedin');
    recipient.textContent = onEmail ? email : 'AlShaimaa Abdelghany · LinkedIn profile';
    continueLink.textContent = onEmail ? 'Continue in Outlook ↗' : 'Copy draft & open LinkedIn ↗';
    fallback.hidden = !onEmail;
    copy.hidden = onEmail;
    helper.textContent = onEmail
      ? 'Opens an addressed, editable draft in Outlook.com where supported. Sign-in may be required. If it doesn’t open, use your mail app below. You must review and press Send yourself.'
      : 'LinkedIn does not support reliably pre-filling private messages from a portfolio link. We’ll copy this draft and open AlShaimaa’s profile. Choose Message, paste, review and send there.';
    update();
  }
  tabEmail.addEventListener('click', () => setChannel('email'));
  tabLinkedIn.addEventListener('click', () => setChannel('linkedin'));
  [tabEmail, tabLinkedIn].forEach(tab => tab.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const next = tab === tabEmail ? tabLinkedIn : tabEmail;
    next.click();
    next.focus();
  }));
  subject.addEventListener('input', update);
  message.addEventListener('input', update);
  async function copyDraft() {
    const text = message.value;
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else {
        message.focus(); message.select();
        if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
      }
      status.textContent = 'Draft copied. Paste it into a LinkedIn message and review before sending.';
    } catch (_) {
      message.focus(); message.select();
      status.textContent = 'Select and copy the highlighted draft (Ctrl/Cmd+C), then paste it into LinkedIn.';
    }
  }
  copy.addEventListener('click', copyDraft);
  continueLink.addEventListener('click', () => {
    if (channel === 'linkedin') void copyDraft();
    else status.textContent = 'An Outlook compose window should open. Sign in if prompted; nothing has been sent.';
  });
  update();
})();
