'use strict';
(() => {
  const find = id => document.getElementById(id);
  const verify = find('verify'), choose = find('choose'), heading = find('title');
  const error = find('error'), codeInput = find('recovery-code');
  const password = find('new-passcode'), confirm = find('confirm-passcode');
  const replacementField = find('replacement');
  const api = (window.MIZAN_COURSE_API || '') + '/api/instructor-recovery';
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let enteredCode = '', replacementCode = '', requestId = '';
  if (new URLSearchParams(location.search).get('from') === 'timed') {
    find('back').href = window.MIZAN_COURSE_API
      ? '../collaboration/host.html?classroom=mizan'
      : '../challenge/host?classroom=mizan';
  }
  function message(value) {
    error.textContent = value;
    error.hidden = !value;
  }
  function title(value) {
    heading.textContent = value;
    document.title = value + ' · Mizan Market';
    heading.focus();
  }
  async function send(data) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(api, {method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify(data), cache:'no-store', credentials:'omit', redirect:'error',
        referrerPolicy:'no-referrer', signal:controller.signal});
      const result = await response.json();
      if (!response.ok) throw Object.assign(new Error(result.error || 'Try again.'), {status:response.status});
      return result;
    } catch (problem) {
      if (problem.status) throw problem;
      throw new Error('The server could not confirm the request. Keep this page open and try again.');
    } finally { clearTimeout(timer); }
  }
  function setBusy(form, busy) {
    form.setAttribute('aria-busy', String(busy));
    form.querySelector('button[type=submit]').disabled = busy;
  }
  async function recoveryHash(code) {
    const value = new TextEncoder().encode('mizan/recovery/v1:' + code);
    const bytes = await crypto.subtle.digest('SHA-256', value);
    return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2,'0')).join('');
  }
  verify.addEventListener('submit', async event => {
    event.preventDefault();
    if (verify.getAttribute('aria-busy') === 'true') return;
    const supplied = codeInput.value;
    setBusy(verify,true);
    message('');
    try {
      await send({action:'verify',code:supplied});
      enteredCode = supplied;
      codeInput.value = '';
      verify.hidden = true;
      choose.hidden = false;
      title('Choose a new passcode');
      password.focus();
    } catch (problem) { message(problem.message); }
    finally { setBusy(verify,false); }
  });
  choose.addEventListener('submit', async event => {
    event.preventDefault();
    if (choose.getAttribute('aria-busy') === 'true') return;
    if (password.value !== confirm.value) {
      message('Enter the same new passcode in both fields.');
      confirm.focus();
      return;
    }
    if (password.value !== password.value.trim()) {
      message('Put spaces only between words in your new passcode.');
      password.focus();
      return;
    }
    message('');
    setBusy(choose,true);
    try {
      if (!replacementCode) {
        const bytes = crypto.getRandomValues(new Uint8Array(28));
        replacementCode = Array.from(bytes, byte => alphabet[byte % 32]).join('');
        requestId = crypto.randomUUID();
      }
      await send({action:'reset',code:enteredCode,passcode:password.value,
        replacement:await recoveryHash(replacementCode),requestId});
      password.value = confirm.value = enteredCode = '';
      choose.hidden = true;
      find('done').hidden = false;
      replacementField.value = replacementCode.match(/.{4}/g).join('-');
      replacementCode = requestId = '';
      title('Passcode reset');
    } catch (problem) {
      message(problem.message);
      if (problem.status === 403 || problem.status === 409) {
        password.value = confirm.value = enteredCode = '';
        choose.hidden = true;
        verify.hidden = false;
        replacementCode = requestId = '';
        title('Reset instructor passcode');
        codeInput.focus();
      }
    } finally { setBusy(choose,false); }
  });
  find('download').addEventListener('click', () => {
    const page = new URL(location.pathname, location.origin).href;
    const text = 'Mizan Market instructor recovery code\n\n' + replacementField.value +
      '\n\nKeep this code private. It can be used once.\n' + page + '\n';
    const url = URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'}));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Mizan-Market-recovery-' + new Date().toISOString().slice(0,10) + '.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) location.reload();
  });
  verify.querySelector('button').disabled = false;
})();

