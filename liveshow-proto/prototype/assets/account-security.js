/* 仅在当前查看器内存中演示账号变更；刷新查看器后恢复 Mock，不写入本地存储。 */
(async () => {
  const clone = value => JSON.parse(JSON.stringify(value));
  let host = window;
  try { if (window.parent.Luma || window.parent.document) host = window.parent; } catch (_) {}
  const state = host.__lumaAccountSecurity || (host.__lumaAccountSecurity = clone(LUMA_MOCK.accountSecurity));
  function bridge(action) {
    if (window.parent === window) return Promise.resolve(null);
    return new Promise(resolve => {
      const id = `${Date.now()}-${Math.random()}`;
      const done = event => {
        if (event.source !== window.parent || event.data?.type !== 'luma-account-reply' || event.data.id !== id) return;
        window.removeEventListener('message', done); clearTimeout(timeout); resolve(event.data.state);
      };
      const timeout = setTimeout(() => { window.removeEventListener('message', done); resolve(null); }, 500);
      window.addEventListener('message', done);
      window.parent.postMessage({ type: 'luma-account-state', action, id, state: action === 'save' ? clone(state) : null }, '*');
    });
  }
  const ready = bridge('read').then(saved => {
    if (saved) Object.assign(state, saved);
    state.providers = { ...clone(LUMA_MOCK.accountSecurity.providers), ...state.providers };
  });
  const labels = { phone: '手机号', email: '邮箱' };
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const count = () => Number(Boolean(state.phone)) + Number(Boolean(state.email)) + Object.values(state.providers).filter(item => item.account).length;
  const locked = kind => Boolean(state[kind]?.nextChangeAt && Date.now() < state[kind].nextChangeAt);
  const verificationContacts = flow => flow.mode === 'change' && state[flow.kind] ? [flow.kind] : [];
  const date = value => { const d = new Date(value); return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()} ${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`; };
  async function go(file) { await bridge('save'); location.href = file; }
  function scenario(name) {
    Object.assign(state, clone(LUMA_MOCK.accountSecurity));
    delete state.flow; delete state.proof;
    if (name === 'tiktok') {
      state.phone = null; state.email = null; state.hasPassword = false;
      Object.entries(state.providers).forEach(([key, provider]) => provider.account = key === 'tiktok' ? provider.candidate : null);
    }
    if (name === 'phone' || name === 'email') {
      state[name === 'phone' ? 'email' : 'phone'] = null;
      Object.values(state.providers).forEach(provider => provider.account = null);
    }
  }
  let timer, sendState;
  function stopTimer() { clearInterval(timer); timer = null; sendState = null; }
  function codeForm(scope, valid, complete, options = {}) {
    const code = scope.querySelector('[name="code"]'), send = scope.querySelector('[data-send]'), submit = scope.querySelector('[type="submit"]'), error = scope.querySelector('[data-error]');
    let sentTo = '', expires = 0, attempts = 0;
    function sync() {
      code.value = code.value.replace(/\D/g, '').slice(0, 6);
      send.disabled = Boolean(timer) || !valid();
      submit.disabled = !valid() || !sentTo || !/^\d{6}$/.test(code.value);
    }
    send.onclick = () => {
      error.textContent = '';
      if (!valid()) return;
      if (options.result?.() === '发送失败') { error.textContent = '验证码发送失败，请重试'; return; }
      sentTo = options.destination(); expires = Date.now() + 300000; attempts = 0;
      let left = 60; send.disabled = true; send.textContent = '60s';
      timer = setInterval(() => { send.textContent = `${--left}s`; if (!left) { stopTimer(); send.textContent = '重新获取'; sync(); } }, 1000);
      sendState = { expire() { expires = 0; } };
      Luma.toast('验证码已发送'); sync();
    };
    scope.addEventListener('input', sync);
    scope.onsubmit = event => {
      event.preventDefault(); error.textContent = '';
      if (!valid() || !sentTo || sentTo !== options.destination()) { error.textContent = '请获取当前联系方式的验证码'; return; }
      if (Date.now() >= expires || options.result?.() === '验证码过期') { error.textContent = '验证码已过期，请重新获取'; return; }
      if (code.value !== '123456' || options.result?.() === '验证码错误') {
        attempts += 1; error.textContent = attempts >= 5 ? '错误次数过多，请重新获取验证码' : '验证码错误，请重试';
        if (attempts >= 5) { sentTo = ''; sync(); } return;
      }
      complete(error);
    };
    sync();
    return { reset() { sentTo = ''; expires = 0; code.value = ''; error.textContent = ''; stopTimer(); send.textContent = '获取验证码'; sync(); } };
  }
  function modal(title, message, confirm, action = '确认解绑') {
    document.querySelector('#securityDialog')?.remove();
    const dialog = document.createElement('dialog'); dialog.id = 'securityDialog'; dialog.className = 'security-dialog';
    dialog.setAttribute('aria-label', title);
    dialog.innerHTML = `<div class="security-dialog-card"><h2>${escape(title)}</h2><p>${escape(message)}</p><div class="security-dialog-actions"><button type="button" data-cancel>取消</button><button type="button" data-confirm>${action}</button></div></div>`;
    document.body.append(dialog);
    const close = () => dialog.remove();
    dialog.querySelector('[data-cancel]').onclick = close;
    dialog.querySelector('[data-confirm]').onclick = () => { close(); confirm(); };
    dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
    dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
    dialog.showModal(); dialog.querySelector('[data-cancel]').focus();
  }
  window.AccountSecurity = { state, count, locked, verificationContacts, scenario, go, escape, date, ready };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (event.defaultPrevented || !link || link.target === '_blank' || !/\.html(?:[?#]|$)/.test(link.getAttribute('href'))) return;
    event.preventDefault();
    if (link.getAttribute('href') === 'settings.html') { delete state.flow; delete state.proof; }
    go(link.getAttribute('href'));
  });
  await ready;
  if (document.body.dataset.passwordPage) {
    const form = document.querySelector('#form'), code = document.querySelector('#code'), send = document.querySelector('#sendCode'), submit = document.querySelector('#submit'), error = document.querySelector('#error');
    const password = document.querySelector('#password'), confirmation = document.querySelector('#confirmPassword'), currentPassword = document.querySelector('#currentPassword');
    let selected = '', sentTo = '', expires = 0;
    function availableContacts() {
      const available = ['phone', 'email'].filter(kind => state[kind]);
      selected = available.includes(selected) ? selected : available[0] || '';
      document.querySelectorAll('[data-contact]').forEach(button => {
        button.hidden = !state[button.dataset.contact];
        button.classList.toggle('active', button.dataset.contact === selected);
        button.onclick = () => { selected = button.dataset.contact; sentTo = ''; code.value = ''; error.textContent = ''; stopTimer(); if (send) send.textContent = '获取验证码'; availableContacts(); };
      });
      const value = document.querySelector('#contactValue');
      if (value) value.textContent = state[selected]?.masked || '请先绑定手机号或邮箱';
      if (send) send.disabled = !selected || Boolean(timer);
      if (code) code.disabled = !selected;
      syncPassword();
    }
    function validPassword(value) { return value.length >= 8 && value.length <= 20 && [/[a-z]/i, /\d/, /[^a-z\d]/i].filter(pattern => pattern.test(value)).length >= 2; }
    password.maxLength = confirmation.maxLength = 20;
    password.placeholder = '8–20 位，至少包含两种字符';
    function syncPassword() {
      if (code) code.value = code.value.replace(/\D/g, '').slice(0, 6);
      submit.disabled = !validPassword(password.value) || !confirmation.value || (currentPassword ? !currentPassword.value : !selected || !sentTo || !/^\d{6}$/.test(code.value));
    }
    if (send) send.onclick = () => {
      if (!selected) return;
      sentTo = selected; expires = Date.now() + 300000;
      let left = 60; send.disabled = true; send.textContent = '60s'; Luma.toast('验证码已发送');
      timer = setInterval(() => { send.textContent = `${--left}s`; if (!left) { stopTimer(); send.disabled = false; send.textContent = '重新获取'; } }, 1000);
      syncPassword();
    };
    form.addEventListener('input', syncPassword);
    form.onsubmit = event => {
      event.preventDefault(); error.textContent = '';
      if (!validPassword(password.value)) { error.textContent = '密码须为 8–20 位，至少包含字母、数字、符号中的两种'; return; }
      if (!currentPassword && (!selected || selected !== sentTo || code.value !== '123456' || Date.now() >= expires)) { error.textContent = '验证码错误或已过期，请重试'; return; }
      if (currentPassword && password.value === currentPassword.value) { error.textContent = '新密码不能与当前密码相同'; return; }
      if (password.value !== confirmation.value) { error.textContent = '两次输入的密码不一致'; return; }
      const setting = document.body.dataset.passwordPage === 'set'; state.hasPassword = true;
      Luma.toast(setting ? '密码设置成功' : '密码更新成功，请重新登录');
      setTimeout(() => go(setting ? 'settings.html' : '../auth/auth-login-register.html'), 500);
    };
    availableContacts();
    Luma.registerStates({ 账号绑定: { 当前状态: availableContacts, 仅手机号: () => { scenario('phone'); sentTo = ''; availableContacts(); }, 仅邮箱: () => { scenario('email'); sentTo = ''; availableContacts(); }, 已绑定手机号和邮箱: () => { scenario('default'); sentTo = ''; availableContacts(); }, 仅TikTok: () => { scenario('tiktok'); sentTo = ''; availableContacts(); } } });
  }
  const page = document.body.dataset.accountPage;
  const content = document.querySelector('#securityContent') || document.querySelector('#socialAccounts');
  if (!page || !content) return;
  const title = document.querySelector('#securityTitle');
  let result = '成功', socialResult = '成功', verificationMethod = '';
  const codeFields = `<label class="field"><span>验证码</span><span class="input-row"><input name="code" inputmode="numeric" maxlength="6" placeholder="输入 6 位验证码" autocomplete="one-time-code" required><button type="button" data-send>获取验证码</button></span></label>`;
  const errorField = '<p class="form-error" data-error role="status" aria-live="polite"></p>';
  function requestVerification(kind, mode) {
    state.flow = { kind, mode }; delete state.proof;
    if (mode === 'bind') { state.flow.stage = 'edit'; renderContact(kind, true); return; }
    go('account-security-verify.html');
  }
  function renderContact(kind, edit = false) {
    stopTimer();
    const current = state[kind], label = labels[kind];
    title.textContent = edit ? `${current ? '更换' : '绑定'}${label}` : label;
    document.querySelector('.back').href = 'settings.html';
    if (!edit) {
      content.innerHTML = `<section class="form-wrap"><p class="form-intro">${current ? `已绑定${label}` : `尚未绑定${label}`}</p>${current ? `<p class="security-value">${escape(current.masked)}</p>` : ''}<button class="submit" id="contactAction" type="button" ${locked(kind) ? 'disabled' : ''}>${current ? '更换' : '绑定'}${label}</button><p class="security-note" style="margin-left:0;margin-right:0">${locked(kind) ? `可再次更换时间：${date(current.nextChangeAt)}。` : ''}${label}绑定后仅支持更换。每次成功更换后，30 天内不能再次更换；首次绑定不受限。</p></section>`;
      document.querySelector('#contactAction').onclick = () => requestVerification(kind, current ? 'change' : 'bind');
      return;
    }
    if (current && locked(kind)) { renderContact(kind); return; }
    const flow = state.flow;
    if (current && (!state.proof || state.proof.kind !== kind || state.proof.expires <= Date.now())) { renderContact(kind); return; }
    content.innerHTML = `<form class="form-wrap" id="contactForm"><p class="form-intro">${current ? `当前${label}：${escape(current.masked)}<br>` : ''}验证${current ? '新' : ''}${label}后完成${current ? '更换' : '绑定'}。</p>${kind === 'phone' ? `<label class="field"><span>国家／地区区号</span><span class="input-row"><button type="button" id="countryButton">${escape(flow?.dialCode || '+62')} ›</button></span></label>` : ''}<label class="field"><span>${current ? '新' : ''}${label}</span><span class="input-row"><input id="contactInput" type="${kind === 'phone' ? 'tel' : 'email'}" ${kind === 'phone' ? 'inputmode="numeric" maxlength="15"' : 'maxlength="254"'} placeholder="输入${current ? '新' : ''}${label}" autocomplete="${kind === 'phone' ? 'tel-national' : 'email'}" required></span></label>${codeFields}<p class="field-hint">${current ? '完成前，原绑定仍然有效。' : '绑定至当前账号，不会创建新账号。'}</p><button class="submit" type="submit" disabled>确认${current ? '更换' : '绑定'}</button>${errorField}</form>`;
    const form = document.querySelector('#contactForm'), input = document.querySelector('#contactInput');
    input.value = flow?.draft || '';
    const valid = () => kind === 'phone' ? /^\d{8,15}$/.test(input.value) : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    if (kind === 'phone') {
      input.addEventListener('input', () => input.value = input.value.replace(/\D/g, ''));
      document.querySelector('#countryButton').onclick = () => {
        state.flow.draft = input.value;
        const params = new URLSearchParams({ purpose: 'binding', dialCode: state.flow.dialCode || '+62' });
        go(`../auth/auth-country-select.html?${params}`);
      };
    }
    codeForm(form, valid, error => {
      if (current && (!state.proof || state.proof.kind !== kind || state.proof.expires <= Date.now())) { error.textContent = '身份验证已过期，请返回重新验证'; return; }
      if (locked(kind)) { renderContact(kind); return; }
      if (result === '已被占用') { error.textContent = `该${label}已绑定其他账号，请更换`; return; }
      if (result === '网络异常') { error.textContent = '网络异常，请重试'; return; }
      const value = input.value.trim(), dialCode = state.flow?.dialCode || '+62';
      if (current && value === current.value && (kind === 'email' || dialCode === current.dialCode)) { error.textContent = `新${label}不能与当前绑定相同`; return; }
      const masked = kind === 'phone' ? `${dialCode} ${value.slice(0, 3)}****${value.slice(-4)}` : `${value.slice(0, 2)}***@${value.split('@')[1]}`;
      state[kind] = { value, masked, ...(kind === 'phone' ? { dialCode } : {}), nextChangeAt: current ? Date.now() + 30 * 86400000 : null };
      delete state.proof; delete state.flow;
      Luma.toast(`${label}${current ? '更换' : '绑定'}成功`); renderContact(kind);
    }, { destination: () => `${state.flow?.dialCode || ''}:${input.value.trim()}`, result: () => result });
  }
  function renderSocial() {
    document.querySelector('#securityDialog')?.remove();
    stopTimer();
    content.innerHTML = Object.entries(state.providers).map(([key, provider]) => `<label class="security-row"><strong>${provider.name}</strong><small title="${escape(provider.account || '未绑定')}">${escape(provider.account || '未绑定')}</small><span class="security-switch"><input type="checkbox" role="switch" aria-label="${provider.name}绑定" data-provider="${key}" ${provider.account ? 'checked' : ''}><i></i></span></label>`).join('');
    content.querySelectorAll('[data-provider]').forEach(input => input.onchange = () => {
      const key = input.dataset.provider, provider = state.providers[key];
      input.checked = Boolean(provider.account);
      if (!provider.account) { bindProvider(key); return; }
      if (count() <= 1) {
        modal('暂时无法解绑', '这是当前账号唯一可用的登录方式，请先绑定其他登录方式。', () => go('account-phone.html'), '去绑定');
        return;
      }
      modal(`解绑 ${provider.name}？`, `解绑后，不能再通过此 ${provider.name} 账号登录 Luma Live。`, () => {
        if (count() <= 1) { renderSocial(); Luma.toast('请先绑定其他登录方式'); return; }
        if (socialResult === '网络异常') { Luma.toast('解绑失败，请重试'); return; }
        provider.account = null; renderSocial(); Luma.toast('已解绑');
      });
    });
  }
  function bindProvider(key) {
    const provider = state.providers[key];
    // 原型仅模拟第三方授权结果，不绘制或唤起第三方授权界面。
    if (socialResult !== '成功') {
      Luma.toast(socialResult === '已被占用' ? '该第三方账号已绑定其他账号' : socialResult === '取消授权' ? '已取消授权' : '授权失败，请重试');
      return;
    }
    provider.account = provider.candidate; renderSocial(); Luma.toast('绑定成功');
  }
  function finishVerification() {
    const flow = state.flow || { kind: 'phone', mode: 'change' };
    state.proof = { kind: flow.kind, expires: Date.now() + 10 * 60000 };
    state.flow = { ...flow, stage: 'edit' };
    go(`account-${flow.kind}.html`);
  }
  function renderVerify(method) {
    stopTimer(); title.textContent = '安全验证';
    const flow = state.flow || (state.flow = { kind: 'phone', mode: 'change' });
    document.querySelector('.back').href = `account-${flow.kind}.html`;
    const available = verificationContacts(flow);
    verificationMethod = available.includes(method) ? method : available[0] || '';
    content.innerHTML = `<section class="form-wrap"><p class="form-intro">${flow.mode === 'bind' ? '绑定' : '更换'}${labels[flow.kind]}前，请先验证身份。</p><div id="verifyOptions"></div><div id="verifyForm"></div></section>`;
    const options = document.querySelector('#verifyOptions');
    available.forEach(key => {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'security-row';
      const label = labels[key], account = state[key].masked;
      button.innerHTML = `<span><strong>${label}验证</strong><small>${escape(account)}</small></span><span>${verificationMethod === key ? '✓' : '›'}</span>`;
      button.onclick = () => renderVerify(key); options.append(button);
    });
    const slot = document.querySelector('#verifyForm');
    if (available.includes(verificationMethod)) {
      slot.innerHTML = `<form id="verifyCodeForm"><hr class="security-divider"><p class="form-intro">验证码发送至 ${escape(state[verificationMethod].masked)}</p>${codeFields}<button class="submit" type="submit" disabled>验证并继续</button>${errorField}</form>`;
      codeForm(slot.querySelector('form'), () => true, () => finishVerification(), { destination: () => verificationMethod, result: () => result });
    } else slot.innerHTML = '<p class="form-intro">尚未绑定手机号或邮箱。</p><a class="security-secondary" href="settings.html">返回设置</a>';
  }
  if (page === 'phone' || page === 'email') {
    const edit = state.flow?.kind === page && state.flow.stage === 'edit';
    renderContact(page, edit);
    const show = name => { scenario(name); result = '成功'; renderContact(page); };
    const showForm = () => { scenario('default'); state.flow = { kind: page, mode: 'change', stage: 'edit' }; state.proof = { kind: page, expires: Date.now() + 600000 }; renderContact(page, true); };
    Luma.registerStates({ 绑定状态: { 当前状态: () => renderContact(page, state.flow?.kind === page && state.flow.stage === 'edit'), 未绑定: () => show('tiktok'), 已绑定: () => show('default'), '30天内不可更换': () => { scenario('default'); state[page].nextChangeAt = Date.now() + 30 * 86400000; renderContact(page); }, 输入新绑定: showForm }, 提交结果: Object.fromEntries(['成功', '验证码错误', '验证码过期', '发送失败', '已被占用', '网络异常'].map(name => [name, () => { result = name; if (name === '验证码过期') sendState?.expire(); }])) });
  }
  if (page === 'settings') {
    AccountSecurity.renderSocial = renderSocial;
    renderSocial();
    Luma.registerStates({ 第三方视图: { 默认: renderSocial, 解绑确认: () => { scenario('default'); window.syncAccountSecurity(); document.querySelector('[data-provider="tiktok"]').click(); }, 最后登录方式限制: () => { scenario('tiktok'); window.syncAccountSecurity(); document.querySelector('[data-provider="tiktok"]').click(); } }, 授权结果: Object.fromEntries(['成功', '取消授权', '已被占用', '网络异常'].map(name => [name, () => socialResult = name])) });
  }
  if (page === 'verify') {
    renderVerify();
    const showChange = kind => { scenario('default'); state.flow = { kind, mode: 'change' }; renderVerify(); };
    Luma.registerStates({ 操作场景: { 当前操作: () => renderVerify(), 更换手机号: () => showChange('phone'), 更换邮箱: () => showChange('email') }, 验证结果: Object.fromEntries(['成功', '验证码错误', '验证码过期', '发送失败'].map(name => [name, () => result = name])) });
  }
})();
