const translations = {
  en: {
    pageTitle: 'Roberto Moreno - QA Automation & AI Quality',
    pageDescription: 'Roberto Moreno - QA automation engineer focused on reliable software and AI quality.',
    skip: 'Skip to content',
    toggleLabel: 'Switch to Spanish',
    heroEyebrow: 'QA AUTOMATION / AI QUALITY',
    heroRole: 'Senior QA Automation Engineer · AI Quality Specialist',
    heroIntro: "I'm a QA engineer from Monterrey with 9 years in software quality, including 4 years in test automation. I build browser tests and explore how AI can support testing while keeping results clear and useful.",
    scrollCue: 'Scroll to explore',
    location: 'MONTERREY, MEXICO',
    openToWorkLabel: 'OPEN TO WORK',
    openToWorkLookingLabel: 'Looking for',
    openToWorkLooking: 'Senior QA / QA Automation / AI Quality Engineer / QA Lead',
    openToWorkTypeLabel: 'Type',
    openToWorkType: 'Full-time',
    openToWorkLocationLabel: 'Location',
    openToWorkLocation: 'Remote from Mexico, or hybrid in Monterrey',
    openToWorkFocusLabel: 'Focus',
    openToWorkFocus: 'Teams building AI-powered products — LLM evaluation, agent testing, and Playwright/TypeScript end-to-end automation.',
    openToWorkViewResume: 'View resume',
    openToWorkEmailMe: 'Email me',
    copyEmail: 'Copy',
    copiedEmail: 'Copied',
    copyEmailAria: 'Copy email address',
    contactNav: 'Contact',
    resumeNav: 'Resume',
    workLabel: 'MY WORK',
    workTitle: 'Selected work.',
    workIntro: 'Four projects in end-to-end automation, AI-assisted tooling, agent evaluation, and a personal job-search pipeline.',
    jobTrackerKind: 'PERSONAL TOOL',
    jobTrackerTitle: 'Job Tracker',
    jobTrackerDescription: 'I needed a reliable view of my job search without losing recruiter replies in Junk or drowning in alert digests. I built a local-only Outlook.com tracker—working with Devin as a coding partner—that reads Inbox and Junk via Microsoft Graph (Mail.Read), filters noise with keyword rules, then uses Gemini or Codex to classify the rest in English or Spanish into a timeline: applied → interview → offer/rejected, with a Review queue when the model is unsure.',
    jobTrackerNote: 'LOCAL-ONLY · OUTLOOK.COM',
    agentLabKind: 'AGENTIC TESTING',
    agentLabDescription: 'I built a lab around a practice shop to compare how Playwright’s official agents and custom Codex agents plan, write, and repair browser tests. I wanted to see whether a repair could get a broken test running again and still catch a known cart bug.',
    agentLabNote: 'HEALER COMPARISON COMPLETE',
    aiKind: 'AI-ASSISTED TESTING',
    aiDescription: 'I built a prototype that lets Claude explore an approved web app through Playwright. It records browser steps and findings so a one-off exploration can become a test someone else can replay and a report they can review.',
    aiNote: 'PERSONAL PROTOTYPE',
    bbvaKind: 'E2E AUTOMATION',
    bbvaTitle: 'BBVA México Credit Card Journeys',
    bbvaDescription: 'I built a Playwright suite for the public BBVA México credit card catalog to check that visitors can find a card and open the right detail page. Shared page objects and fixtures let the tests reuse the same journey, with a different expected URL and heading for each card.',
    bbvaNote: 'INDEPENDENT PROJECT · NOT AFFILIATED WITH BBVA',
    outputsLabel: 'OUTPUTS & RESULTS',
    outputsTitle: 'Evidence from the work.',
    outputsIntro: 'Follow each example to the run notes or code behind it.',
    evidenceJobTrackerProject: 'JOB TRACKER',
    evidenceJobTrackerKind: 'LOCAL MAIL PIPELINE',
    evidenceJobTrackerTitle: 'From mailbox noise to a tracked pipeline',
    evidenceJobTrackerDescription: 'Job mail mixed with digests and Junk made application status hard to trust. The app keeps applications and a timeline on disk, on this machine only—there is no hosted demo, and UI screenshots are not on the portfolio yet.',
    evidenceJobTrackerProofLabel: 'How I built it',
    evidenceJobTrackerProof: 'Keyword prefilter → AI screen/extract → merge by conversation, company, and role. Tokens stay encrypted with Windows DPAPI; the server binds only to <strong>127.0.0.1</strong>. I paired with Devin on the implementation; the GitHub repo is public even though the app itself stays local.',
    evidenceJobTrackerLink: 'Read the setup and pipeline',
    evidenceAgentLabKind: 'RECORDED TEST RUNS',
    evidenceAgentLabTitle: 'Can an AI agent repair a test and still catch the bug?',
    evidenceAgentLabDescription: 'I gave both AI repair agents the same test with an outdated <strong>Add to cart</strong> selector. Both repaired tests passed on the working Toolshop site. On the version with a known cart bug, they still caught a subtotal of <strong>$00.00</strong> where the expected value was <strong>$14.15</strong>.',
    evidenceAgentLabProofLabel: 'How I evaluated it',
    evidenceAgentLabProof: 'I used the same scoring criteria for both agents and checked which step failed in each run. Both specs from the custom test-writing agent passed on the working site. On the version with the bug, they stopped at a catalog selector before reaching the cart.',
    evidenceAgentLabLink: 'Read the CART-01 comparison',
    evidenceAiProject: 'AI EXPLORATORY TESTER',
    evidenceAiKind: 'PROTOTYPE IMPLEMENTATION',
    evidenceAiTitle: 'Turning browser exploration into a replayable test',
    evidenceAiDescription: 'A browser session is hard to reproduce without a record of what happened. I built a prototype that saves the steps it records as Playwright specs and writes its findings to a Markdown report.',
    evidenceAiProofLabel: 'How I kept exploration in scope',
    evidenceAiProof: 'I gave Claude a fixed set of browser actions, restricted its navigation tool to the target site, and set action and time limits.',
    evidenceAiLink: 'Inspect the prototype code',
    evidenceBbvaProject: 'BBVA MÉXICO CREDIT CARD JOURNEYS',
    evidenceBbvaKind: 'DOCUMENTED TEST FIX',
    evidenceBbvaTitle: 'Testing cards hidden behind “Show more”',
    evidenceBbvaDescription: 'Some cards appeared only after clicking <strong>Ver más</strong> (Show more). Tests for those cards stalled before reaching the detail page. I inspected the catalog and updated the test to reveal more cards until the requested link was visible.',
    evidenceBbvaProofLabel: 'How I made the fix reusable',
    evidenceBbvaProof: 'I put the fix in the shared page object, so 11 detail cases can reuse the same navigation and check each card’s expected URL and heading.',
    evidenceBbvaLink: 'See the investigation and fix',
    inProgressTitle: 'Work in progress.',
    heuristicPrivate: 'PRIVATE REPOSITORY',
    heuristicDescription: 'The project has 12 scripted Playwright tests and six acceptance cases for a planned rule-based explorer. The design specifies Markdown and JSON reports and replayable browser flows.',
    heuristicRunLabel: 'Scripted test baseline',
    heuristicRun: 'The project README reports 8 of 12 tests passed in the latest full Chrome run. The other four hit Automation Exercise’s queue-full page and passed in follow-up runs.',
    skillsLabel: 'WHAT I BRING',
    skillsTitle: 'The practice behind the work.',
    skillsIntro: 'A practical toolkit for testing user journeys, APIs and AI-powered behavior.',
    skillQualityTitle: 'Quality engineering',
    skillQualityText: 'Test strategy · Exploratory testing · Risk analysis · QA leadership',
    skillAutomationTitle: 'Automation & APIs',
    skillAutomationText: 'Playwright · TypeScript · Page Object Model · Fixtures · API testing',
    skillAiTitle: 'AI product quality',
    skillAiText: 'LLM evaluations · Hallucination checks · Prompt-injection testing · Output reliability',
    contactLabel: "LET'S TALK",
    // TEMP provisional title A — Roberto picks among A/B/C
    contactTitle: "Hiring for QA or AI quality? Let's talk.",
    contactTitleB: "Let's work together.",
    contactTitleC: "Open to new roles. Let's talk.",
    contactDescription: "Have a QA challenge, an automation idea or an AI feature to evaluate? I'd be glad to talk.",
    emailLabel: 'Email',
    linkedinLabel: 'Connect professionally',
    xLabel: 'Follow updates',
    githubLabel: 'Browse the repositories',
    footerText: 'Built in Monterrey, Mexico.'
  },
  es: {
    pageTitle: 'Roberto Moreno - Automatización QA y calidad de IA',
    pageDescription: 'Roberto Moreno - ingeniero de QA enfocado en automatización y calidad de software e IA.',
    skip: 'Saltar al contenido',
    toggleLabel: 'Switch to English',
    heroEyebrow: 'AUTOMATIZACIÓN QA / CALIDAD DE IA',
    heroRole: 'Senior QA Automation Engineer · Especialista en calidad de IA',
    heroIntro: 'Soy ingeniero de QA en Monterrey, con 9 años de experiencia en calidad de software, incluidos 4 años en automatización de pruebas. Creo pruebas de navegador y exploro cómo la IA puede apoyar el testing con resultados claros y útiles.',
    scrollCue: 'Desliza para explorar',
    location: 'MONTERREY, MÉXICO',
    openToWorkLabel: 'OPEN TO WORK',
    openToWorkLookingLabel: 'Busco',
    openToWorkLooking: 'Senior QA / QA Automation / AI Quality Engineer / QA Lead',
    openToWorkTypeLabel: 'Tipo',
    openToWorkType: 'Tiempo completo',
    openToWorkLocationLabel: 'Ubicación',
    openToWorkLocation: 'Remoto desde México, o híbrido en Monterrey',
    openToWorkFocusLabel: 'Enfoque',
    openToWorkFocus: 'Equipos que construyen productos con IA — evaluación de LLM, pruebas de agentes y automatización end-to-end con Playwright/TypeScript.',
    openToWorkViewResume: 'Ver resume',
    openToWorkEmailMe: 'Escríbeme',
    copyEmail: 'Copiar',
    copiedEmail: 'Copiado',
    copyEmailAria: 'Copiar dirección de correo',
    contactNav: 'Contacto',
    resumeNav: 'Resume',
    workLabel: 'MIS PROYECTOS',
    workTitle: 'Trabajo seleccionado.',
    workIntro: 'Cuatro proyectos de automatización de extremo a extremo, herramientas con IA, evaluación de agentes y un pipeline personal de búsqueda de empleo.',
    jobTrackerKind: 'HERRAMIENTA PERSONAL',
    jobTrackerTitle: 'Job Tracker',
    jobTrackerDescription: 'Necesitaba una vista clara de mi búsqueda de empleo sin perder respuestas de reclutadores en Correo no deseado ni ahogarme en alertas. Creé un tracker local de Outlook.com—trabajando con Devin como pareja de código—que lee Inbox y Correo no deseado con Microsoft Graph (Mail.Read), filtra ruido con reglas y usa Gemini o Codex para clasificar el resto en inglés o español en una línea de tiempo: aplicado → entrevista → oferta/rechazo, con cola de revisión cuando el modelo no está seguro.',
    jobTrackerNote: 'SOLO LOCAL · OUTLOOK.COM',
    agentLabKind: 'PRUEBAS CON AGENTES',
    agentLabDescription: 'Armé un laboratorio con una tienda de práctica para comparar cómo los agentes oficiales de Playwright y los agentes personalizados de Codex planean, escriben y reparan pruebas de navegador. Quería ver si una reparación permitía volver a ejecutar una prueba y seguir detectando un defecto conocido del carrito.',
    agentLabNote: 'COMPARACIÓN DE AGENTES HEALER COMPLETA',
    aiKind: 'PRUEBAS CON APOYO DE IA',
    aiDescription: 'Creé un prototipo que permite a Claude explorar una aplicación web autorizada mediante Playwright. Registra los pasos y hallazgos para convertir una sesión de exploración en una prueba reproducible y un informe que otra persona pueda revisar.',
    aiNote: 'PROTOTIPO PERSONAL',
    bbvaKind: 'AUTOMATIZACIÓN E2E',
    bbvaTitle: 'BBVA México: flujos de tarjetas',
    bbvaDescription: 'Creé una suite de Playwright para el catálogo público de tarjetas de crédito de BBVA México. Comprueba que una persona pueda encontrar una tarjeta y abrir su página de detalle. Los objetos de página y los fixtures permiten reutilizar el mismo recorrido con la URL y el encabezado esperados de cada tarjeta.',
    bbvaNote: 'PROYECTO INDEPENDIENTE · SIN AFILIACIÓN CON BBVA',
    outputsLabel: 'SALIDAS Y RESULTADOS',
    outputsTitle: 'Evidencia del trabajo.',
    outputsIntro: 'Cada ejemplo enlaza a las notas de ejecución o al código correspondiente.',
    evidenceJobTrackerProject: 'JOB TRACKER',
    evidenceJobTrackerKind: 'PIPELINE LOCAL DE CORREO',
    evidenceJobTrackerTitle: 'Del ruido del buzón a un pipeline rastreable',
    evidenceJobTrackerDescription: 'El correo de postulaciones mezclado con digests y Correo no deseado hacía poco fiable el estado de cada aplicación. La app guarda postulaciones y la línea de tiempo en disco, solo en esta máquina: no hay demo alojada, y las capturas de UI aún no están en el portfolio.',
    evidenceJobTrackerProofLabel: 'Cómo lo construí',
    evidenceJobTrackerProof: 'Prefiltro por palabras clave → cribado/extracción con IA → fusión por conversación, empresa y rol. Los tokens quedan cifrados con Windows DPAPI; el servidor solo escucha en <strong>127.0.0.1</strong>. Trabajé con Devin en la implementación; el repo de GitHub es público aunque la app se quede local.',
    evidenceJobTrackerLink: 'Leer el setup y el pipeline',
    evidenceAgentLabKind: 'EJECUCIONES DOCUMENTADAS',
    evidenceAgentLabTitle: '¿Puede un agente de IA reparar una prueba y seguir detectando el defecto?',
    evidenceAgentLabDescription: 'Le di a cada agente la misma prueba, que usaba un selector desactualizado para <strong>Agregar al carrito</strong>. Las dos pruebas reparadas pasaron en la versión estándar de Toolshop. En la versión con un defecto conocido, ambas detectaron un subtotal de <strong>$00.00</strong> cuando se esperaban <strong>$14.15</strong>.',
    evidenceAgentLabProofLabel: 'Cómo evalué las reparaciones',
    evidenceAgentLabProof: 'Usé los mismos criterios para evaluar a ambos agentes y revisé en qué paso fallaba cada prueba. Las dos pruebas del generador personalizado pasaron en la versión estándar. En la versión con el defecto, se detuvieron en el selector del catálogo antes de llegar al carrito.',
    evidenceAgentLabLink: 'Leer la comparación de CART-01',
    evidenceAiProject: 'AI EXPLORATORY TESTER',
    evidenceAiKind: 'IMPLEMENTACIÓN DEL PROTOTIPO',
    evidenceAiTitle: 'Convertir una exploración en una prueba reproducible',
    evidenceAiDescription: 'Para repetir una sesión de exploración hace falta registrar qué ocurrió. Creé un prototipo que guarda los pasos registrados como pruebas de Playwright y escribe sus hallazgos en un informe Markdown.',
    evidenceAiProofLabel: 'Cómo limité el alcance de la exploración',
    evidenceAiProof: 'Le di a Claude un conjunto fijo de acciones en el navegador, restringí su herramienta de navegación al sitio de prueba y puse límites de acciones y tiempo.',
    evidenceAiLink: 'Revisar el código del prototipo',
    evidenceBbvaProject: 'BBVA MÉXICO: FLUJOS DE TARJETAS',
    evidenceBbvaKind: 'CORRECCIÓN DOCUMENTADA',
    evidenceBbvaTitle: 'Probar tarjetas ocultas tras «Ver más»',
    evidenceBbvaDescription: 'Algunas tarjetas solo aparecían al hacer clic en <strong>Ver más</strong>. Sus pruebas se detenían antes de llegar a la página de detalle. Inspeccioné el catálogo y ajusté la prueba para desplegar más tarjetas hasta que el enlace buscado fuera visible.',
    evidenceBbvaProofLabel: 'Cómo reutilicé la corrección',
    evidenceBbvaProof: 'Apliqué la corrección al objeto de página compartido. Así, 11 casos de detalle pueden reutilizar la misma navegación y comprobar la URL y el encabezado esperados de cada tarjeta.',
    evidenceBbvaLink: 'Ver la investigación y la corrección',
    inProgressTitle: 'Trabajo en curso.',
    heuristicPrivate: 'REPOSITORIO PRIVADO',
    heuristicDescription: 'El proyecto cuenta con 12 pruebas de Playwright y seis casos de aceptación para un explorador basado en reglas todavía en fase de diseño. El diseño contempla informes en Markdown y JSON, así como recorridos reproducibles en el navegador.',
    heuristicRunLabel: 'Resultados de las pruebas de Playwright',
    heuristicRun: 'El README del proyecto registra que 8 de 12 pruebas pasaron en la última ejecución completa en Chrome. Las otras cuatro se toparon con la página de cola llena de Automation Exercise y pasaron en ejecuciones posteriores.',
    skillsLabel: 'LO QUE APORTO',
    skillsTitle: 'La práctica detrás del trabajo.',
    skillsIntro: 'Herramientas prácticas para probar flujos de usuario, APIs y comportamiento impulsado por IA.',
    skillQualityTitle: 'Ingeniería de calidad',
    skillQualityText: 'Estrategia de pruebas · Pruebas exploratorias · Análisis de riesgos · Liderazgo de QA',
    skillAutomationTitle: 'Automatización y APIs',
    skillAutomationText: 'Playwright · TypeScript · Page Object Model · Fixtures · Pruebas de API',
    skillAiTitle: 'Calidad de productos con IA',
    skillAiText: 'Evaluaciones de LLM · Revisión de alucinaciones · Pruebas de prompt injection · Confiabilidad de respuestas',
    contactLabel: 'CONVERSEMOS',
    // TEMP título provisional A — Roberto elige entre A/B/C
    contactTitle: '¿Contratas QA o calidad de IA? Hablemos.',
    contactTitleB: 'Trabajemos juntos.',
    contactTitleC: 'Abierto a nuevos roles. Hablemos.',
    contactDescription: '¿Tienes un reto de QA, una idea de automatización o una función de IA por evaluar? Me dará gusto conversar.',
    emailLabel: 'Correo',
    linkedinLabel: 'Conectemos profesionalmente',
    xLabel: 'Sígueme en X',
    githubLabel: 'Explora mis repositorios',
    footerText: 'Hecho en Monterrey, México.'
  }
};
const languageButton = document.getElementById('language-toggle');
const metaDescription = document.querySelector('meta[name="description"]');
const year = document.getElementById('year');

