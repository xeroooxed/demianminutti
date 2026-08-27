/**
 * MAPA Studio — Automatic Internationalization (i18n) Engine
 * 
 * 100% Automatic: Detects visitor's device/browser language.
 * - Latin America, Spain, and any Spanish browser locale ('es-*') -> Spanish (es)
 * - Rest of the world -> English (en) [Primary]
 * 
 * There is NO manual UI switcher; the detection is purely automatic.
 */

(function () {
  const TRANSLATIONS = {
    en: {
      page_title: "MAPA — Visualising the unbuilt",
      page_desc: "Visualization, animation, and motion content for developers, architects, and design teams building the next generation of cities.",
      nav_services: "SERVICES",
      nav_works: "WORKS",
      nav_archive: "ARCHIVE",
      nav_about: "ABOUT",
      nav_contact: "CONTACT",
      services_eyebrow: "SERVICES",
      services_title: "Visualising the unbuilt",
      services_subtitle: "We help architecture studios and developers worldwide bring unbuilt projects to life through still imagery, short films, and content packages.",
      service_01_title: "Stills",
      service_01_desc: "Imagery tailored to showcase architectural design and launch marketing campaigns.",
      service_02_title: "Shorts",
      service_02_desc: "Cinematic films that translate architecture into visual narrative.",
      service_03_title: "Workshops",
      service_03_desc: "Elevate your team's knowledge in the realm of visualisation and project communication.",
      studio_eyebrow: "ABOUT",
      studio_p: "We are an architectural visualisation studio collaborating with architecture studios and developers worldwide.<br/><br/>Founded by architect Demian Minutti, who brings 15 years of specialised experience to the field, the studio combines architectural precision with visual storytelling to translate unbuilt designs into clear, compelling narratives.",
      contact_eyebrow: "CONTACT",
      contact_title: "Let's talk.",
      contact_btn: "GET IN TOUCH",
      footer_nav: "NAVIGATION",
      footer_social: "SOCIAL",
      footer_legal: "MAPA Studio is a trading name of MAPA Studio Ltd."
    },
    es: {
      page_title: "MAPA — Visualizando lo no construido",
      page_desc: "Visualización, animación y contenido audiovisual para desarrolladores, arquitectos y estudios que construyen la próxima generación de ciudades.",
      nav_services: "SERVICIOS",
      nav_works: "PROYECTOS",
      nav_archive: "ARCHIVO",
      nav_about: "ESTUDIO",
      nav_contact: "CONTACTO",
      services_eyebrow: "SERVICIOS",
      services_title: "Visualizando lo no construido",
      services_subtitle: "Ayudamos a estudios de arquitectura y desarrolladores en todo el mundo a dar vida a proyectos no construidos a través de imágenes fijas, cortometrajes y paquetes de contenido.",
      service_01_title: "Stills",
      service_01_desc: "Imágenes diseñadas para destacar el diseño arquitectónico e impulsar campañas de comercialización.",
      service_02_title: "Shorts",
      service_02_desc: "Films cinematográficos que traducen la arquitectura en una narrativa visual.",
      service_03_title: "Workshops",
      service_03_desc: "Elevá el conocimiento de tu equipo en visualización y comunicación proyectual.",
      studio_eyebrow: "ESTUDIO",
      studio_p: "Somos un estudio de visualización arquitectónica que colabora con estudios de arquitectura y desarrolladores en todo el mundo.<br/><br/>Fundado por el arquitecto Demian Minutti, quien aporta 15 años de experiencia especializada en el rubro, el estudio combina precisión arquitectónica con narrativa visual para traducir diseños no construidos en historias claras y atractivas.",
      contact_eyebrow: "CONTACTO",
      contact_title: "Hablemos.",
      contact_btn: "ESCRIBINOS",
      footer_nav: "NAVEGACIÓN",
      footer_social: "REDES",
      footer_legal: "MAPA Studio es un nombre comercial de MAPA Studio Ltd."
    }
  };

  /**
   * Determine device / browser language automatically
   */
  function detectDeviceLanguage() {
    const rawLocale = (
      (navigator.languages && navigator.languages.length ? navigator.languages[0] : null) ||
      navigator.language ||
      navigator.userLanguage ||
      'en'
    ).toLowerCase();

    return rawLocale.startsWith('es') ? 'es' : 'en';
  }

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang;

    // Update page title & meta description
    if (dict.page_title) document.title = dict.page_title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.page_desc) metaDesc.setAttribute('content', dict.page_desc);

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (dict[key].includes('<br') || dict[key].includes('<span')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });
  }

  function init() {
    const autoLang = detectDeviceLanguage();
    applyLanguage(autoLang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
