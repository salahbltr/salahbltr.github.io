// Theme toggle with persistence
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    root.classList.add('dark');
  }
  const toggle = document.getElementById('themeToggle');
  const sun = document.getElementById('sun');
  const moon = document.getElementById('moon');
  function renderIcon() {
    const isDark = root.classList.contains('dark');
    sun.classList.toggle('hidden', !isDark);
    moon.classList.toggle('hidden', isDark);
  }
  toggle?.addEventListener('click', () => {
    root.classList.toggle('dark');
    localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
    renderIcon();
  });
  renderIcon();
})();

// Mobile menu
(function () {
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  btn?.addEventListener('click', () => menu?.classList.toggle('hidden'));
})();

// Mailto contact form
(function () {
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = encodeURIComponent(String(data.get('name') || ''));
    const email = encodeURIComponent(String(data.get('email') || ''));
    const subject = encodeURIComponent(String(data.get('subject') || 'New message from portfolio'));
    const message = encodeURIComponent(String(data.get('message') || ''));
    const body = `From: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;
    window.location.href = `mailto:salaheddine@example.com?subject=${subject}&body=${body}`;
  });
})();

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// i18n translations and switching
(function () {
  const t = {
    en: {
      nav: { home: 'Home', skills: 'Skills', projects: 'Projects', location: 'Location', contact: 'Contact' },
      hero: { name: 'Salaheddine Bellitir', role: 'Full‑Stack Developer', desc: 'I build performant, accessible web apps using HTML, CSS, JavaScript, React, PHP, Node.js, and SQL. I care about clean code, thoughtful UX, and shipping fast.' },
      cta: { viewProjects: 'View Projects', contactMe: 'Contact Me', workWithMe: 'Work with me' },
      sections: { skills: 'Skills', projects: 'Projects', location: 'Location', contactTitle: 'Let’s build something great', contactSubtitle: 'Send me a message and I’ll get back within 24 hours.' },
      map: { useMyLocation: 'Use my location', tip: 'Tip: Click the button to center on where you live. Saved for next visits.' },
      form: { subject: 'Subject', message: 'Your message', note: 'This form opens your email app via mailto.', send: 'Send' }
    },
    fr: {
      nav: { home: 'Accueil', skills: 'Compétences', projects: 'Projets', location: 'Localisation', contact: 'Contact' },
      hero: { name: 'Salaheddine Bellitir', role: 'Développeur Full‑Stack', desc: 'Je crée des applications web performantes et accessibles avec HTML, CSS, JavaScript, React, PHP, Node.js et SQL. J’aime le code propre, l’UX soignée et livrer vite.' },
      cta: { viewProjects: 'Voir les projets', contactMe: 'Me contacter', workWithMe: 'Travailler avec moi' },
      sections: { skills: 'Compétences', projects: 'Projets', location: 'Localisation', contactTitle: 'Construisons quelque chose de grand', contactSubtitle: 'Envoyez‑moi un message et je répondrai sous 24h.' },
      map: { useMyLocation: 'Utiliser ma position', tip: 'Astuce : cliquez pour centrer sur votre lieu. Sauvegardé.' },
      form: { subject: 'Sujet', message: 'Votre message', note: 'Ce formulaire ouvre votre application e‑mail via mailto.', send: 'Envoyer' }
    },
    ar: {
      nav: { home: 'الرئيسية', skills: 'المهارات', projects: 'المشاريع', location: 'الموقع', contact: 'تواصل' },
      hero: { name: 'صلاح الدين بليطير', role: 'مطوّر متكامل', desc: 'أبني تطبيقات ويب سريعة وسهلة الوصول باستخدام HTML وCSS وJavaScript وReact وPHP وNode.js وSQL. أهتم بجودة الشيفرة وتجربة المستخدم والإنجاز السريع.' },
      cta: { viewProjects: 'عرض الأعمال', contactMe: 'تواصل معي', workWithMe: 'اعمل معي' },
      sections: { skills: 'المهارات', projects: 'المشاريع', location: 'الموقع', contactTitle: 'لنصنع شيئًا رائعًا', contactSubtitle: 'أرسل رسالة وسأرد خلال 24 ساعة.' },
      map: { useMyLocation: 'استخدم موقعي', tip: 'نصيحة: اضغط للتمركز على مكان سكنك. سيتم الحفظ للزيارات القادمة.' },
      form: { subject: 'الموضوع', message: 'رسالتك', note: 'يفتح هذا النموذج تطبيق البريد باستخدام mailto.', send: 'إرسال' }
    }
  };

  const html = document.documentElement;
  const select = document.getElementById('langSelect');
  const saved = localStorage.getItem('lang') || 'en';
  function apply(lang) {
    const dict = t[lang] || t.en;
    // Direction handling
    const isRtl = lang === 'ar';
    html.dir = isRtl ? 'rtl' : 'ltr';
    html.lang = lang;
    document.body.classList.toggle('text-right', isRtl);

    // Text updates
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const path = el.getAttribute('data-i18n').split('.');
      let val = dict;
      for (const p of path) val = (val || {})[p];
      if (typeof val === 'string') el.textContent = val;
    });
    // Placeholder updates
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const path = el.getAttribute('data-i18n-placeholder').split('.');
      let val = dict;
      for (const p of path) val = (val || {})[p];
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });
    localStorage.setItem('lang', lang);
    if (select) select.value = lang;
  }
  if (select) select.addEventListener('change', (e) => apply(e.target.value));
  apply(saved);
})();

// Leaflet map for location, with geolocation and persistence
(function () {
  if (typeof L === 'undefined') return;
  const mapEl = document.getElementById('map');
  if (!mapEl) return;
  const saved = localStorage.getItem('map_coords');
  const defaultCoords = saved ? JSON.parse(saved) : { lat: 33.5731, lng: -7.5898, zoom: 11 }; // Casablanca as default
  const map = L.map('map', { scrollWheelZoom: false }).setView([defaultCoords.lat, defaultCoords.lng], defaultCoords.zoom);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }).addTo(map);
  const marker = L.marker([defaultCoords.lat, defaultCoords.lng]).addTo(map);
  function saveView() {
    const center = map.getCenter();
    localStorage.setItem('map_coords', JSON.stringify({ lat: center.lat, lng: center.lng, zoom: map.getZoom() }));
  }
  map.on('moveend', saveView);

  const btn = document.getElementById('useMyLocation');
  btn?.addEventListener('click', () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      map.setView([latitude, longitude], 13);
      marker.setLatLng([latitude, longitude]);
      saveView();
    });
  });
})();

// Client-side background removal using BodyPix
(async function () {
  try {
    const imgEl = document.getElementById('profileImg');
    if (!imgEl) return;
    // Show a graceful fallback avatar if the image fails to load
    imgEl.onerror = () => {
      try {
        const size = 512;
        const c = document.createElement('canvas');
        c.width = c.height = size;
        const x = c.getContext('2d');
        const grd = x.createLinearGradient(0, 0, size, size);
        grd.addColorStop(0, '#6366f1');
        grd.addColorStop(1, '#ec4899');
        x.fillStyle = grd; x.fillRect(0, 0, size, size);
        x.fillStyle = 'rgba(255,255,255,0.9)';
        x.font = 'bold 220px Inter, Arial, sans-serif';
        x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillText('SB', size/2, size/2 + 10);
        imgEl.src = c.toDataURL('image/png');
        imgEl.classList.add('rounded-[2rem]', 'shadow-xl');
        console.error('Profile image not found at assets/profile.png. Showing fallback avatar.');
      } catch {}
    };
    // If the source is already a transparent PNG, skip removal for performance
    const isPng = /\.png(\?|$)/i.test(imgEl.src);
    if (isPng) return;

    if (!window.bodyPix) return; // libs not loaded yet
    // Load image into a canvas to preserve quality
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imgEl.src;
    await new Promise((res, rej) => {
      img.onload = res; img.onerror = rej;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    // Load model
    const net = await bodyPix.load({ architecture: 'MobileNetV1', outputStride: 16, multiplier: 0.75, quantBytes: 2 });
    const segmentation = await net.segmentPerson(img, { internalResolution: 'medium', segmentationThreshold: 0.7 });

    // Create mask: keep person, remove background (transparent)
    const { data: mask } = segmentation;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = imageData.data;
    for (let i = 0; i < mask.length; i++) {
      const onPerson = mask[i] === 1; // 1 indicates person
      d[i * 4 + 3] = onPerson ? d[i * 4 + 3] : 0; // alpha
    }
    ctx.putImageData(imageData, 0, 0);

    // Convert to PNG and replace
    const dataUrl = canvas.toDataURL('image/png');
    imgEl.src = dataUrl;
    imgEl.classList.remove('mask-blob');
    imgEl.classList.add('rounded-[2rem]', 'bg-transparent', 'ring-1', 'ring-slate-200/70', 'dark:ring-slate-700', 'shadow-xl');
  } catch (err) {
    // Fallback silently to masked image
    console.error('Background removal failed:', err);
  }
})();

// Scroll-triggered animations with reduced-motion support
(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = Array.from(document.querySelectorAll('[data-animate]'));
  if (items.length === 0) return;
  if (prefersReduced) {
    items.forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
    return;
  }
  const durations = { 'fade-in': 700, 'fade-up': 700, 'scale-in': 700, 'slide-in': 800 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const name = el.getAttribute('data-animate');
        // delay was pre-set when observing; keep it
        el.classList.add('animate-' + name);
        observer.unobserve(el);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

  items.forEach((el, idx) => {
    el.style.opacity = '0';
    el.style.willChange = 'transform, opacity';
    // Stagger siblings lightly
    el.style.animationDelay = ((idx % 6) * 70) + 'ms';
    observer.observe(el);
  });

  // Extra: cascade child project cards when the projects section enters
  const projects = document.querySelector('#projects');
  if (projects) {
    const cards = Array.from(projects.querySelectorAll('.card'));
    const projObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          cards.forEach((c, i) => {
            c.style.opacity = '0';
            c.style.animationDelay = (i * 120) + 'ms';
            c.classList.add('animate-scale-in');
          });
          projObserver.disconnect();
        }
      });
    }, { threshold: 0.2 });
    projObserver.observe(projects);
  }
})();

// Removed upload UI; profile uses assets/profile.png only


