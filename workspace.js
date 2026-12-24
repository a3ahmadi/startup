function createWorkspace({main,notify,find,fa,navigate,saved}) {
  const auth = document.querySelector('.auth-dialog');
  const area = document.querySelector('.user-area');
  const types = {
    design:['طراحی اختصاصی','تغییر ظاهر، چیدمان و تجربهٔ کاربری'],
    backend:['توسعهٔ بک‌اند','اتصال به پایگاه داده، حساب کاربری یا پنل مدیریت'],
    deploy:['انتشار سایت','راه‌اندازی دامنه، هاست و استقرار نسخهٔ نهایی'],
  };
  const clean = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const options = item => samples.map(s => `<option value="${s.id}" ${s.id===item.id?'selected':''}>${s.title} · ${s.summary}</option>`).join('');
  const storeKey = 'jonbesh-demo-v1';
  const profiles = new Map();
  let active;
  try {
    const entries = JSON.parse(localStorage.getItem(storeKey) || '[]');
    for (const [email,profile] of entries) profiles.set(email,profile);
    active = profiles.get(sessionStorage.getItem('jonbesh-session'));
  } catch { /* مرور خصوصی */ }
  function persist() {
    try {
      localStorage.setItem(storeKey,JSON.stringify([...profiles]));
      if (active) sessionStorage.setItem('jonbesh-session',active.email);
      else sessionStorage.removeItem('jonbesh-session');
    } catch { notify('مرورگر اجازهٔ ذخیره نمی‌دهد. داده‌ها فقط در این صفحه می‌مانند.'); }
  }
  function updateUser() {
    area.innerHTML = active ? '<a href="#account" class="secondary-button account-link">حساب من</a>' :
      '<button class="primary-button" data-auth="login">ورود <span> / ثبت‌نام</span></button>';
  }
  updateUser();

  function login(mode = 'login') {
    const signup = mode === 'register';
    const old = auth.querySelector('input[type=email]')?.value || '';
    auth.innerHTML = `<form method="dialog" class="close-form"><button class="icon-button" aria-label="بستن پنجره">×</button></form>
      <p class="kicker">حساب نمایشی جنبش</p>
      <h2 id="auth-title">${signup ? 'ساخت حساب' : 'ورود به حساب'}</h2>
      <div class="auth-tabs">
        <button data-auth="login" aria-pressed="${!signup}">ورود</button>
        <button data-auth="register" aria-pressed="${signup}">ثبت‌نام</button>
      </div>
      <form class="fields" id="auth-form">
        ${signup ? '<label>نام نمایشی<input name="nickname" required maxlength="45" placeholder="نام شما" autocomplete="off"></label>' : ''}
        <label>ایمیل آزمایشی<input type="email" name="email" required dir="ltr" maxlength="120" placeholder="name@example.com" autocomplete="off"></label>
        <small>این نسخه فقط روی همین مرورگر کار می‌کند. برای امتحان‌کردن از ایمیل نمونه استفاده کن.</small>
        <p class="feedback" role="alert"></p>
        <button class="primary-button">${signup?'ثبت‌نام':'ورود'}</button>
      </form>
      <button class="quick-login">مشاهدهٔ حساب نمونه با اشتراک فعال ←</button>`;
    const form = auth.querySelector('#auth-form');
    form.elements.email.value = old;
    function enter(profile) {
      active = profile;
      profiles.set(active.email,active);
      persist();
      updateUser();
      auth.close();
      location.hash = 'account';
    }
    auth.querySelector('.quick-login').onclick = () => enter(profiles.get('demo@example.com') || {
      name:'محسن نمونه', email:'demo@example.com', plan:'اشتراک حرفه‌ای', owned:[samples[0].id,samples[1].id], requests:[],
    });
    form.onsubmit = event => {
      event.preventDefault();
      const email = form.elements.email.value.trim().toLowerCase();
      const user = profiles.get(email);
      const error = form.querySelector('.feedback');
      if (signup && user) { error.textContent = 'این ایمیل قبلاً ثبت شده. تب ورود را انتخاب کن.'; return; }
      if (!signup && !user) { error.textContent = 'حساب محلی پیدا نشد. ابتدا ثبت‌نام کن.'; return; }
      if (signup && !form.elements.nickname.value.trim()) { error.textContent = 'نام نمایشی را بنویس.'; return; }
      enter(user || {email,name:form.elements.nickname.value.trim(),owned:[],requests:[]});
    };
    if (!auth.open) auth.showModal();
    form.querySelector('input').focus();
  }

  function account() {
    if (!active) {
      history.replaceState(null,'','#home');
      navigate();
      login();
      return 'گالری قالب‌ها';
    }
    const items = active.owned.map(find).filter(Boolean);
    main.innerHTML = `<section class="shell page workspace">
      <div class="page-head"><p class="kicker">داشبورد حساب · نمایشی</p>
        <div class="section-title"><h1>سلام، ${clean(active.name)}</h1><button class="secondary-button" id="logout">خروج از حساب</button></div></div>
      <div class="profile-grid">
        <article class="box"><h2>مشخصات حساب</h2><p>${clean(active.name)}</p><bdi>${clean(active.email)}</bdi></article>
        <article class="box"><h2>اشتراک من</h2><strong>${active.plan || 'بدون اشتراک'}</strong>
          <p>${active.plan ? 'فعال · دسترسی نمونه به دو قالب' : 'هنوز اشتراکی برای این حساب ثبت نشده است.'}</p></article>
        <article class="box"><h2>ذخیره‌های این مرورگر</h2><strong>${fa(saved.size)} طرح</strong><a href="#saved">مرور ذخیره‌ها ←</a></article>
      </div>
      <div class="section-title"><h2>قالب‌های من</h2><a href="#edit">ویرایش با هوش مصنوعی ←</a></div>
      ${items.length ? `<div class="owned">${items.map(item => `<article class="box">
        <h3><a href="#template/${item.id}">${item.title} · ${item.summary}</a></h3>
        <div class="actions"><a href="#edit/${item.id}" class="primary-button">ویرایش قالب</a><a href="./downloads/${item.id}.zip" class="secondary-button" download>کد کامل</a>
        <a href="#services/${item.id}">درخواست خدمات ←</a></div>
      </article>`).join('')}</div>` : '<p>هنوز قالبی در این حساب نداری. <a class="highlight" href="#web">مرور قالب‌ها ←</a></p>'}
      <div class="section-title"><h2>پیش‌نویس درخواست‌ها</h2><a href="#services">درخواست جدید ←</a></div>
      ${drafts(active.requests)}
      </section>`;
    main.querySelector('#logout').onclick = () => {
      active = null;
      persist();
      updateUser();
      main.replaceChildren();
      location.replace('#home');
    };
  }

  function drafts(list) {
    return list.length ? list.map(request => `<details class="box">
      <summary>${clean(request.service)} · ${clean(request.title)} · ${clean(request.date)}</summary>
      <p>${clean(request.text)}</p><small>پیش‌نویس محلی · ارسال نشده</small>
    </details>`).join('') : '<p>هنوز درخواستی ذخیره نکرده‌ای.</p>';
  }
  const guestDrafts = [];
  function services(item) {
    const list = active ? active.requests : guestDrafts;
    main.innerHTML = `<section class="shell page workspace">
      <div class="page-head"><a href="#web">قالب‌های وب ←</a><h1>درخواست خدمات</h1>
      <p>کدام بخش پروژه را می‌خواهی به تیم بسپاری؟ برای هر خدمت یک درخواست جدا بساز.</p></div>
      <form class="fields service-form">
        <div class="profile-grid">${Object.entries(types).map(([id,[label,summary]],idx)=>`
          <label class="box"><input type="radio" name="service" value="${id}" ${idx === 0?'checked':''}>
          <b>${label}</b><span>${summary}</span></label>`).join('')}</div>
        <div class="box fields">
          <label>قالب مورد نظر<select name="design">${options(item)}</select></label>
          <label>شرح درخواست<textarea name="brief" rows="4" maxlength="1800" required placeholder="مثلاً می‌خواهم رزروها در یک تقویم ثبت شوند."></textarea></label>
          <small>نسخهٔ نمایشی · پیش‌نویس ${active?'در حساب محلی':'تا بستن این صفحه'} می‌ماند و برای تیم ارسال نمی‌شود.</small>
          <button class="primary-button">ذخیرهٔ پیش‌نویس درخواست</button>
        </div>
      </form>
      <div class="section-title"><h2>پیش‌نویس‌ها</h2></div>
      <div id="requests" role="status">${drafts(list)}</div></section>`;
    main.querySelector('form').onsubmit = event => {
      event.preventDefault();
      const {brief, service, design} = event.target.elements;
      if (!brief.value.trim()) { brief.focus(); return; }
      list.unshift({title:find(design.value).title,service:types[service.value][0],date:new Date().toLocaleDateString('fa-IR'),text:brief.value.trim()});
      if (active) persist();
      brief.value = '';
      main.querySelector('#requests').innerHTML = drafts(list);
      notify('پیش‌نویس ذخیره شد');
    };
  }

  function editor(item) {
    main.innerHTML = `<section class="shell page workspace">
      <div class="page-head"><a href="#template/${item.id}">جزئیات ${item.title} ←</a>
      <h1>ویرایش با هوش مصنوعی</h1>
      <p>بگو چه تغییری می‌خواهی یا از کنترل‌های ساده استفاده کن. می‌توانی فقط یک تیتر یا رنگ را عوض کنی.</p></div>
      <div class="work-grid">
        <form class="fields box" id="customize">
          <div class="section-title"><h2>تغییرات طرح</h2><span class="kicker">نمایشی</span></div>
          <label>انتخاب قالب<select name="item">${options(item)}</select></label>
          <label>مدل پیشنهادی اپن‌ای‌آی<select name="model">
            <option>GPT-5 mini</option><option>GPT-5.2</option><option>GPT-5.2-Codex</option>
          </select></label>
          <label>درخواست یا پرامپت<textarea name="instruction" rows="3" maxlength="2400" placeholder="مثلاً رنگ دکمه آبی شود و تیتر «خانهٔ ما» باشد."></textarea></label>
          <div class="examples"><button type="button">رنگ آبی</button><button type="button">رنگ نارنجی</button><button type="button">تیتر «شروع تازه»</button></div>
          <label class="attachments">＋ انتخاب فایل‌های پروژه
            <input type="file" name="files" multiple accept=".html,.css,.js,.json,.txt,.zip,.md,.png,.jpeg,.jpg,.webp">
          </label>
          <small id="file-names">از عکس، تیتر HTML و رنگ CSS پیش‌نمایش بگیر. بقیهٔ فایل‌ها فقط ضمیمه می‌شوند.</small>
          <details class="basic"><summary>ویرایش مستقیم متن و رنگ</summary>
            <label>تیتر<input name="headline" maxlength="42"></label>
            ${item.kind==='story'?'<label>متن دکمه<input name="button" maxlength="25"></label>':''}
            <label>رنگ تأکیدی<input type="color" name="color"></label>
          </details>
          <button type="submit" class="primary-button">✦　اعمال نمونهٔ تغییرات</button>
          <small>پیش‌نمایش فقط تیتر، رنگ، دکمه و عکس را روی طرح منتخب تغییر می‌دهد. فایل‌ها اجرا یا ارسال نمی‌شوند. انتخاب مدل نمایشی است و هزینه‌ای ندارد. در نسخهٔ متصل، مصرف مدل مبنای هزینه خواهد بود.</small>
        </form>
        <div class="edit-view">
          <div class="section-title"><h2>پیش‌نمایش زنده</h2><button class="secondary-button" id="undo">بازگشت به اصل</button></div>
          ${Viewer.markup()}
          <p role="status" id="edit-note"></p>
          <div class="actions"><button class="primary-button" id="export">دریافت طرح ویرایش‌شده</button>
            <button class="secondary-button" data-copy="prompt">کپی پرامپت</button>
            <a href="#services/${item.id}">درخواست خدمات فنی ←</a></div>
          <details class="box"><summary>متن پرامپت نهایی</summary><p id="prompt"></p></details>
        </div>
      </div>
    </section>`;
    const form = main.querySelector('#customize');
    const fields = form.elements;
    const frame = main.querySelector('.viewer');
    const note = main.querySelector('#edit-note');
    const initial = Designs.build(item);
    const originalColor = initial.css.match(/--accent:(#[a-f0-9]{6})/i)[1];
    let design;
    let imageData = '';
    let revision = 0;
    function apply(message) {
      design = Designs.build(item,{
        headline:fields.headline.value.trim(), button:fields.button?.value.trim(),
        color:fields.color.value, instruction:fields.instruction.value.trim(),
      });
      if (imageData) {
        design.live = design.live.replace(/<img ([^>]*?)src="[^"]*"/g, (_,attrs)=>'<img '+attrs+'src="'+imageData+'"');
      }
      const previous = frame.dataset.device;
      Viewer.clear(frame);
      Viewer.mount(frame,item,previous === 'video' ? 'desktop' : previous,design.live);
      frame.querySelector('[data-mode=video]').hidden = true;
      main.querySelector('#prompt').textContent = design.prompt;
      note.textContent = message;
    }
    function reset() {
      revision++;
      imageData = '';
      form.reset();
      fields.headline.value = item.cover[0];
      if (fields.button) fields.button.value = item.detail[0];
      fields.color.value = originalColor;
      main.querySelector('#file-names').textContent = 'از عکس، تیتر HTML و رنگ CSS پیش‌نمایش بگیر. بقیهٔ فایل‌ها فقط ضمیمه می‌شوند.';
      apply('نسخهٔ اصلی '+item.title);
    }
    reset();
    fields.item.onchange = () => location.hash = 'edit/'+fields.item.value;
    fields.files.onchange = async () => {
      const current = ++revision;
      const files = [...fields.files.files];
      const names = main.querySelector('#file-names');
      names.textContent = files.map(file=>file.name).join('، ') || 'فایلی انتخاب نشده است.';
      const changes = [];
      imageData = '';
      for (const file of files) {
        try {
          if (!imageData && /^image\/(webp|jpeg|png)$/.test(file.type) && file.size <= 4*1024*1024 && !['widget','chart'].includes(item.kind)) {
            const data = await new Promise((ok,fail)=>{
              const reader = new FileReader();
              reader.onload = () => ok(reader.result);
              reader.onerror = fail;
              reader.readAsDataURL(file);
            });
            const check = new Image();
            check.src = data;
            await check.decode();
            if (current !== revision) return;
            imageData = data;
            changes.push('تصویر');
          }
          if (/\.(css|html|txt|md)$/i.test(file.name) && file.size <= 512*1024) {
            const text = await file.text();
            if (current !== revision) return;
            const title = text.match(/<h1\b[^>]*>\s*([^<>]{1,42})<\/h1>/i);
            const color = text.match(/(?:--accent|--brand|--primary|background-color)\s*:\s*(#[a-f0-9]{6})\b/i);
            if (title) { fields.headline.value = title[1].trim(); changes.push('تیتر'); }
            if (color) { fields.color.value = color[1]; changes.push('رنگ'); }
            if (/\.(txt|md)$/i.test(file.name)) {
              fields.instruction.value = text.slice(0,2400);
              changes.push('پرامپت');
            }
          }
        } catch { if (current===revision) names.textContent += ' · خواندن یکی از فایل‌ها ممکن نشد.'; }
      }
      if (current !== revision) return;
      if (changes.length) names.textContent += ' · دریافت شد: '+changes.join('، ');
      else if (files.length) names.textContent += ' · فقط نام فایل پیوست شد.';
      apply(changes.length ? 'اطلاعات فایل روی قالب انتخابی اعمال شد.' : 'پیش‌نمایش قالب انتخابی');
    };
    main.querySelectorAll('.examples button').forEach(button => button.onclick = () => {
      fields.instruction.value = button.textContent;
      form.requestSubmit();
    });
    fields.instruction.oninput = () => main.querySelector('#prompt').textContent = Designs.build(item,{
      headline:fields.headline.value,button:fields.button?.value,color:fields.color.value,instruction:fields.instruction.value,
    }).prompt;
    form.onsubmit = event => {
      event.preventDefault();
      const request = fields.instruction.value.trim();
      const colors = {آبی:'#7bbaff',قرمز:'#ff7979',نارنجی:'#ff9d59',بنفش:'#c8abff',سبز:'#b0f374',سفید:'#ffffff',صورتی:'#ffb2dc',زرد:'#ffe370'};
      const color = request.match(/#[a-f0-9]{6}\b/i)?.[0] || Object.entries(colors).find(([name])=>request.includes(name))?.[1];
      const title = request.match(/(?:تیتر|عنوان)[^«"\n]*[«"]([^»"\n]+)[»"]/);
      const action = request.match(/دکمه[^«"\n]*[«"]([^»"\n]+)[»"]/);
      if (color) fields.color.value = color;
      if (title) fields.headline.value = title[1].slice(0,42);
      if (action && fields.button) fields.button.value = action[1].slice(0,25);
      const status = color || title || (action && fields.button) ? 'پیش‌نمایش نمونه به‌روز شد.' :
        'برای تغییر نمایشی، یک مثال را بزن یا متن و رنگ را مستقیم ویرایش کن. درخواستت در پرامپت نهایی آمده است.';
      apply(status+' · '+fields.model.value);
    };
    main.querySelector('.basic').oninput = () => apply('ویرایش دستی');
    main.querySelector('#undo').onclick = reset;
    main.querySelector('#export').onclick = async () => {
      const link = document.createElement('a');
      link.download = item.id+'-edited.html';
      let html = design.live;
      for (const asset of [item.fallback+'.webp','Vazirmatn.woff2']) {
        const path = './assets/'+asset;
        try {
          const response = await fetch(path);
          if (!response.ok) throw Error();
          const blob = await response.blob();
          const data = await new Promise((ok,fail)=>{
            const reader = new FileReader();
            reader.onload = () => ok(reader.result);
            reader.onerror = fail;
            reader.readAsDataURL(blob);
          });
          html = html.replaceAll(path,data);
        } catch {
          html = html.replaceAll(path,asset.endsWith('.webp') ? 'cover.webp' : asset);
          note.textContent = 'برای استفادهٔ آفلاین، فایل خروجی را کنار فایل‌های استخراج‌شدهٔ قالب اصلی قرار بده.';
        }
      }
      link.href = URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    };
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-auth]');
    if (button) login(button.dataset.auth);
  });
  function render(route,id) {
    if (route === 'account') return account() || 'حساب من';
    const item = find(id) || samples[0];
    if (route === 'edit') { editor(item); return 'ویرایش با هوش مصنوعی'; }
    services(item);
    return 'درخواست خدمات';
  }
  return {render,closeDialogs(){if (auth.open) auth.close();}};
}
