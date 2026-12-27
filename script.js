/* ==========================================================================
   Lapacho Amarillo S.R.L. — Interactive Behavior & i18n
   Zero external dependencies, zero innerHTML injection surfaces
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const formLoadTime = Date.now();

  /* ------------------------------------------------------------------------
     1. Bilingual Dictionary (ES / EN)
     ------------------------------------------------------------------------ */
  const I18N = {
    es: {
      pageTitle: 'Lapacho Amarillo S.R.L. — Limones y Exportación desde Tucumán, Argentina',
      skip: 'Saltar al contenido principal',
      'nav.company': 'Empresa',
      'nav.process': 'Integración',
      'nav.fruit': 'Fruta Fresca',
      'nav.production': 'Producción',
      'nav.team': 'Equipo',
      'nav.contact': 'Contacto',
      'hero.origin': 'Tucumán, Argentina · Exportación Citrícola',
      'hero.title': 'Nuestros limones, del pedemonte al mundo.',
      'hero.subtitle': 'Empresa familiar especializada en la producción, envasado y exportación de limones. Integración vertical de principio a fin para mercados internacionales exigentes.',
      'hero.ctaPrimary': 'Consulta comercial',
      'hero.ctaSecondary': 'Ver proceso productivo',
      'hero.sc1': 'Fincas',
      'hero.sc2': 'Empaque',
      'hero.sc3': 'Exportación',
      'stats.hectares': 'Superficie propia cultivada',
      'stats.packing': 'Planta de empaque automatizada',
      'stats.containers': 'Contenedores exportados (2023)',
      'stats.years': 'Años de trayectoria agropecuaria',
      'company.eyebrow': 'Quiénes Somos',
      'company.title': 'Tradición familiar con estándar internacional.',
      'company.p1': 'Lapacho Amarillo es una empresa familiar especializada en la producción, envasado y exportación de limones. Cuenta con una larga trayectoria en el sector, con más de 70 años en los negocios agropecuarios.',
      'company.p2': 'Comienza a insertarse en el negocio de limones hace 37 años. La integración vertical entre producción de materia prima, cosecha y proceso de empaque es garantía de un producto terminado acorde a los requerimientos de un mercado internacional exigente.',
      'company.m1': 'Años en el sector agropecuario argentino',
      'company.m2': 'Años especializados en el negocio del limón',
      'company.caption': 'Fruta seleccionada de origen propio · Pedemonte tucumano',
      'process.eyebrow': 'Integración Vertical',
      'process.title': 'Calidad controlada en cada capa del proceso.',
      'process.lead': 'Desde el campo propio hasta el embarque internacional, cada etapa está gestionada de forma integrada para asegurar trazabilidad, productividad y consistencia.',
      'iso.s1Step': '01 · Origen',
      'iso.s1Title': 'Fincas Propias',
      'iso.s1Sub': 'Pedemonte tucumano · Riego de última generación',
      'iso.s2Step': '02 · Empaque',
      'iso.s2Title': 'Packing Automatizado',
      'iso.s2Sub': 'Ruta 321 · García Fernández · HACCP & FSMA',
      'iso.s3Step': '03 · Exportación',
      'iso.s3Title': 'Mercados Globales',
      'iso.s3Sub': 'EE. UU., UE y mercado interno todo el año',
      'iso.hint': 'Interactuá con las capas o elegí una etapa para explorar el detalle',
      'process.s1Title': '01. Producción en finca',
      'process.s1Desc': 'Campos ubicados en el pedemonte tucumano, en zona protegida de las heladas, con abundante disponibilidad de agua, riego de última generación y material genético de alta calidad.',
      'process.s2Title': '02. Cosecha y empaque',
      'process.s2Desc': 'Instalaciones con alto nivel tecnológico y automatización. La productividad, el uso eficiente de recursos y el cuidado en cada línea distinguen el producto final.',
      'process.s3Title': '03. Exportación y mercado',
      'process.s3Desc': 'Temporada de exportación de marzo a agosto y presencia en mercado interno durante todo el año, con líneas convencionales, orgánicas para EE. UU. y sin tratamiento postcosecha para UE.',
      'fruit.eyebrow': 'Fruta Fresca',
      'fruit.title': 'Limones de exportación, convencionales y orgánicos.',
      'fruit.lead': 'Lapacho Amarillo produce limones con destino a los principales mercados internacionales durante la campaña marzo–agosto, abasteciendo también al mercado interno todo el año.',
      'fruit.m1Label': 'Contenedores totales (2023)',
      'fruit.m1Note': 'Volumen anual de exportación de limones frescos',
      'fruit.m2Label': 'Limón convencional',
      'fruit.m2Note': 'Contenedores certificados para mercados internacionales',
      'fruit.m3Label': 'Orgánico y sin postcosecha',
      'fruit.m3Note': 'Orgánico NOP para EE. UU. y sin tratamiento postcosecha para UE',
      'fruit.m4Label': 'Abastecimiento interno',
      'fruit.m4Note': 'Presencia continua en el mercado interno argentino',
      'fruit.calendarTitle': 'Calendario anual de campaña',
      'fruit.legendExport': 'Exportación (Mar–Ago)',
      'fruit.legendLocal': 'Mercado interno',
      'cert.fieldTitle': 'Certificaciones de Campo',
      'cert.fieldDesc': 'Estándares internacionales de buenas prácticas agrícolas, sustentabilidad y responsabilidad social.',
      'cert.orgEs': 'Orgánico NOP',
      'cert.packTitle': 'Certificaciones de Empaque',
      'cert.packDesc': 'Inocuidad alimentaria y control de procesos en nuestra planta automatizada de 9.000 m².',
      'prod.eyebrow': 'Producción e Infraestructura',
      'prod.title': 'Tecnología y entorno privilegiado en Tucumán.',
      'prod.lead': 'Nuestras 300 hectáreas en el pedemonte tucumano cuentan con alta calidad genética para maximizar el volumen y la calidad de la fruta. La planta de empaque de 9.000 m² combina automatización y eficiencia de recursos.',
      'gal.g1K': 'Fincas · 300 ha',
      'gal.g1T': 'Pedemonte tucumano protegido de heladas',
      'gal.g2K': 'Proceso · 9.000 m²',
      'gal.g2T': 'Línea de lavado y clasificación',
      'gal.g3K': 'Empaque',
      'gal.g3T': 'Embalaje listo para exportación',
      'gal.g4K': 'Producto',
      'gal.g4T': 'Calidad y frescura de origen',
      'team.eyebrow': 'Nuestro Equipo',
      'team.title': 'Dirección familiar y especialistas en toda la cadena.',
      'team.lead': 'La compañía es dirigida por la familia propietaria y gestionada por equipos especializados en cada área operativa y comercial, con capacitación continua de todo nuestro personal.',
      'team.p1T': 'Producción y cosecha',
      'team.p1D': 'Manejo agronómico, riego, sanidad y cosecha en momento óptimo.',
      'team.p2T': 'Empaque e inocuidad',
      'team.p2D': 'Selección automatizada bajo protocolos HACCP, FSMA y GlobalG.A.P.',
      'team.p3T': 'Comercio internacional',
      'team.p3D': 'Logística, documentación y relación directa con importadores.',
      'team.p4T': 'Administración',
      'team.p4D': 'Gestión financiera y formación permanente del equipo de trabajo.',
      'contact.eyebrow': 'Contacto Directo',
      'contact.title': 'Hablemos sobre la próxima campaña.',
      'contact.lead': 'Comunicación directa con nuestros socios gerentes o a través del formulario comercial.',
      'contact.role': 'Socio Gerente',
      'contact.officeLabel': 'Oficina Comercial',
      'contact.packLabel': 'Planta de Empaque',
      'form.title': 'Enviar una consulta',
      'form.desc': 'Escribinos tu consulta comercial y nuestro equipo te responderá a la brevedad.',
      'form.name': 'Nombre y empresa *',
      'form.email': 'Correo electrónico *',
      'form.subject': 'Asunto',
      'form.message': 'Mensaje *',
      'form.submit': 'Preparar correo de consulta',
      'form.errName': 'Por favor ingresá tu nombre o empresa (mínimo 2 caracteres).',
      'form.errEmail': 'Por favor ingresá un correo electrónico válido.',
      'form.errMessage': 'Por favor escribí un mensaje de al menos 10 caracteres.',
      'form.errSpam': 'No pudimos validar el envío. Intentá nuevamente en unos segundos.',
      'form.ok': 'Correo preparado correctamente. Si tu cliente de correo no se abrió, escribinos directamente a info@lapachoamarillo.com.ar.',
      'ph.name': 'Juan Pérez — Importadora S.A.',
      'ph.email': 'compras@empresa.com',
      'ph.subject': 'Consulta campaña de exportación',
      'ph.message': 'Contanos el mercado destino, volumen estimado o tipo de fruta (convencional / orgánica).',
      'footer.desc': 'Producción, empaque y exportación de limones desde Tucumán, Argentina. Empresa familiar con más de 70 años en el sector agropecuario.',
      'footer.officeShort': 'Fermín Cariola 1438 · Yerba Buena · Tucumán',
      'footer.rights': 'Todos los derechos reservados.',
      'footer.devBy': 'Desarrollado por',
      'footer.location': 'Fermín Cariola 1438 · Yerba Buena · CP 4107 · Tucumán, Argentina',
      months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
      gallery: [
        { src: 'assets/images/hero-grove.jpg', caption: 'Fincas de limón en el pedemonte tucumano — 300 hectáreas propias.' },
        { src: 'assets/images/packing-line.jpg', caption: 'Línea automatizada de lavado y clasificación — planta de 9.000 m².' },
        { src: 'assets/images/export-boxes.jpg', caption: 'Cajas de limones frescas listas para exportación internacional.' },
        { src: 'assets/images/fresh-lemons.jpg', caption: 'Limones frescos seleccionados de origen propio.' },
      ],
    },
    en: {
      pageTitle: 'Lapacho Amarillo S.R.L. — Lemon Production & Export from Tucumán, Argentina',
      skip: 'Skip to main content',
      'nav.company': 'Company',
      'nav.process': 'Integration',
      'nav.fruit': 'Fresh Fruit',
      'nav.production': 'Production',
      'nav.team': 'Team',
      'nav.contact': 'Contact',
      'hero.origin': 'Tucumán, Argentina · Citrus Exports',
      'hero.title': 'Our lemons, from the foothills to the world.',
      'hero.subtitle': 'Family-owned company specialized in the production, packaging, and export of lemons. End-to-end vertical integration for demanding international markets.',
      'hero.ctaPrimary': 'Commercial inquiry',
      'hero.ctaSecondary': 'Explore production process',
      'hero.sc1': 'Groves',
      'hero.sc2': 'Packing',
      'hero.sc3': 'Export',
      'stats.hectares': 'Own cultivated hectares',
      'stats.packing': 'Automated packinghouse',
      'stats.containers': 'Exported containers (2023)',
      'stats.years': 'Years in agribusiness',
      'company.eyebrow': 'About Us',
      'company.title': 'Family heritage with international standards.',
      'company.p1': 'Lapacho Amarillo is a family-owned company specialized in the production, packaging, and export of lemons. It has a long track record in the sector, spanning over 70 years in agricultural business.',
      'company.p2': 'The company entered the lemon business 37 years ago. Vertical integration between raw material production, harvesting, and the packaging process ensures a finished product that meets the requirements of a demanding international market.',
      'company.m1': 'Years in Argentine agribusiness',
      'company.m2': 'Years specialized in the lemon industry',
      'company.caption': 'Estate-grown selected fruit · Tucumán foothills',
      'process.eyebrow': 'Vertical Integration',
      'process.title': 'Quality controlled across every layer of the process.',
      'process.lead': 'From our own groves to international shipment, every stage is managed seamlessly to guarantee traceability, productivity, and consistent quality.',
      'iso.s1Step': '01 · Origin',
      'iso.s1Title': 'Own Groves',
      'iso.s1Sub': 'Tucumán foothills · State-of-the-art irrigation',
      'iso.s2Step': '02 · Packing',
      'iso.s2Title': 'Automated Packing',
      'iso.s2Sub': 'Route 321 · García Fernández · HACCP & FSMA',
      'iso.s3Step': '03 · Export',
      'iso.s3Title': 'Global Markets',
      'iso.s3Sub': 'US, EU and year-round domestic market',
      'iso.hint': 'Interact with the layers or select a stage to inspect details',
      'process.s1Title': '01. Estate production',
      'process.s1Desc': 'Fields located in the frost-protected Tucumán foothills with abundant water availability, state-of-the-art irrigation technology, and high-quality genetic plant material.',
      'process.s2Title': '02. Harvesting and packing',
      'process.s2Desc': 'High-tech automated packing facilities covering 9,000 m². Productivity, efficient resource utilization, and care on every line set the final product apart.',
      'process.s3Title': '03. Export and market supply',
      'process.s3Desc': 'Export season runs from March through August alongside year-round domestic supply, offering conventional, US organic, and EU postharvest-treatment-free lines.',
      'fruit.eyebrow': 'Fresh Fruit',
      'fruit.title': 'Export-grade conventional and organic lemons.',
      'fruit.lead': 'Lapacho Amarillo produces lemons for major international markets during the March–August export season, while supplying the domestic market year-round.',
      'fruit.m1Label': 'Total containers (2023)',
      'fruit.m1Note': 'Annual fresh lemon export volume',
      'fruit.m2Label': 'Conventional lemons',
      'fruit.m2Note': 'Certified containers for international markets',
      'fruit.m3Label': 'Organic & treatment-free',
      'fruit.m3Note': 'NOP Organic for the US and postharvest-treatment-free for the EU',
      'fruit.m4Label': 'Domestic supply',
      'fruit.m4Note': 'Continuous presence in the Argentine domestic market',
      'fruit.calendarTitle': 'Annual campaign calendar',
      'fruit.legendExport': 'Export (Mar–Aug)',
      'fruit.legendLocal': 'Domestic market',
      'cert.fieldTitle': 'Field Certifications',
      'cert.fieldDesc': 'International standards for good agricultural practices, sustainability, and social responsibility.',
      'cert.orgEs': 'Organic NOP',
      'cert.packTitle': 'Packinghouse Certifications',
      'cert.packDesc': 'Food safety and process control inside our 9,000 m² automated packing facility.',
      'prod.eyebrow': 'Production & Infrastructure',
      'prod.title': 'Technology and privileged terroir in Tucumán.',
      'prod.lead': 'Our 300 hectares in the Tucumán foothills rely on high-standard genetic material to maximize fruit quality and yield per hectare. Our 9,000 m² packing facility combines automation with efficient resource use.',
      'gal.g1K': 'Groves · 300 ha',
      'gal.g1T': 'Frost-protected Tucumán foothills',
      'gal.g2K': 'Process · 9,000 m²',
      'gal.g2T': 'Automated washing and sorting line',
      'gal.g3K': 'Packing',
      'gal.g3T': 'Export-ready packaging',
      'gal.g4K': 'Product',
      'gal.g4T': 'Estate quality and freshness',
      'team.eyebrow': 'Our Team',
      'team.title': 'Family leadership and specialists across the chain.',
      'team.lead': 'The company is family-directed and managed by specialized teams across every operational and commercial area, with ongoing training for our staff.',
      'team.p1T': 'Production & harvest',
      'team.p1D': 'Agronomic management, irrigation, plant health, and optimal harvest timing.',
      'team.p2T': 'Packing & food safety',
      'team.p2D': 'Automated sorting under HACCP, FSMA, and GlobalG.A.P. protocols.',
      'team.p3T': 'International trade',
      'team.p3D': 'Logistics, export documentation, and direct importer relations.',
      'team.p4T': 'Administration',
      'team.p4D': 'Financial management and continuous training for all personnel.',
      'contact.eyebrow': 'Direct Contact',
      'contact.title': 'Let’s discuss the next season.',
      'contact.lead': 'Reach our managing partners directly or prepare a commercial inquiry below.',
      'contact.role': 'Managing Partner',
      'contact.officeLabel': 'Commercial Office',
      'contact.packLabel': 'Packinghouse',
      'form.title': 'Send an inquiry',
      'form.desc': 'Send us your commercial inquiry and our team will reply promptly.',
      'form.name': 'Name & company *',
      'form.email': 'Email address *',
      'form.subject': 'Subject',
      'form.message': 'Message *',
      'form.submit': 'Prepare inquiry email',
      'form.errName': 'Please enter your name or company (at least 2 characters).',
      'form.errEmail': 'Please enter a valid email address.',
      'form.errMessage': 'Please write a message of at least 10 characters.',
      'form.errSpam': 'We could not validate the submission. Please try again in a few seconds.',
      'form.ok': 'Inquiry email prepared. If your email app did not open, please write directly to info@lapachoamarillo.com.ar.',
      'ph.name': 'Jane Doe — Fresh Imports LLC',
      'ph.email': 'buying@company.com',
      'ph.subject': 'Export season inquiry',
      'ph.message': 'Share your destination market, estimated volume, or fruit type (conventional / organic).',
      'footer.desc': 'Production, packaging, and export of lemons from Tucumán, Argentina. Family-owned company with over 70 years in agribusiness.',
      'footer.officeShort': 'Fermín Cariola 1438 · Yerba Buena · Tucumán',
      'footer.rights': 'All rights reserved.',
      'footer.devBy': 'Developed by',
      'footer.location': 'Fermín Cariola 1438 · Yerba Buena · CP 4107 · Tucumán, Argentina',
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      gallery: [
        { src: 'assets/images/hero-grove.jpg', caption: 'Lemon groves in the Tucumán foothills — 300 own hectares.' },
        { src: 'assets/images/packing-line.jpg', caption: 'Automated washing and sorting line — 9,000 m² facility.' },
        { src: 'assets/images/export-boxes.jpg', caption: 'Fresh lemon cartons ready for international export.' },
        { src: 'assets/images/fresh-lemons.jpg', caption: 'Selected fresh lemons from our own estates.' },
      ],
    },
  };

  let currentLang = 'es';
  try {
    const saved = window.localStorage.getItem('la_lang');
    if (saved === 'en' || saved === 'es') currentLang = saved;
  } catch (_) {
    // Ignore storage access errors in strict privacy modes
  }

  function renderCalendar(lang) {
    const container = document.getElementById('season-months');
    if (!container) return;
    while (container.firstChild) container.removeChild(container.firstChild);

    const months = I18N[lang].months;
    // Export season: March (2) through August (7)
    months.forEach((label, idx) => {
      const col = document.createElement('div');
      col.className = idx >= 2 && idx <= 7 ? 'season-month season-month--export' : 'season-month';

      const bar = document.createElement('div');
      bar.className = 'season-month__bar';

      const text = document.createElement('span');
      text.textContent = label;

      col.appendChild(bar);
      col.appendChild(text);
      container.appendChild(col);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    if (nameInput) nameInput.placeholder = dict['ph.name'];
    if (emailInput) emailInput.placeholder = dict['ph.email'];
    if (subjectInput) subjectInput.placeholder = dict['ph.subject'];
    if (messageInput) messageInput.placeholder = dict['ph.message'];

    document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    renderCalendar(lang);

    try {
      window.localStorage.setItem('la_lang', lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang === 'es' || lang === 'en') applyLanguage(lang);
    });
  });

  /* ------------------------------------------------------------------------
     2. Anti-scraping Email Assembly
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-email-user][data-email-domain]').forEach((link) => {
    const user = link.getAttribute('data-email-user');
    const domain = link.getAttribute('data-email-domain');
    if (!user || !domain) return;
    const addr = user + '@' + domain;
    link.setAttribute('href', 'mailto:' + addr);
    link.textContent = addr;
  });

  /* ------------------------------------------------------------------------
     3. Current Year in Footer
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     4. Header Scroll State, Back-to-Top & Hero Parallax
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');
  const heroMedia = document.getElementById('hero-media');

  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 40);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 420);
      if (heroMedia && !prefersReducedMotion && y < window.innerHeight * 1.2) {
        heroMedia.style.transform = 'translate3d(0,' + (y * 0.14).toFixed(1) + 'px,0)';
      }
      scrollTicking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     5. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function setMenuOpen(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
    mobileNav.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMenuOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal & Active Nav Highlighting
     ------------------------------------------------------------------------ */
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  if ('IntersectionObserver' in window) {
    const navLinks = Array.from(document.querySelectorAll('.nav__link'));
    const sectionObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    document.querySelectorAll('main section[id]').forEach((sec) => sectionObs.observe(sec));
  }

  /* ------------------------------------------------------------------------
     7. Interactive Hero Scene Switcher, Mouse Parallax & Count-Up Metrics
     ------------------------------------------------------------------------ */
  const heroSlides = Array.from(document.querySelectorAll('[data-hero-slide]'));
  const heroTriggers = Array.from(document.querySelectorAll('[data-hero-trigger]'));
  const heroSection = document.getElementById('inicio');
  let heroIndex = 0;
  let heroTimer = null;

  function setHeroScene(index) {
    if (!heroSlides.length) return;
    heroIndex = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((img, idx) => {
      img.classList.toggle('is-active', idx === heroIndex);
    });

    heroTriggers.forEach((btn, idx) => {
      const active = idx === heroIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function startHeroAutoplay() {
    if (prefersReducedMotion || heroSlides.length < 2) return;
    stopHeroAutoplay();
    heroTimer = window.setInterval(() => {
      setHeroScene(heroIndex + 1);
    }, 6500);
  }

  function stopHeroAutoplay() {
    if (heroTimer) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  heroTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-hero-trigger')) || 0;
      setHeroScene(idx);
      startHeroAutoplay();
    });
  });

  if (heroSection) {
    heroSection.addEventListener('mouseenter', stopHeroAutoplay);
    heroSection.addEventListener('mouseleave', startHeroAutoplay);
  }

  startHeroAutoplay();

  // Gentle cursor-driven parallax on hero background (desktop)
  if (heroSection && heroMedia && !prefersReducedMotion && !isTouchDevice) {
    let hRaf = null;
    heroSection.addEventListener('mousemove', (e) => {
      if (hRaf) return;
      hRaf = window.requestAnimationFrame(() => {
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const scrollY = (window.scrollY || window.pageYOffset) * 0.14;
        heroMedia.style.transform =
          'translate3d(' + (-nx * 14).toFixed(1) + 'px,' + (scrollY - ny * 10).toFixed(1) + 'px,0)';
        hRaf = null;
      });
    });

    heroSection.addEventListener('mouseleave', () => {
      const scrollY = (window.scrollY || window.pageYOffset) * 0.14;
      heroMedia.style.transform = 'translate3d(0,' + scrollY.toFixed(1) + 'px,0)';
    });
  }

  // Animated count-up metrics on load
  const countupEls = Array.from(document.querySelectorAll('[data-countup]'));
  if (countupEls.length && !prefersReducedMotion) {
    countupEls.forEach((el) => {
      const target = Number(el.getAttribute('data-countup')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const useDot = el.getAttribute('data-format') === 'dot';
      const duration = 1200;
      const startTime = performance.now();

      function formatVal(val) {
        if (!useDot) return String(val) + suffix;
        return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + suffix;
      }

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = formatVal(current);
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        }
      }

      window.requestAnimationFrame(tick);
    });
  }

  /* ------------------------------------------------------------------------
     7b. Interactive 3D Card Deck (Vertical Integration)
     ------------------------------------------------------------------------ */
  const deckStack = document.getElementById('deck-stack');
  const deckCards = Array.from(document.querySelectorAll('.deck-card[data-stage]'));
  const stageTriggers = Array.from(document.querySelectorAll('[data-stage-trigger]'));
  const deckPrev = document.getElementById('deck-prev');
  const deckNext = document.getElementById('deck-next');
  const deckCounter = document.getElementById('deck-counter');
  let activeStage = 0;

  function setActiveStage(index) {
    const total = deckCards.length;
    if (!deckStack || total === 0) return;
    activeStage = ((Number(index) % total) + total) % total;
    deckStack.setAttribute('data-active', String(activeStage));

    // Position cards so selected card glides smoothly to the front
    deckCards.forEach((card) => {
      const stageIdx = Number(card.getAttribute('data-stage'));
      const rel = (stageIdx - activeStage + total) % total;
      const pos = rel === 0 ? 'front' : rel === 1 ? 'next' : 'back';
      card.setAttribute('data-pos', pos);
    });

    stageTriggers.forEach((btn) => {
      const isMatch = Number(btn.getAttribute('data-stage-trigger')) === activeStage;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    if (deckCounter) {
      deckCounter.textContent = (activeStage + 1) + ' / ' + total;
    }
  }

  deckCards.forEach((card) => {
    card.addEventListener('click', () => {
      const stage = card.getAttribute('data-stage');
      if (stage !== null) setActiveStage(Number(stage));
    });
  });

  stageTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const stage = btn.getAttribute('data-stage-trigger');
      if (stage !== null) setActiveStage(Number(stage));
    });
  });

  if (deckPrev) deckPrev.addEventListener('click', () => setActiveStage(activeStage - 1));
  if (deckNext) deckNext.addEventListener('click', () => setActiveStage(activeStage + 1));

  setActiveStage(0);

  /* ------------------------------------------------------------------------
     8. Subtle 3D Tilt Micro-Interactions (Option 4)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && !isTouchDevice) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      const maxDeg = Number(card.getAttribute('data-tilt-max')) || 5;
      let rafId = null;

      card.addEventListener('mouseenter', () => {
        card.classList.add('is-tilting');
      });

      card.addEventListener('mousemove', (e) => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          const rotateY = px * maxDeg * 2;
          const rotateX = -py * maxDeg * 2;
          card.style.transform =
            'perspective(1000px) rotateX(' +
            rotateX.toFixed(2) +
            'deg) rotateY(' +
            rotateY.toFixed(2) +
            'deg) translateZ(6px)';
          rafId = null;
        });
      });

      card.addEventListener('mouseleave', () => {
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Gallery Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let lightboxIndex = 0;

  function updateLightbox() {
    const items = I18N[currentLang].gallery;
    const item = items[lightboxIndex];
    if (!item || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption + ' (' + (lightboxIndex + 1) + ' / ' + items.length + ')';
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lightboxIndex = index;
    updateLightbox();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    const total = I18N[currentLang].gallery.length;
    lightboxIndex = (lightboxIndex + delta + total) % total;
    updateLightbox();
  }

  document.querySelectorAll('[data-lightbox-index]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.getAttribute('data-lightbox-index')) || 0;
      openLightbox(idx);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('is-open')) closeLightbox();
      if (mobileNav && mobileNav.classList.contains('is-open')) setMenuOpen(false);
    } else if (lightbox && lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    }
  });

  /* ------------------------------------------------------------------------
     10. Protected Static B2B Contact Form
     ------------------------------------------------------------------------ */
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  function showStatus(type, msg) {
    if (!formStatus) return;
    formStatus.className = 'form-status is-' + type;
    formStatus.textContent = msg;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const dict = I18N[currentLang];

      const hp = (document.getElementById('website') || {}).value || '';
      const elapsed = Date.now() - formLoadTime;
      if (hp.trim() !== '' || elapsed < 2500) {
        showStatus('error', dict['form.errSpam']);
        return;
      }

      const name = ((document.getElementById('name') || {}).value || '').trim();
      const email = ((document.getElementById('email') || {}).value || '').trim();
      const subject = ((document.getElementById('subject') || {}).value || '').trim();
      const message = ((document.getElementById('message') || {}).value || '').trim();

      if (name.length < 2) {
        showStatus('error', dict['form.errName']);
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(email)) {
        showStatus('error', dict['form.errEmail']);
        return;
      }

      if (message.length < 10) {
        showStatus('error', dict['form.errMessage']);
        return;
      }

      const recipient = 'info' + '@' + 'lapachoamarillo.com.ar';
      const finalSubject = subject || (currentLang === 'es' ? 'Consulta comercial — Lapacho Amarillo' : 'Commercial inquiry — Lapacho Amarillo');
      const bodyLines = [
        (currentLang === 'es' ? 'Nombre / Empresa: ' : 'Name / Company: ') + name,
        (currentLang === 'es' ? 'Correo: ' : 'Email: ') + email,
        '',
        message,
      ];
      const mailtoUrl =
        'mailto:' +
        recipient +
        '?subject=' +
        encodeURIComponent(finalSubject) +
        '&body=' +
        encodeURIComponent(bodyLines.join('\n'));

      showStatus('success', dict['form.ok']);
      window.location.href = mailtoUrl;
      form.reset();
    });
  }

  // Initialize language & dynamic sections
  applyLanguage(currentLang);
})();
