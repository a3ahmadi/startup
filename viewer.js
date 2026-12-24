const Viewer = (() => {
  const modes = {
    desktop: ['دسکتاپ', 1280, '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M7 21h10"/>'],
    tablet: ['تبلت', 768, '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 19h2"/>'],
    mobile: ['موبایل', 390, '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 19h2"/>'],
    video: ['ویدیو', 0, '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M10 9v6l5-3z"/>'],
  };

  function markup() {
    return `<div class="viewer">
      <div class="mode-group" role="group" aria-label="حالت پیش‌نمایش">
        ${Object.entries(modes).map(([key,[label,,drawing]])=>`<button data-mode="${key}" aria-label="${label}">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${drawing}</svg>${label}
        </button>`).join('')}
      </div>
      <div class="viewport"></div><p class="frame-help"></p>
    </div>`;
  }

  const observers = new Map();
  function clear(container) {
    for (const [view,observer] of observers) {
      if (!container.contains(view)) continue;
      observer.disconnect();
      view.querySelector('video')?.pause();
      observers.delete(view);
    }
  }

  function mount(view,item,initial = 'desktop', documentSource = Designs.build(item).live) {
    const box = view.querySelector('.viewport');
    const hint = view.querySelector('.frame-help');
    const buttons = [...view.querySelectorAll('[data-mode]')];
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox','allow-scripts allow-same-origin');
    frame.title = 'پیش‌نمایش تعاملی '+item.title;
    // در سند داخلی، پیوندهای بخش‌ها باید فقط همان قاب را پیمایش کنند.
    frame.onload = () => {
      const doc = frame.contentDocument;
      doc?.addEventListener('click', event => {
        const link = event.target.closest('a[href^="#"]');
        if (!link) return;
        event.preventDefault();
        doc.getElementById(link.hash.slice(1))?.scrollIntoView();
      });
      doc?.addEventListener('keydown', event => {
        if (event.key === 'Escape') view.closest('dialog')?.close();
      });
    };
    let mode;
    function resize() {
      if (!modes[mode][1]) return;
      const width = modes[mode][1];
      const rect = box.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const scale = Math.min(1,rect.width/width);
      frame.style.width = width+'px';
      frame.style.height = Math.ceil(rect.height/scale)+'px';
      frame.style.left = (rect.width - width * scale) / 2 + 'px';
      frame.style.transform = 'scale('+scale+')';
    }
    function select(key) {
      if (key === mode) return;
      mode = key;
      buttons.forEach(btn=>btn.setAttribute('aria-pressed', btn.dataset.mode === key));
      view.dataset.device = key;
      box.querySelector('video')?.pause();
      if (key === 'video') {
        const video = document.createElement('video');
        video.controls = true;
        video.playsInline = true;
        video.muted = true;
        video.src = './videos/'+item.id+'.mp4';
        video.onerror = () => hint.textContent = 'ویدیو بارگذاری نشد. یک نمای تعاملی را انتخاب کن.';
        box.replaceChildren(video);
        hint.textContent = 'ضبط پیمایش همین طرح با عکس‌های محلی';
        video.play().catch(()=>{});
      } else {
        hint.textContent = 'برای دیدن ادامه، داخل قاب اسکرول کن یا روی دکمه‌های طرح بزن.';
        if (!frame.isConnected) {
          frame.srcdoc = documentSource;
          box.replaceChildren(frame);
        }
        resize();
      }
    }
    for (const btn of buttons) btn.onclick = () => select(btn.dataset.mode);
    const observer = new ResizeObserver(resize);
    observer.observe(box);
    observers.set(view, observer);
    select(initial);
  }
  return {markup, mount, clear};
})();
