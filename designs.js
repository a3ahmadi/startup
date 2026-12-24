// یک منبع مشترک برای قاب زنده، فایل‌های خروجی و ضبط دمو
const Designs = (() => {
  const copy = {
    saye: ['فضاهای خانه','حیاط مرکزی','سایه‌بان ورودی','اتاق رو به کویر','نمایش نقشه'],
    forud: ['مسیرت را انتخاب کن','دویدن شهری','مسیرهای خاکی','تمرین سرعت','راهنمای اندازه'],
    madar: ['آزمایشگاه حجم','چرخش فرم','جنس و بافت','بازتاب نور','نمای نزدیک'],
    peak: ['مسیرهای منتخب','دامنهٔ شمالی','یال غربی','مسیر دریاچه','نقشهٔ مسیر'],
    dam: ['قهوه‌های ما','تک‌خاستگاه','ترکیب خانه','بدون کافئین','روش دم‌آوری'],
    car: ['مدل‌های این فصل','کوپه','اسپرت','گرند تورر','مشخصات خودرو'],
    chair: ['مجموعهٔ خانه','نشیمن','میز کار','ناهارخوری','دیدن ابعاد'],
    camera: ['مجموعه‌های عکاسی','پرتره','شهر در شب','نور طبیعی','مشاهدهٔ عکس'],
    hotel: ['اتاق‌های اقامتگاه','اتاق حیاط','سوئیت خانوادگی','اتاق بام','امکانات اتاق'],
    perfume: ['لایه‌های رایحه','آغاز مرکباتی','قلب گلی','پایان چوبی','جزئیات ترکیب'],
    food: ['منوی امروز','پیش‌غذا','غذای اصلی','دسر روز','مواد اولیه'],
    watch: ['ساخت ساعت','قاب فولادی','صفحهٔ دست‌ساز','بند چرمی','نمای نزدیک'],
    desert: ['فصل‌های سفر','سپیده‌دم','در مسیر باد','کمپ شبانه','خواندن فصل'],
    headphones: ['طراحی هدفون','آسایش گوش','کنترل صدا','اتصال بی‌سیم','مشخصات'],
    studio: ['فضاهای طراحی‌شده','دفتر مرکزی','اتاق گفت‌وگو','فضای مطالعه','مشاهدهٔ فضا'],
    fitness: ['کلاس‌های باشگاه','تمرین قدرتی','هوازی','تمرین گروهی','زمان‌بندی'],
    bike: ['مدل‌های شهری','سبک شهری','مسیر بلند','تاشو','مشخصات'],
    flower: ['گل‌های این هفته','گل‌های سفید','رنگ‌های گرم','سبز و طبیعی','ترکیب گل‌ها'],
    bakery: ['منوی نانوایی','نان روستایی','نان زیتون','شیرینی صبح','زمان پخت'],
    interior: ['خانه‌های منتخب','آپارتمان شهری','خانهٔ باغ','خانهٔ دوبلکس','جزئیات ملک'],
    skyline: ['شهر از بالا','طلوع','ساعت طلایی','شب','دیدن قاب'],
    snow: ['برنامهٔ سفر','کلبهٔ چوبی','گردش کنار آب','سفر با قایق','مرور برنامه'],
    office: ['فضای مناسب تیم تو','میز روزانه','اتاق جلسه','دفتر خصوصی','امکانات فضا'],
    cafe: ['منوی نوشیدنی','اسپرسو','قهوهٔ دمی','نوشیدنی سرد','روش سرو'],
    sea: ['مقصد بعدی','جزیره','جادهٔ ساحلی','جنگل','بررسی مسیر'],
    line: ['حوزهٔ همکاری','طراحی هویت','تجربهٔ دیجیتال','طراحی وب','شرح کار'],
  };
  const accent = {stone:'#e9c398',sport:'#ffb56e',orbit:'#d4b8ff',center:'#bce9fa',classic:'#ffc999',race:'#ff8254',paper:'#f4d3ad'};
  const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  function special(item, headline) {
    if (item.kind === 'chart') return `<div class="control"><b>${headline}</b><h2 id="total"></h2>
      <div id="bars"></div><button id="week">هفته</button> <button id="month">ماه</button></div>`;
    if (item.kind === 'widget') {
      if (item.id === 'accordion') return `<details class="control"><summary>${headline}</summary><p>${item.detail[1]}</p></details>`;
      if (item.id === 'switch') return `<div class="control"><button role="switch" aria-checked="false" id="toggle">${headline} <i></i></button></div>`;
      return `<div class="control"><button id="confirm" aria-pressed="false">${headline}</button></div>`;
    }
    if (item.kind === 'tilt') return '<label class="angle">زاویهٔ دید <input type="range" min="-24" max="24" dir="ltr" value="0"></label>';
    if (item.kind === 'motion') return '<button id="motion">توقف حرکت</button>';
    return '';
  }

  function build(item, changes = {}) {
    const [label,...choices] = copy[item.id] || [item.summary,'نمای اصلی','جزئیات','راهنمای استفاده','نمایش'];
    const action = choices.pop();
    const headline = escape(changes.headline || item.cover[0]);
    const button = escape(changes.button || item.detail[0]);
    const tint = /^#[0-9a-f]{6}$/i.test(changes.color) ? changes.color : accent[item.style] || '#C9F75D';
    const instruction = changes.instruction ? ' درخواست تکمیلی: '+changes.instruction : '';
    const prompt = `یک ${item.summary} فارسی و راست‌چین با نام «${item.title}» بساز. سبک: ${item.tags.map(tag => categories[tag]).join('، ')}. از فونت وزیرمتن و رنگ تأکیدی ${tint} استفاده کن. تیتر «${changes.headline || item.cover[0]}» و متن «${item.detail[1]}» را قرار بده. ${item.kind === 'story' ? 'با زدن «'+(changes.button || item.detail[0])+'» به بخش «'+label+'» برو. برای '+choices.join('، ')+' کارت‌هایی با جزئیات بازشونده بساز.' : item.summary+' را به شکل یک نمونهٔ قابل تعامل با کنترل مناسب پیاده کن.'} ناوبری درون صفحه، بخش توضیح و بازگشت به بالا داشته باش. در موبایل بخش‌ها تک‌ستونه باشند و کنترل‌ها با صفحه‌کلید کار کنند. تنظیم کاهش حرکت مرورگر را رعایت کن.${instruction}`;
    const image = photos[item.id] ? 'https://images.unsplash.com/photo-'+photos[item.id]+'?auto=format&fit=crop&w=1200&h=750&q=80' : 'cover.webp';
    const custom = ['widget','chart'].includes(item.kind);
    const markup = `<header><b>${item.title}　<span>✳</span></b><nav><a href="#collection">${label}</a><a href="#about">درباره</a></nav><a href="#about">بیشتر ↙</a></header>
      <main>
        <section class="lead">
          ${custom ? '' : `<img class="photo" src="${image}" alt="">`}
          <div class="copy">
            ${custom ? '' : `<small>${item.summary}</small><h1>${headline}</h1>`}
            ${special(item,headline)}
            ${item.kind === 'story' ? `<a class="call" href="#collection">${button}　←</a>` : ''}
          </div>
          <a class="down" href="#collection" aria-label="پایین صفحه">↓</a>
        </section>
        <section class="collection" id="collection">
          <small>${item.title} / ${item.summary}</small>
          <h2>${label}</h2>
          <div class="tiles">${choices.map((choice,index)=>`<details><summary><img src="${image}" alt="" style="object-position:${index*50}% center"><strong>${choice}</strong><span>${action} ＋</span></summary>
            <p>${item.detail[1]}</p></details>`).join('')}</div>
        </section>
        <section id="about"><div><small>دربارهٔ ${item.title}</small><h2>${headline}</h2><p>${item.detail[1]}</p></div><img src="${image}" alt=""></section>
      </main>
      <footer>${item.title}<a href="#top">بازگشت به بالا ↑</a></footer>`;

    const css = `@font-face{font-family:Vazir;src:url('Vazirmatn.woff2')}
*{box-sizing:border-box}
:root{--accent:${tint};--surface:#141518;--ink:#f7f5ef;scroll-behavior:smooth;scroll-padding-top:12px}
body{margin:0;color:var(--ink);background:var(--surface);font:16px/1.7 Vazir,Tahoma,sans-serif}
a{color:inherit;text-decoration:none}
button,summary,input{cursor:pointer;font:inherit;accent-color:var(--accent)}
header,footer,nav,.angle{display:flex;align-items:center;justify-content:space-between;gap:22px}
header,footer{padding:18px 6%;font-size:clamp(13px,1.35vw,19px)}
header{position:absolute;inset:0 0 auto;z-index:2;color:#fff;text-shadow:0 1px 5px #10111466}
header b{font-size:1.55em;font-weight:900}header b span,small{color:var(--accent)}
header>a{border:1px solid #ffffff80;border-radius:32px;padding:4px 16px}
.lead{position:relative;isolation:isolate;min-height:max(95svh,410px);display:grid;align-items:center;padding:80px 7% 66px;background:#101114;color:white;overflow:hidden}
.photo,.lead::before{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.lead::before{content:"";z-index:-1;background:linear-gradient(270deg,#0b0b0c9e,transparent 85%),linear-gradient(#0006,transparent 25%,#0004)}
h1,h2,p{margin:0}
h1{font-size:clamp(40px,8.5vw,150px);line-height:1.4;font-weight:900;overflow-wrap:anywhere}
h2{font-size:clamp(28px,4.4vw,82px);margin-bottom:20px}
small,.call,button{font-weight:750;font-size:clamp(13px,1.5vw,22px)}
.call,button{display:inline-block;padding:10px 24px;border:0;border-radius:100px;background:var(--accent);color:#101114;margin-top:16px;transition:transform .3s}
.call:hover,button:hover{transform:translateY(-3px)}
.down{position:absolute;bottom:15px;left:6%;border:1px solid #fff9;border-radius:50%;width:40px;height:40px;text-align:center;line-height:40px;font-size:22px}
.stone .lead,.orbit .lead,.sport .lead{align-items:end}
.stone h1,.classic h1{font-weight:500}
.stone .call,.orbit .call,.race .call{border-radius:1px}
.center .lead,.classic .lead,.motion .lead{text-align:center}
.sport h1,.race h1{transform:skewX(-9deg)}
.paper .lead::before{background:linear-gradient(270deg,#101114dc,transparent)}
.orbit .photo,.tilt .photo{transform:perspective(900px) rotateY(var(--angle,0deg)) scale(1.3)}
.motion .photo{animation:drift 10s infinite alternate ease-in-out}
@keyframes drift{to{transform:scale(1.28) translateX(4%)}}
.collection,#about{padding:6% 7%}
.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2vw;align-items:start}
.tiles img,#about img{display:block;width:100%;aspect-ratio:1.45;object-fit:cover;border-radius:9px}
.tiles details summary{list-style:none}
.tiles strong{display:block;font-size:clamp(20px,2.1vw,48px);margin-top:12px}
.tiles span{font-size:14px;color:var(--accent)}
.tiles p{padding:10px 0}
#about{display:grid;grid-template-columns:1fr 1fr;gap:6%;align-items:center;background:color-mix(in srgb,var(--accent) 8%,var(--surface))}
#about p{max-width:35em}
footer{padding-block:26px}
.angle{width:min(320px,100%);margin-top:15px;flex-wrap:wrap}
.control{width:min(580px,100%);text-align:center;padding:5%;border-radius:20px;background:#181b22ee;border:1px solid #fff3;justify-self:center}
.widget .copy,.chart .copy{display:grid;place-items:center;min-width:0;overflow-wrap:anywhere}
.widget .control,.chart .control{min-width:0;max-width:100%}
.widget .control button{overflow-wrap:anywhere;max-width:100%}
.copy h1{max-width:100%;overflow-wrap:anywhere}
.widget .lead,.chart .lead{background:radial-gradient(ellipse at 75% 0%,color-mix(in srgb,var(--accent) 20%,#101114),#101114 75%)}
.light .lead{background:#f1ece2}
[role=switch] i{display:inline-block;width:15px;height:15px;background:#101114;border-radius:100%;margin-right:15px}
[aria-checked=true] i{background:white}
#bars{height:clamp(80px,21vh,210px);display:flex;align-items:end;gap:3%}
#bars i{flex:1;background:linear-gradient(transparent,var(--accent));border-radius:6px;transition:height .3s}
#total{font-size:clamp(20px,3vw,42px)}
.chart button[aria-pressed=false]{background:#343740;color:white}
@media(min-width:601px) and (max-width:900px){.tiles{grid-template-columns:repeat(2,1fr)}.lead{min-height:84svh}}
@media(max-width:600px){nav{display:none}.tiles,#about{grid-template-columns:1fr;gap:22px}.collection,#about{padding-block:36px}.lead{min-height:84svh;padding-inline:6%}h1{font-size:11vw}.orbit .photo{object-position:center}.down{bottom:12px}.angle{gap:7px}.angle input{width:50%}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto;transition:none}.motion .photo{animation-play-state:paused}}`;

    const js = `const one = selector => document.querySelector(selector);
document.querySelectorAll('img').forEach(image=>{
  image.onerror = () => { image.onerror = null; image.src = 'cover.webp'; };
  if (image.complete && !image.naturalWidth) image.onerror();
});
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.onclick = event => {
    event.preventDefault();
    document.getElementById(link.hash.slice(1))?.scrollIntoView();
  };
});
if (one('#toggle')) one('#toggle').onclick = () => {
  const active = document.body.classList.toggle('light');
  one('#toggle').setAttribute('aria-checked',active);
};
if (one('#confirm')) one('#confirm').dataset.original = one('#confirm').textContent;
if (one('#confirm')) one('#confirm').onclick = event => {
  const button = event.currentTarget;
  const done = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed',done);
  button.textContent = done ? 'ذخیره شد ✓' : button.dataset.original;
};
if (one('#bars')) {
  function period(month) {
    const values = month ? [31,40,50,39,68,75,94] : [44,51,37,63,58,74,83];
    one('#bars').replaceChildren(...values.map(value=>{
      const bar = document.createElement('i');
      bar.style.height = value + '%';
      return bar;
    }));
    one('#total').textContent = (values.reduce((a,b)=>a+b)*100000).toLocaleString('fa-IR')+' تومان';
    one('#week').setAttribute('aria-pressed',!month);
    one('#month').setAttribute('aria-pressed',month);
  }
  one('#week').onclick = () => period(false);
  one('#month').onclick = () => period(true);
  period(false);
}
if (one('.angle')) one('input').oninput = e => one('.photo').style.setProperty('--angle',e.target.value+'deg');
if (one('#motion')) {
  const image = one('.photo');
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function playback() {
    image.style.animationPlayState = playing ? 'running' : 'paused';
    one('#motion').textContent = playing ? 'توقف حرکت' : 'پخش حرکت';
  }
  one('#motion').onclick = () => { playing = !playing; playback(); };
  playback();
}`;
    const html = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${item.title}</title>
  <link rel="stylesheet" href="style.css">
  <script defer src="script.js"></script>
</head>
<body class="${item.kind} ${item.style}" id="top">
  ${markup}
</body>
</html>`;
    // ارجاع‌های داخلی در srcdoc باید در مسیر صفحهٔ میزبان هم کار کنند.
    const live = html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
      .replace('<script defer src="script.js"></script>', '')
      .replaceAll('cover.webp','./assets/'+item.fallback+'.webp')
      .replace('Vazirmatn.woff2','./assets/Vazirmatn.woff2')
      .replace('</body>', '<script>'+js.replaceAll('cover.webp','./assets/'+item.fallback+'.webp')+'</script></body>');
    return {html,css,js,prompt,live};
  }
  return {build};
})();