function setLanguage(language, persist) {
  const selected = translations[language] ? language : 'en';
  const messages = translations[selected];
  document.documentElement.lang = selected;
  document.title = messages.pageTitle;
  metaDescription.setAttribute('content', messages.pageDescription);
  document.querySelectorAll('[data-i18n]').forEach(function (element) {
    const key = element.getAttribute('data-i18n');
    if (Object.prototype.hasOwnProperty.call(messages, key)) {
      element.innerHTML = messages[key];
    }
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(function (element) {
    const key = element.getAttribute('data-i18n-aria-label');
    if (Object.prototype.hasOwnProperty.call(messages, key)) {
      element.setAttribute('aria-label', messages[key]);
    }
  });
  languageButton.textContent = selected.toUpperCase();
  languageButton.setAttribute(
    'aria-label',
    selected.toUpperCase() + ' — ' + messages.toggleLabel
  );
  languageButton.setAttribute('aria-pressed', String(selected === 'es'));
  if (persist) {
    try { window.localStorage.setItem('rm-portfolio-language', selected); } catch (error) { /* Preference storage is optional. */ }
  }
}

function resetCopyButtons() {
  document.querySelectorAll('.copy-email-btn').forEach(function (button) {
    button.classList.remove('is-copied');
    const label = button.querySelector('.copy-email-label');
    const done = button.querySelector('.copy-email-done');
    if (label) label.hidden = false;
    if (done) done.hidden = true;
  });
}

document.querySelectorAll('.copy-email-btn').forEach(function (button) {
  button.addEventListener('click', function () {
    const email = button.getAttribute('data-copy-email') || 'rob.moreno@hotmail.com';
    const label = button.querySelector('.copy-email-label');
    const done = button.querySelector('.copy-email-done');
    const showCopied = function () {
      button.classList.add('is-copied');
      if (label) label.hidden = true;
      if (done) done.hidden = false;
      window.setTimeout(function () {
        button.classList.remove('is-copied');
        if (label) label.hidden = false;
        if (done) done.hidden = true;
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(showCopied).catch(function () {
        showCopied();
      });
    } else {
      showCopied();
    }
  });
});

languageButton.addEventListener('click', function () {
  resetCopyButtons();
  setLanguage(document.documentElement.lang === 'en' ? 'es' : 'en', true);
});

let savedLanguage = 'en';
try { savedLanguage = window.localStorage.getItem('rm-portfolio-language') || 'en'; } catch (error) { /* English remains the default. */ }
setLanguage(savedLanguage, false);
year.textContent = String(new Date().getFullYear());
