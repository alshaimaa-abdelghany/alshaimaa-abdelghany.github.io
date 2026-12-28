/* CV-request composer. Drafts remain editable and nothing is sent automatically.
   Email drafts open via the visitor’s registered default mail app (mailto:).
   LinkedIn does not provide a supported public profile URL that prepopulates a private message. */
(function () {
  'use strict';
  const composer = document.getElementById('cv-composer');
  if (!composer) return;
  const email = 'alshaimaa.bi.analyst@outlook.com';
  const profile = 'https://www.linkedin.com/in/alshaimaa-al-data-artist/';
  const tabEmail = document.getElementById('channel-email');
  const tabLinkedIn = document.getElementById('channel-linkedin');
  const subjectWrap = document.getElementById('cv-subject-wrap');
  const subject = document.getElementById('cv-subject');
  const message = document.getElementById('cv-message');
  const recipient = document.getElementById('cv-recipient');
  const fields = document.getElementById('cv-fields');
  const continueLink = document.getElementById('cv-continue');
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
  function update() {
    status.textContent = '';
    if (channel === 'email') {
      continueLink.href = mailto();
      continueLink.removeAttribute('target');
      continueLink.removeAttribute('rel');
    } else {
      continueLink.href = profile;
      continueLink.target = '_blank';
      continueLink.rel = 'noopener noreferrer';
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
    continueLink.textContent = onEmail ? 'Open email draft ↗' : 'Copy draft & open LinkedIn ↗';
    copy.hidden = onEmail;
    helper.textContent = onEmail
      ? 'Opens your default email app with this editable, addressed draft. Review and press Send in your mail app.'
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
  function copyDraft() {
    const text = message.value;
    // A synchronous copy stays within the same user gesture as opening the profile.
    // It also works for local file:// previews in browsers supporting execCommand.
    const previousFocus = document.activeElement;
    const selectionStart = message.selectionStart;
    const selectionEnd = message.selectionEnd;
    let copied = false;
    try {
      message.focus();
      message.select();
      copied = document.execCommand('copy');
    } catch (_) { /* Use the Clipboard API if the legacy copy command is blocked. */ }
    if (copied) {
      message.setSelectionRange(selectionStart, selectionEnd);
      if (previousFocus && previousFocus !== message && previousFocus.focus) previousFocus.focus();
      status.textContent = 'Message copied. On AlShaimaa’s LinkedIn profile, choose Message or Connect, then paste your draft.';
      return;
    }
    if (navigator.clipboard && window.isSecureContext) {
      // Fire within the click gesture; do not delay the anchor's normal navigation.
      navigator.clipboard.writeText(text).then(() => {
        status.textContent = 'Message copied. Paste it into LinkedIn and review before sending.';
      }).catch(() => {
        message.focus(); message.select();
        status.textContent = 'Copy the selected message (Ctrl/Cmd+C), then paste it into LinkedIn.';
      });
    } else {
      message.focus(); message.select();
      status.textContent = 'Copy the selected message (Ctrl/Cmd+C), then paste it into LinkedIn.';
    }
  }
  copy.addEventListener('click', copyDraft);
  continueLink.addEventListener('click', () => {
    if (channel === 'linkedin') void copyDraft();
    else status.textContent = 'Your default mail app should open a draft. Nothing has been sent.';
  });
  update();
})();
