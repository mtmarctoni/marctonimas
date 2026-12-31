import { MY_GITHUB, MY_LINKEDIN, MY_NAME_LOGO, MY_WEB } from "@/utils/constants";

// Get the language from the URL
export function getLangFromUrl(url) {
  const pathname = url.pathname;
  const langMatch = pathname.match(/^\/(es)\//);
  return langMatch ? langMatch[1] : "en";
}

// Dictionary of translations
export const translations = {
  en: {
    "site.cvLink": "/transcripts/CV_MarcToniMas.pdf",
    "site.title": MY_NAME_LOGO,
    "site.description":
      "Full-Stack Engineer at MVST, physicist by training. 13 years of code in science, solar energy and the web.",
    "site.keywords":
      "full-stack engineer, typescript, next.js, web performance, accessibility, blockchain, portfolio",

    "person.name": MY_NAME_LOGO,
    "person.url": MY_WEB,
    "person.jobTitle": "Full-Stack Engineer",
    "person.sameAs.linkedin": `https://www.linkedin.com/in/${MY_LINKEDIN}/`,
    "person.sameAs.github": `https://github.com/${MY_GITHUB}`,

    // Navigation
    "nav.name": MY_NAME_LOGO,
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.background": "Background",
    "nav.contact": "Contact",
    "nav.connect": "Find me on",
    "nav.mobile_menu_footer": `${MY_NAME_LOGO}. All rights reserved.`,

    // Theme
    "theme.light": "Light",
    "theme.dark": "Dark",
    "theme.system": "System",

    // Hero
    "hero.title": [
      { text: "Full-Stack Engineer. " },
      {
        text: "Physicist",
        className: "bg-gradient-to-r from-accent to-tertiary bg-clip-text text-transparent",
      },
      { text: " by training." },
    ],
    "hero.subtitle": [
      { text: "13 years of code in " },
      {
        text: "science, solar energy and the web",
        className:
          "font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-2xl md:text-3xl",
      },
    ],
    "hero.cta_primary": "View Projects",
    "hero.cta_secondary": "Contact Me",

    // Wallet
    "wallet.connect": "Connect Wallet",
    "wallet.connected": "Connected!",
    "wallet.disconnect": "Disconnect",
    "wallet.chainId": "Chain ID",
    "wallet.balance": "Balance",
    "wallet.network": "Network",
    "wallet.no_ethereum_provider":
      "No Ethereum provider detected. Please install a wallet extension like MetaMask.",

    // About
    "about.title": "About Me",
    "about.name": MY_NAME_LOGO,
    "about.CV": "Resume",
    "about.view_CV": "View",
    "about.download_CV": "Download",
    "about.attribute.developer": "Developer",
    "about.attribute.web3": "Web3",
    "about.attribute.blockchain": "Blockchain",
    "about.short_bio": [
      { text: "I " },
      { text: "measure", className: "text-primary font-semibold text-2xl" },
      { text: " before I claim. That is the " },
      { text: "physicist", className: "text-primary font-semibold text-2xl" },
      { text: " in me." },
    ],
    "about.what_i_do_title": "What I Do",
    "about.what_i_do_description": [
      { text: "I build websites and keep them " },
      { text: "fast, accessible and secure", className: "font-semibold text-secondary" },
      {
        text: ". On the slowest campaign page of a client’s website, the main content now shows in ",
      },
      { text: "1.25 s instead of about 3.2 s", className: "font-semibold text-secondary" },
      { text: ", in lab tests. When a fix does not help, I write that down too." },
    ],
    "about.looking_for_title": "What I Work On Now",
    "about.looking_for_description": [
      { text: "At MVST I run a " },
      { text: "multilingual Next.js website", className: "font-semibold text-secondary" },
      {
        text: " for an international intellectual-property services firm: its performance, its accessibility and the production side. Next to it I build my own ",
      },
      { text: "AI review agents", className: "font-semibold text-secondary" },
      { text: ", which check my code before a person reads it. " },
      { text: "Ethereum", className: "font-semibold text-secondary" },
      { text: " is my playground, with Solidity and Foundry." },
    ],
    "about.learn_more_background": [
      { text: "Learn more about my " },
      {
        text: "professional journey and background",
        href: "/background",
        className: "text-accent hover:underline",
      },
      { text: "." },
    ],

    // Skills
    "skills.title": "Technical Skills & Expertise",
    "skills.blockchain_title": "Blockchain",
    "skills.languages_title": "Languages",
    "skills.frontend_title": "Frontend",
    "skills.backend_title": "Backend",
    "skills.tools_title": "Tools & Infrastructure",
    "skills.all": "All",

    // Projects
    "projects.all_title": "All",
    "projects.full_stack_title": "Full Stack",
    "projects.blockchain_title": "Blockchain",
    "projects.automation_title": "Automation",
    "projects.button_code": "View Code",
    "projects.button_demo": "View Demo",
    "projects.button_show": "Show More",

    // Background
    "background.title": "Professional Background",
    "background.pageTitle": "My Professional Background & Journey",
    "background.pageDescription":
      "Explore the professional background, work experience and education of Marc Toni Mas, a full-stack engineer and physicist by training.",

    // Certifications

    // Contact
    "contact.title": "Get In Touch",
    "contact.get_in_touch": "Let's Talk",
    "contact.invite":
      "Whether you have questions, ideas, or just want to chat, I'd love to hear from you. Let's start a conversation and see where it leads!",
    "contact.quote":
      "To give real service you must add something which cannot be bought or measured with money, and that is sincerity and integrity.",
    "contact.description":
      "Interested in working together? Have a project in mind? Feel free to reach out!",
    "contact.cta": "Contact Me",

    // Footer
    "footer.copyright": "All rights reserved.",
    "footer.github": "GitHub profile",
    "footer.linkedin": "LinkedIn profile",
    "footer.email": "Email",
    "footer.privacy": "Privacy Policy",

    // languages
    "languages.title": "Languages",
    "languages.description": "Speak, Code and Design",
    "languages.spanish": "Spanish",
    "languages.spanish_level": "Native",
    "languages.catalan": "Catalan",
    "languages.catalan_level": "Native",
    "languages.english": "English",
    "languages.english_level": "Professional",
    "languages.german": "German",
    "languages.german_level": "Basic",
  },

  es: {
    "site.cvLink": "/transcripts/CV_MarcToniMas_ES.pdf",
    "site.title": MY_NAME_LOGO,
    "site.description":
      "Ingeniero Full-Stack en MVST, físico de formación. 13 años de código en ciencia, energía solar y web.",
    "site.keywords":
      "ingeniero full-stack, typescript, next.js, rendimiento web, accesibilidad, blockchain, portafolio",

    "person.name": MY_NAME_LOGO,
    "person.url": `${MY_WEB}/es`,
    "person.jobTitle": "Ingeniero Full-Stack",
    "person.sameAs.linkedin": `https://www.linkedin.com/in/${MY_LINKEDIN}/`,
    "person.sameAs.github": `https://github.com/${MY_GITHUB}`,

    // Navigation
    "nav.name": MY_NAME_LOGO,
    "nav.about": "Sobre Mí",
    "nav.skills": "Aptitudes",
    "nav.projects": "Proyectos",
    "nav.background": "Experiencia",
    "nav.contact": "Contacto",
    "nav.connect": "Contáctame en",
    "nav.mobile_menu_footer": `${MY_NAME_LOGO}. Todos los derechos reservados.`,

    // Theme
    "theme.light": "Claro",
    "theme.dark": "Oscuro",
    "theme.system": "Sistema",

    // Hero
    "hero.title": [
      { text: "Ingeniero Full-Stack. " },
      {
        text: "Físico",
        className: "bg-gradient-to-r from-accent to-tertiary bg-clip-text text-transparent",
      },
      { text: " de formación." },
    ],
    "hero.subtitle": [
      { text: "13 años de código en " },
      {
        text: "ciencia, energía solar y web",
        className:
          "font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-2xl md:text-3xl",
      },
    ],
    "hero.cta_primary": "Ver Proyectos",
    "hero.cta_secondary": "Contacto",

    // Wallet
    "wallet.connect": "Conectar Billetera",
    "wallet.connected": "¡Conectado!",
    "wallet.disconnect": "Desconectar",
    "wallet.chainId": "ID de cadena",
    "wallet.balance": "Saldo",
    "wallet.network": "Red",
    "wallet.no_ethereum_provider":
      "No se detectó un proveedor de Ethereum. Instala una extensión de billetera como MetaMask.",

    // About
    "about.title": "Sobre Mí",
    "about.name": MY_NAME_LOGO,
    "about.CV": "Currículo",
    "about.view_CV": "Ver",
    "about.download_CV": "Descargar",
    "about.attribute.developer": "Desarrollador",
    "about.attribute.web3": "Web3",
    "about.attribute.blockchain": "Blockchain",
    "about.short_bio": [
      { text: "Antes de afirmar algo, lo " },
      { text: "mido", className: "text-primary font-semibold text-2xl" },
      { text: ". Es el " },
      { text: "físico", className: "text-primary font-semibold text-2xl" },
      { text: " que llevo dentro." },
    ],
    "about.what_i_do_title": "Lo que hago",
    "about.what_i_do_description": [
      { text: "Creo webs y las mantengo " },
      { text: "rápidas, accesibles y seguras", className: "font-semibold text-secondary" },
      {
        text: ". En la página de campaña más lenta de la web de un cliente, el contenido principal aparece ahora en ",
      },
      { text: "1,25 s en lugar de unos 3,2 s", className: "font-semibold text-secondary" },
      {
        text: ", en pruebas de laboratorio. Y cuando un cambio no sirve, también lo dejo por escrito.",
      },
    ],
    "about.looking_for_title": "En qué trabajo ahora",
    "about.looking_for_description": [
      { text: "En MVST llevo una " },
      { text: "web multilingüe en Next.js", className: "font-semibold text-secondary" },
      {
        text: " para una empresa internacional de servicios de propiedad intelectual: su rendimiento, su accesibilidad y la parte de producción. Además, he creado mis propios ",
      },
      { text: "agentes de revisión con IA", className: "font-semibold text-secondary" },
      { text: ", que revisan mi código antes de que lo lea una persona. " },
      { text: "Ethereum", className: "font-semibold text-secondary" },
      { text: " es mi campo de pruebas, con Solidity y Foundry." },
    ],
    "about.learn_more_background": [
      { text: "Conoce más sobre mi " },
      {
        text: "trayectoria y experiencia profesional",
        href: "/es/background",
        className: "text-accent hover:underline",
      },
      { text: "." },
    ],

    // Skills
    "skills.title": "Habilidades Técnicas y Conocimientos",
    "skills.blockchain_title": "Blockchain",
    "skills.languages_title": "Lenguajes",
    "skills.frontend_title": "Frontend",
    "skills.backend_title": "Backend",
    "skills.tools_title": "Herramientas & Infraestructura",
    "skills.all": "Todas",

    // Projects
    "projects.all_title": "Todos",
    "projects.full_stack_title": "Full Stack",
    "projects.blockchain_title": "Blockchain",
    "projects.automation_title": "Automatización",
    "projects.button_code": "Ver Código",
    "projects.button_demo": "Ver Demo",
    "projects.button_show": "Mostrar Más",

    // Background
    "background.title": "Experiencia Profesional",
    "background.pageTitle": "Mi Trayectoria y Experiencia Profesional",
    "background.pageDescription":
      "Explora la trayectoria profesional, la experiencia laboral y la formación de Marc Toni Mas, ingeniero full-stack y físico de formación.",

    // Certificados

    // Contact
    "contact.title": "Contacto",
    "contact.get_in_touch": "Hablemos",
    "contact.invite":
      "Si tienes preguntas, ideas o simplemente quieres charlar, me encantaría saber de ti. ¡Empecemos y a ver hasta dónde llegamos!",
    "contact.quote":
      "Para ofrecer un servicio genuino, hay que agregar algo que no se compra ni se mide con dinero, y eso es sinceridad e integridad.",
    "contact.description":
      "¿Interesado en trabajar juntos? ¿Tienes un proyecto en mente? ¡No dudes en contactarme!",
    "contact.cta": "Contáctame",

    // Footer
    "footer.copyright": "Todos los derechos reservados.",
    "footer.github": "Perfil de GitHub",
    "footer.linkedin": "Perfil de LinkedIn",
    "footer.email": "Correo electrónico",
    "footer.privacy": "Política de privacidad",

    // languages
    "languages.title": "Idiomas",
    "languages.description": "que Hablo, Programo y Diseño",
    "languages.spanish": "Castellano",
    "languages.spanish_level": "Nativo",
    "languages.catalan": "Catalán",
    "languages.catalan_level": "Nativo",
    "languages.english": "Inglés",
    "languages.english_level": "Profesional",
    "languages.german": "Alemán",
    "languages.german_level": "Básico",
  },
};

// Return the translation function
export function useTranslations(lang) {
  return function t(key) {
    return translations[lang][key] || key;
  };
}
