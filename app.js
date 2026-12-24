(() => {
  const number = new Intl.NumberFormat('fa-IR');
  const fa = value => number.format(value);
  const main = document.querySelector('#main');
  const dialog = document.querySelector('.demo-dialog');
  const stage = dialog.querySelector('.demo-stage');
  const controls = dialog.querySelector('.demo-controls');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const descriptions = {
    story: 'نمای اصلی و بخش جزئیات را در این قالب امتحان کن.',
    motion: 'حرکت تصویر را پخش یا متوقف کن.',
    tilt: 'با جابه‌جا کردن لغزنده، زاویهٔ دید طرح را تغییر بده.',
    chart: 'بازهٔ زمانی را عوض کن تا نمودار به‌روز شود. داده‌ها نمونه‌اند.',
    widget: 'با کنترل داخل پیش‌نمایش کار کن.',
  };
  const icons = {
    search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
    save: '<path d="M5 5q0-2 2-2h10q2 0 2 2v16l-7-5-7 5z"/>',
    all: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
    list: '<path d="M3 4h7v16H3zM14 4h7v16h-7z"/>',
    featured: '<path d="m12 2 2.8 7 7.2 3-7.2 2.7L12 22l-2.7-7.3L2 12l7.3-3z"/>',
    popular: '<path d="M13 2c1 6-7 7-4 12 2-1 4-3 5-6 7 5 6 14-2 14S1 14 6 9c0 3 1 3 1 3C6 8 10 5 13 2Z"/>',
    new: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l-3 2"/>',
    web: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 6.5h.3m3 0h.3"/>',
    motion: '<path d="M2 7q5-6 10 0t10 0M2 12q5-6 10 0t10 0M2 17q5-6 10 0t10 0"/>',
    parts: '<path d="m12 2 4 4-4 4-4-4zm0 12 4 4-4 4-4-4zM2 12l4-4 4 4-4 4zm12 0 4-4 4 4-4 4z"/>',
    dashboard: '<path d="M4 20V9m8 11V4m8 16v-6"/>',
    '3d': '<path d="m12 2 9 5v10l-9 5-9-5V7zm-9 5 9 5 9-5m-9 5v10"/>',
    section: '<rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/>',
    share: '<path d="m10 13 4-4M7 10l-2 2a5 5 0 0 0 7 7l2-2m3-3 2-2a5 5 0 0 0-7-7l-2 2"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H4v12h1"/>',
  };
  function icon(key) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
  }
  document.querySelectorAll('[data-icon]').forEach(node => node.innerHTML = icon(node.dataset.icon));
  document.querySelector('[data-search]').innerHTML = icon('search');

  const find = id => samples.find(sample => sample.id === id);
  const imagePath = id => `./assets/${id}.webp`;
  const source = id => `https://images.unsplash.com/photo-${photos[id]}`;
  function setPhoto(image, sample) {
    if (photos[sample.id]) {
      image.addEventListener('error', () => {
        image.src = imagePath(sample.fallback);
        image.classList.add('offline');
      }, {once:true});
      image.style.background = 'center / cover url("' + imagePath(sample.fallback) + '")';
      image.addEventListener('load', () => image.style.removeProperty('background'), {once:true});
      image.src = source(sample.id) + '?auto=format&fit=crop&w=1200&h=750&q=80';
    } else image.src = imagePath(sample.fallback);
  }
  function loadPhotos(container) {
    container.querySelectorAll('img[data-photo]').forEach(img => setPhoto(img, find(img.dataset.photo)));
  }

  const saved = new Set();
  try {
    const ids = JSON.parse(localStorage.getItem('jonbesh-saved') || '[]');
    if (Array.isArray(ids)) ids.filter(find).forEach(id => saved.add(id));
  } catch { /* مرور خصوصی */ }

  let toastTimer;
  function notify(message) {
    const toast = document.querySelector('.toast');
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.hidden = true, 2500);
  }
  function saveButton(sample, large = false) {
    return `<button class="save ${large ? 'secondary-button' : ''}" data-save="${sample.id}" aria-pressed="${saved.has(sample.id)}" aria-label="ذخیرهٔ ${sample.title}">${icon('save')}${large ? 'ذخیره' : ''}</button>`;
  }
  function toggleSaved(id) {
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    try {
      localStorage.setItem('jonbesh-saved', JSON.stringify([...saved]));
      notify(saved.has(id) ? 'به ذخیره‌ها اضافه شد' : 'از ذخیره‌ها حذف شد');
    } catch { notify('تغییرات فقط تا بستن این صفحه می‌ماند.'); }
    document.querySelectorAll(`[data-save="${id}"]`).forEach(btn => btn.setAttribute('aria-pressed', saved.has(id)));
    if (route === 'saved') updateGrid();
  }

  function widget(item, live = false) {
    const inert = live ? '' : 'inert';
    if (item.id === 'switch') return `<div class="widget" ${inert}><button role="switch" aria-checked="false">${item.cover[0]} <i></i></button></div>`;
    if (item.id === 'accordion') return `<div class="widget" ${inert}><details><summary>${item.cover[0]}</summary>${item.detail[1]}</details></div>`;
    return `<div class="widget" ${inert}><button class="primary-button" aria-pressed="false">${item.cover[0]}</button></div>`;
  }
  function preview(item, eager = false) {
    if (item.kind === 'widget') return widget(item);
    const photo = `<img alt="" data-photo="${item.id}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
    if (item.style === 'plain') return photo;
    return `${photo}<div class="mock ${item.style}" aria-hidden="true">
      <div class="mock-header"><b>${item.title}</b><span>خانه　　 درباره　　 تماس</span><i></i></div>
      <div class="mock-copy"><strong>${item.cover[0]}</strong><small>${item.detail[0]}　←</small></div>
    </div>`;
  }
  function card(item) {
    return `<article class="card">
      <a class="card-media" aria-label="جزئیات ${item.title}" href="#template/${item.id}">${preview(item)}</a>
      ${saveButton(item)}
      <div class="card-body">
        <div class="card-copy"><h3><a href="#template/${item.id}">${item.title}</a></h3><p>${item.summary}</p></div>
        <button class="primary-button card-demo" data-demo="${item.id}" aria-label="دیدن دمو: ${item.title}">دیدن دمو <span class="arrow" aria-hidden="true">↖</span></button>
      </div>
    </article>`;
  }

  const library = {home:'گالری قالب‌ها', web:'قالب‌های وب', motion:'پس‌زمینه‌ها', parts:'اجزای رابط', section:'بخش‌های سایت', dashboard:'داشبوردها', saved:'ذخیره‌ها'};
  const sorts = {featured:'برگزیده‌ها', popular:'محبوب‌ترین‌ها', new:'تازه‌ترین‌ها'};
  const groups = ['web','motion','parts','section','dashboard'];
  const inSection = (item,key) => key === 'home' || (key === 'saved' ? saved.has(item.id) : item.tags.includes(key));
  const size = 12;
  let route, params, activeCategory, sort, page;
  let gridSize = 3;

  function hero() {
    return `<section class="hero" aria-labelledby="headline">
      <div class="wings" aria-hidden="true"><img src="./assets/hero.webp" alt="" fetchpriority="high"><img src="./assets/hero.webp" alt=""></div>
      <div class="hero-content">
        <p class="eyebrow"><i></i>گالری قالب‌های تعاملی</p>
        <h1 id="headline">طراحی وب <em>در حرکت.</em></h1>
        <p class="hero-description">قالب‌های وب، پس‌زمینه‌ها و اجزای تعاملی را کشف کن.</p>
        <div class="hero-actions">
          <button class="primary-button" data-demo="madar"><span class="play-icon" aria-hidden="true"></span>دیدن دمو</button>
          <a class="secondary-button" href="#web">مرور قالب‌ها <span class="arrow" aria-hidden="true">↙</span></a>
        </div>
      </div>
    </section>`;
  }
  function startAnimation() {
    const word = document.querySelector('.hero em');
    const words = ['در حرکت.', 'با ریتم.', 'در اوج.'];
    let index = 0;
    const timer = setInterval(() => {
      if (!word.isConnected) return clearInterval(timer);
      if (window.scrollY > 560 || document.hidden || reducedMotion.matches || dialog.open || search.open) return;
      word.textContent = words[++index % words.length];
      word.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:480,easing:'ease-out'});
    }, 3500);
    return () => clearInterval(timer);
  }
  let stopAnimation;
  const count = key => samples.filter(s => inSection(s,key)).length;
  function homeSections() {
    return `<div class="shell more">
      <section><h2>کتابخانهٔ جنبش</h2><div class="collections">${groups.map(key =>
       `<a href="#${key}">${icon(key)}<strong>${library[key]}</strong><span>${fa(count(key))} طرح　←</span></a>`).join('')}</div></section>
      ${['motion','parts','section','dashboard'].map(key => `<section><div class="section-title"><h2>${library[key]}</h2><a href="#${key}">دیدن همه ←</a></div>
        <div class="gallery-grid">${samples.filter(s => inSection(s,key)).slice(0,3).map(card).join('')}</div></section>`).join('')}
      <section class="how"><div class="section-title"><h2>از انتخاب تا اجرا</h2><a href="#academy">رفتن به آکادمی ←</a></div>
      <ol><li>قالب را با دسته و سبک پیدا کن.</li><li>دمو را باز کن و تعامل‌ها را بسنج.</li><li>پرامپت را کپی و برای پروژه‌ات ویرایش کن.</li></ol></section>
      <section><h2>پرسش‌های متداول</h2>${faq()}</section></div>`;
  }

  function gallery() {
    const isHome = route === 'home';
    const list = samples.filter(s => inSection(s, route));
    const filters = Object.keys(categories).filter(key => key !== route && list.some(s => s.tags.includes(key)));
    const labels = route === 'motion' ? {all:'همه',abstract:'انتزاعی',nature:'طبیعت',dark:'تیره',cinema:'سینمایی'} :
      {all:'همه', ...Object.fromEntries(filters.map(key => [key,categories[key]]))};
    const selected = params.get('category');
    activeCategory = Object.hasOwn(labels, selected) ? selected : 'all';
    sort = Object.hasOwn(sorts,params.get('sort')) ? params.get('sort') : 'featured';
    page = Math.max(1,parseInt(params.get('page'),10) || 1);
    main.innerHTML = `${isHome ? hero() : ''}
      <section class="shell gallery" aria-label="${library[route]}">
        ${isHome ? '' : `<div class="page-head"><a href="#home">خانه ←</a><h1>${library[route]}</h1></div>`}
        <div class="toolbar">
          <div class="tabs" role="group" aria-label="ترتیب قالب‌ها">${Object.entries(sorts).map(([key,title]) =>
           `<button data-sort="${key}">${icon(key)}${title}</button>`).join('')}</div>
          <div class="display"><span id="result-count" role="status"></span>
          <button data-grid="3" aria-label="سه ستون">${icon('all')}</button><button data-grid="2" aria-label="دو ستون">${icon('list')}</button></div>
        </div>
        <div class="category-bar">
          <div class="filters" role="group" aria-label="دسته‌های گالری">${Object.entries(labels).map(([key,title]) =>
            `<button data-category="${key}">${title}</button>`).join('')}</div>
          <button class="next-filter" aria-label="دسته‌های بیشتر">‹</button>
          <a href="#categories" class="all-filters">${icon('all')} دسته‌بندی‌ها</a>
        </div>
        <div class="gallery-grid" id="gallery-grid"></div>
        <div class="pagination" aria-label="صفحات گالری"></div>
      </section>${isHome ? homeSections() : ''}`;
    updateGrid();
    if (isHome) loadPhotos(main.querySelector('.more'));
    if (isHome) stopAnimation = startAnimation();
    const row = main.querySelector('.filters');
    const more = main.querySelector('.next-filter');
    function updateArrow() {
      more.hidden = row.scrollWidth <= row.clientWidth + 2;
      more.textContent = Math.abs(row.scrollLeft) + row.clientWidth >= row.scrollWidth - 2 ? '›' : '‹';
      more.setAttribute('aria-label', more.textContent === '›' ? 'ابتدای دسته‌ها' : 'دسته‌های بیشتر');
    }
    more.onclick = () => row.scrollBy({left:more.textContent === '›' ? row.scrollWidth : -row.clientWidth * .76});
    row.addEventListener('scroll', updateArrow);
    filterObserver.disconnect();
    filterObserver.observe(row);
    updateArrow();
    const active = row.querySelector('[aria-pressed=true]');
    if (active && activeCategory !== 'all') row.scrollLeft = active.offsetLeft - row.clientWidth / 2 + active.clientWidth / 2;
  }

  const filterObserver = new ResizeObserver(() => {
    main.querySelector('.filters')?.dispatchEvent(new Event('scroll'));
  });

  function updateGrid() {
    const grid = main.querySelector('#gallery-grid');
    const filtered = samples.filter(item => inSection(item,route) && (activeCategory === 'all' || item.tags.includes(activeCategory)));
    if (sort === 'new') filtered.sort((a,b) => b.release - a.release);
    if (sort === 'popular') filtered.sort((a,b) => a.rank - b.rank);
    const pages = Math.ceil(filtered.length / size);
    page = Math.min(page, pages || 1);
    main.querySelector('#result-count').textContent = fa(filtered.length) + ' طرح';
    for (const [key,value] of Object.entries({sort,category:activeCategory,grid:gridSize})) {
      main.querySelectorAll('[data-'+key+']').forEach(button => button.setAttribute('aria-pressed',button.dataset[key] === String(value)));
    }
    grid.dataset.columns = gridSize;
    const extra = main.querySelector('.more');
    if (extra) extra.hidden = activeCategory !== 'all' || page !== 1;
    grid.innerHTML = filtered.slice((page-1)*size, page*size).map(card).join('');
    if (!filtered.length) grid.innerHTML = `<div class="empty"><p>${route === 'saved' && !saved.size ? 'با زدن نشان ذخیره روی هر طرح، آن را اینجا پیدا می‌کنی.' : 'طرحی در این دسته پیدا نشد.'}</p><a class="primary-button" href="#web">مرور قالب‌ها</a></div>`;
    loadPhotos(grid);
    main.querySelector('.pagination').innerHTML = pages > 1 ? Array.from({length:pages},(_,i) =>
      `<button data-page="${i+1}" ${page === i+1 ? 'aria-current="page"' : ''}>${fa(i+1)}</button>`).join('') : '';
  }

  function faq() {
    return `<details><summary>چطور دمو را امتحان کنم؟</summary><p>روی «دیدن دمو» بزن. بسته به طرح، می‌توانی نما را تغییر بدهی، حرکت را متوقف کنی یا با کنترل‌های نمونه کار کنی.</p></details>
    <details><summary>چطور از یک طرح در پروژه‌ام استفاده کنم؟</summary><p>از صفحهٔ جزئیات، پرامپت را کپی کن. نام برند، متن و تصاویر پروژه‌ات را به آن اضافه کن و در ابزار طراحی یا کدنویسی دلخواهت قرار بده.</p></details>
    <details><summary>طرح‌های ذخیره‌شده را کجا پیدا کنم؟</summary><p>از نوار بالای سایت به <a href="#saved">ذخیره‌ها</a> برو. این فهرست در همین مرورگر می‌ماند و با پاک‌کردن داده‌های سایت حذف می‌شود.</p></details>
    <details><summary>پس‌زمینه‌ها چطور حرکت می‌کنند؟</summary><p>فعلاً حرکت با جابه‌جایی و بزرگ‌نمایی عکس انجام می‌شود. در دمو می‌توانی پخش را کنترل کنی.</p></details>`;
  }
  function details(item) {
    const group = groups.find(key => item.tags.includes(key)) || 'home';
    const similar = samples.filter(other => other !== item && other.tags.some(tag => item.tags.includes(tag)))
      .sort((a,b) => score(b) - score(a)).slice(0,3);
    function score(other) {
      return Number(other.category === item.category) * 2 + other.tags.filter(tag => item.tags.includes(tag)).length;
    }
    const prompt = `یک ${item.summary} فارسی و راست‌چین با نام «${item.title}» طراحی کن. سبک بصری آن ${item.tags.map(tag => categories[tag]).join('، ')} باشد. ${item.kind === 'story' ?
      `تیتر اصلی «${item.cover[0]}» و دکمهٔ «${item.detail[0]}» را روی تصویر قرار بده. با انتخاب دکمه، نمای نزدیک تصویر و متن «${item.detail[1]}» را نشان بده.` : item.detail[1]}
    در موبایل چینش را با عرض صفحه تطبیق بده. کنترل‌ها با صفحه‌کلید قابل استفاده باشند و تنظیم کاهش حرکت مرورگر را رعایت کن.`;
    main.innerHTML = `<div class="shell page">
      <nav class="crumbs" aria-label="مسیر صفحه"><a href="#home">خانه</a> / <a href="#${group}">${library[group]}</a> / ${item.title}</nav>
      <section class="detail">
        <div class="detail-art"><div class="card-media">${preview(item,true)}</div></div>
        <div>
          <div class="section-title"><h1>${item.title}</h1>${saveButton(item,true)}</div>
          <p>${item.summary}</p>
          <div class="tags">${item.tags.map(tag => `<a href="#home?category=${tag}">${categories[tag]}</a>`).join('')}</div>
          <p>${item.detail[1]}</p>
          <div class="actions"><button class="primary-button" data-demo="${item.id}"><span class="play-icon"></span>دیدن دمو</button>
          <button class="secondary-button" data-copy="link">${icon('share')}کپی لینک</button></div>
          ${item.tags.includes('web') ? `<a class="studio-link" href="#studio/${item.id}">ویرایش در استودیو ←</a>` : ''}
          <h2>پرامپت قالب</h2>
          <p id="prompt">${prompt}</p>
          <button class="secondary-button" data-copy="prompt">${icon('copy')}کپی پرامپت</button>
        </div>
      </section>
      <h2>طرح‌های مشابه</h2><div class="gallery-grid">${similar.map(card).join('')}</div>
    </div>`;
    loadPhotos(main);
  }

  function studio(item) {
    const sites = samples.filter(sample => sample.tags.includes('web'));
    main.innerHTML = `<section class="shell page">
      <div class="page-head"><a href="#web">قالب‌های وب ←</a><h1>استودیوی جنبش</h1></div>
      <div class="detail">
        <div class="detail-art"><div class="card-media">${preview(item,true)}</div></div>
        <div>
          <form class="editor">
            <label>قالب<select name="template">${sites.map(site =>
              `<option value="${site.id}" ${site === item ? 'selected' : ''}>${site.title} · ${site.summary}</option>`).join('')}</select></label>
            <label>تیتر اصلی<input name="headline" maxlength="24" required></label>
            <label>متن دکمه<input name="action" maxlength="20" required></label>
            <label>میزان تیرگی عکس<input name="shade" type="range" min="0" max="75" value="15"></label>
          </form>
          <div class="actions">
            <button type="button" class="primary-button" data-copy="prompt">${icon('copy')}کپی پرامپت</button>
            <a class="secondary-button" href="#template/${item.id}">جزئیات قالب ←</a>
          </div>
          <h2>پرامپت ویرایش‌شده</h2><p id="prompt"></p>
        </div>
      </div>
    </section>`;
    const form = main.querySelector('.editor');
    const {template,headline,action,shade} = form.elements;
    headline.value = item.cover[0];
    action.value = item.detail[0];
    template.onchange = () => location.hash = 'studio/'+template.value;
    function refresh() {
      const title = headline.value.trim() || item.cover[0];
      const label = action.value.trim() || item.detail[0];
      main.querySelector('.mock-copy strong').textContent = title;
      main.querySelector('.mock-copy small').textContent = label + '　←';
      main.querySelector('.card-media img').style.opacity = 1 - shade.valueAsNumber/100;
      main.querySelector('#prompt').textContent = `یک ${item.summary} راست‌چین با نام «${item.title}» طراحی کن. روی عکس اصلی یک لایهٔ تیره با شفافیت ${fa(shade.valueAsNumber)} درصد قرار بده. تیتر «${title}» و دکمهٔ «${label}» را به فارسی نمایش بده. با انتخاب دکمه، بخش جزئیات را با متن «${item.detail[1]}» نشان بده. چیدمان را در موبایل تک‌ستونه کن.`;
    }
    form.oninput = refresh;
    form.onsubmit = event => event.preventDefault();
    refresh();
    loadPhotos(main);
  }

  function info() {
    const pages = {
      categories:['دسته‌بندی‌ها', () => `<div class="collections">${Object.entries(categories).map(([key,title]) =>
        `<a href="#home?category=${key}">${icon(icons[key] ? key : 'web')}<strong>${title}</strong><span>${fa(count(key))} طرح ←</span></a>`).join('')}</div>`],
      academy:['آکادمی جنبش', () => `<div class="prose">
        <h2>چطور یک قالب مناسب پیدا کنیم؟</h2>
        <p>از نوع پروژه شروع کن. برای معرفی یک محصول <a href="#home?category=landing">صفحهٔ فرود</a> را انتخاب کن. برای نمایش چند پروژه به سراغ <a href="#home?category=portfolio">نمونه‌کارها</a> برو. با دکمهٔ نشانک، طرح‌ها را برای مقایسه کنار هم نگه دار.</p>
        <h2>تبدیل ایده به پرامپت</h2>
        <p>صفحهٔ <a href="#template/saye">سایه</a> را باز کن و متن پرامپت را کپی کن. مشخص کن کاربر قرار است چه کاری انجام دهد. مثلاً برای یک دفتر معماری، دکمهٔ «دیدن پروژه» را به گالری خانه‌های ساخته‌شده وصل کن. نام پروژه و جزئیات ساختمان را به متن اضافه کن.</p>
        <h2>حرکت و خوانایی</h2>
        <p><a href="#template/rad">موج شب</a> را در حالت پخش و توقف ببین. برای قرار دادن متن روی عکس، قسمت کم‌جزئیات را پیدا کن و با یک لایهٔ تیره خوانایی را بالا ببر. در حالت کاهش حرکت، عکس را ثابت نمایش بده.</p>
        <a class="primary-button" href="#web">انتخاب قالب ←</a></div>`],
      about:['دربارهٔ جنبش', () => `<div class="prose"><p>جنبش یک گالری فارسی برای بررسی چیدمان و حرکت در طراحی وب است. هر طرح با یک پیش‌نمایش، دموی کوتاه و پرامپت طراحی همراه است.</p><p>فهرست محبوب‌ترین‌ها در این نسخه بر اساس ترتیب نمونه نمایش داده می‌شود. ذخیره‌ها در مرورگر خودت نگهداری می‌شوند.</p><a href="#categories">مرور دسته‌ها ←</a></div>`],
      faq:['پرسش‌های متداول',faq],
      sources:['منابع عکس‌ها', () => `<div class="prose"><p>عکس‌های اینترنتی گالری از <a href="https://unsplash.com/license">آنسپلش</a> بارگذاری می‌شوند. در صورت قطع ارتباط، تصاویر محلی نسخهٔ اول جنبش جایگزین می‌شوند.</p>
        <div class="tags">${samples.filter(item => photos[item.id]).map(item => `<a dir="rtl" target="_blank" rel="noopener" href="${source(item.id)}">${item.title} ↖</a>`).join('')}</div></div>`],
    };
    const [title,content] = pages[route] || ['صفحه پیدا نشد', () => '<a href="#web">مرور قالب‌ها</a>'];
    main.innerHTML = `<section class="shell page"><div class="page-head"><a href="#home">خانه ←</a><h1>${title}</h1></div>${content()}</section>`;
    return title;
  }

  const search = document.querySelector('.search-dialog');
  const query = search.querySelector('input');
  const matches = search.querySelector('#matches');
  const normalize = value => value.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c\u064b-\u065f]/g,'');
  function searchLibrary() {
    const term = normalize(query.value);
    const results = samples.filter(item => normalize([item.title,item.summary,...item.tags.map(tag => categories[tag])].join(' ')).includes(term));
    matches.innerHTML = `<p role="status">${term ? fa(results.length)+' نتیجه' : 'پیشنهادهای جنبش'}</p>` +
      results.slice(0,term ? results.length : 6).map(item =>
        `<a href="#template/${item.id}"><img data-photo="${item.id}" alt="" loading="lazy"><b>${item.title}</b><span>${item.summary}</span>↖</a>`).join('') +
      (!results.length ? '<button class="secondary-button" data-clear>پاک کردن جست‌وجو</button>' : '');
    loadPhotos(matches);
    matches.scrollTop = 0;
  }
  function openSearch() {
    query.value = '';
    searchLibrary();
    search.showModal();
    query.focus();
  }
  query.oninput = searchLibrary;
  query.onkeydown = event => {
    if (event.key === 'Enter') matches.querySelector('a')?.click();
    if (event.key === 'ArrowDown') matches.querySelector('a')?.focus();
  };
  matches.addEventListener('click', event => {
    if (event.target.closest('a')) search.close();
    if (event.target.closest('[data-clear]')) {
      query.value = '';
      searchLibrary();
      query.focus();
    }
  });

  function picture(id) {
    const image = new Image();
    image.alt = '';
    setPhoto(image,find(id));
    return image;
  }
  function addControl(label, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'secondary-button';
    button.textContent = label;
    button.addEventListener('click', onClick);
    controls.append(button);
    return button;
  }

  function showStory(sample) {
    const caption = document.createElement('div');
    caption.className = 'demo-caption';
    caption.setAttribute('aria-live', 'polite');
    const title = document.createElement('h3');
    const description = document.createElement('p');
    caption.append(title, description);
    stage.append(picture(sample.id), caption);

    const coverButton = addControl('نمای اصلی', () => showScene(false));
    const detailButton = addControl('دیدن جزئیات', () => showScene(true));

    function showScene(detail) {
      const [heading, copy] = detail ? sample.detail : sample.cover;
      title.textContent = heading;
      description.textContent = copy;
      stage.classList.toggle('is-detail', detail);
      coverButton.setAttribute('aria-pressed', !detail);
      detailButton.setAttribute('aria-pressed', detail);
    }

    showScene(false);
  }

  function showMotion(sample) {
    let playing = !reducedMotion.matches;
    stage.append(picture(sample.id));
    const toggle = addControl('', () => {
      playing = !playing;
      syncPlayback();
    });

    function syncPlayback() {
      stage.classList.toggle('is-paused', !playing);
      stage.classList.toggle('is-playing', playing);
      toggle.textContent = playing ? 'توقف حرکت' : 'پخش حرکت';
    }

    syncPlayback();
  }

  function showTilt(sample) {
    const image = picture(sample.id);
    stage.append(image);
    const label = document.createElement('label');
    label.className = 'demo-angle';
    label.textContent = 'زاویهٔ دید';

    const angle = document.createElement('input');
    angle.type = 'range';
    angle.min = '-24';
    angle.max = '24';
    angle.value = '0';
    angle.dir = 'ltr';
    angle.setAttribute('aria-valuetext', '۰ درجه');
    angle.addEventListener('input', () => {
      image.style.setProperty('--angle', `${angle.value}deg`);
      angle.setAttribute('aria-valuetext', `${number.format(Number(angle.value))} درجه`);
    });

    label.append(angle);
    controls.append(label);
  }

  function showChart() {
    const weekly = [44, 51, 37, 63, 58, 74, 83];
    const monthly = [31, 40, 50, 39, 68, 75, 94];
    const chart = document.createElement('div');
    chart.className = 'demo-chart';
    chart.innerHTML = '<p>مجموع فروش نمونه</p><output class="chart-summary" aria-live="polite"></output><div class="chart-bars" aria-hidden="true"></div>';
    const chartBars = chart.querySelector('.chart-bars');
    const bars = weekly.map(() => {
      const bar = document.createElement('span');
      chartBars.append(bar);
      return bar;
    });
    stage.append(picture('nabz'), chart);
    const weekButton = addControl('هفته', () => setPeriod(false));
    const monthButton = addControl('ماه', () => setPeriod(true));

    function setPeriod(isMonthly) {
      const values = isMonthly ? monthly : weekly;
      bars.forEach((bar, index) => bar.style.setProperty('--value', `${values[index]}%`));
      const total = values.reduce((sum, value) => sum + value, 0) * 100000;
      chart.querySelector('output').textContent = `${number.format(total)} تومان`;
      weekButton.setAttribute('aria-pressed', !isMonthly);
      monthButton.setAttribute('aria-pressed', isMonthly);
    }

    setPeriod(false);
  }

  function openDemo(sample) {
    dialog.querySelector('#demo-title').textContent = sample.title;
    dialog.querySelector('.demo-category').textContent = categories[sample.category];
    dialog.querySelector('#demo-description').textContent = descriptions[sample.kind];
    stage.className = 'demo-stage';
    stage.dataset.kind = sample.kind;
    stage.replaceChildren();
    controls.replaceChildren();
    if (sample.kind === 'story') showStory(sample);
    if (sample.kind === 'motion') showMotion(sample);
    if (sample.kind === 'tilt') showTilt(sample);
    if (sample.kind === 'chart') showChart();
    if (sample.kind === 'widget') stage.innerHTML = widget(sample, true);
    dialog.showModal();
    dialog.scrollTop = 0;
  }


  stage.addEventListener('click', event => {
    const btn = event.target.closest('button');
    if (!btn) return;
    if (btn.matches('[role=switch]')) {
      const active = btn.getAttribute('aria-checked') === 'true';
      btn.setAttribute('aria-checked', !active);
      btn.closest('.widget').classList.toggle('light', !active);
    } else {
      const active = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', !active);
      btn.textContent = active ? 'ذخیرهٔ تغییرات' : 'ذخیره شد ✓';
    }
  });
  dialog.addEventListener('close', () => stage.replaceChildren());

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', open);
    nav.classList.toggle('is-open',open);
  }
  menu.onclick = () => toggleMenu(!nav.classList.contains('is-open'));
  document.querySelector('.notice button').onclick = () => document.querySelector('.notice').hidden = true;

  function navigate() {
    stopAnimation?.();
    filterObserver.disconnect();
    toggleMenu(false);
    if (dialog.open) dialog.close();
    if (search.open) search.close();
    const [path,searchString] = location.hash.slice(1).split('?');
    params = new URLSearchParams(searchString);
    const [name,id] = path.split('/');
    route = name || 'home';
    const sample = route === 'template' && find(id);
    let title;
    if (Object.hasOwn(library,route)) {
      gallery();
      title = library[route];
    } else if (sample) {
      details(sample);
      title = sample.title;
    } else if (route === 'studio') {
      studio(samples.find(s => s.id === id && s.tags.includes('web')) || samples[0]);
      title = 'استودیوی جنبش';
    } else title = info();
    document.title = title + ' | جنبش';
    const active = sample ? groups.find(key => sample.tags.includes(key)) : route;
    nav.querySelectorAll('a').forEach(a => {
      if (a.hash === '#'+active) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    if (Number.isFinite(history.state?.returnTop)) window.scrollTo({top:history.state.returnTop,behavior:'instant'});
    else if (route === 'home' && searchString) main.querySelector('.gallery').scrollIntoView({behavior:'instant'});
    else window.scrollTo({top:0,behavior:'instant'});
    main.focus({preventScroll:true});
  }
  function setFilter(button) {
    const key = Object.keys(button.dataset)[0];
    const value = button.dataset[key];
    if (key === 'category') activeCategory = value;
    if (key === 'sort') sort = value;
    if (key === 'grid') gridSize = Number(value);
    if (key === 'category' || key === 'sort') page = 1;
    if (key === 'page') page = Number(value);
    if (activeCategory === 'all') params.delete('category');
    else params.set('category',activeCategory);
    params.set('sort',sort);
    params.set('page',page);
    history.replaceState(null,'','#'+route+'?'+params);
    updateGrid();
    if (key === 'page') {
      main.querySelector('.toolbar').scrollIntoView();
      main.querySelector('[aria-current=page]').focus({preventScroll:true});
    }
  }
  async function copyText(key) {
    const value = key === 'link' ? location.href : main.querySelector('#prompt').textContent;
    try {
      await navigator.clipboard.writeText(value);
      notify(key === 'link' ? 'لینک کپی شد' : 'پرامپت کپی شد');
    } catch {
      window.prompt('متن را برای کپی انتخاب کن',value);
    }
  }
  document.addEventListener('click', event => {
    const anchor = event.target.closest('a');
    if (anchor?.getAttribute('href')?.startsWith('#') && anchor.hash !== location.hash && !event.ctrlKey && !event.metaKey) {
      history.replaceState({returnTop:window.scrollY}, '');
    }
    if (anchor?.classList.contains('skip-link')) {
      event.preventDefault();
      main.focus();
      main.scrollIntoView();
    }
    if (anchor && anchor.hash === location.hash && !event.ctrlKey && !event.metaKey) {
      toggleMenu(false);
      if (anchor.hash === '#home') window.scrollTo({top:0});
    }
    const button = event.target.closest('button');
    if (!nav.contains(event.target) && !menu.contains(event.target)) toggleMenu(false);
    if (!button) return;
    if (button.hasAttribute('data-search')) openSearch();
    if (button.dataset.demo) openDemo(find(button.dataset.demo));
    if (button.dataset.save) toggleSaved(button.dataset.save);
    if (button.dataset.copy) copyText(button.dataset.copy);
    if (button.matches('[data-grid],[data-sort],[data-category],[data-page]')) setFilter(button);
  });
  document.addEventListener('keydown', event => {
    if (dialog.open || search.open) return;
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      toggleMenu(false);
      menu.focus();
    }
    if (event.key === '/' || ((event.metaKey || event.ctrlKey) && event.code === 'KeyK')) {
      event.preventDefault();
      openSearch();
    }
  });
  window.addEventListener('hashchange', navigate);
  navigate();
})();
