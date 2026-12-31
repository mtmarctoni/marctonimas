import bulletinReaderImage from "@/assets/projects/bulletin-reader.webp";
import finanzappImage from "@/assets/projects/finanzapp.png";
import futmondoBotImage from "@/assets/projects/futmondobot.webp";
import masRexachImage from "@/assets/projects/masrexach.webp";
import pereBarceloImage from "@/assets/projects/perebarcelo.webp";

export const projectSection = {
  en: {
    title: "My Projects",
    buttonCode: "View Code",
    buttonDemo: "Visit Site",
    imageAlt: "Screenshot of",
  },
  es: {
    title: "Mis Proyectos",
    buttonCode: "Ver Código",
    buttonDemo: "Visitar la web",
    imageAlt: "Captura de",
  },
};

// One list for both languages, so the order and the pictures are always the same.
export const projectList = [
  {
    en: {
      title: "Personal Finance Tracker",
      description:
        'The app I use for my own money. I type an expense, photograph the receipt, or tell an AI agent "15 euros on gas". It fills in the rest and shows me where the money goes.',
    },
    es: {
      title: "Gestor de Finanzas Personales",
      description:
        "La app con la que llevo mis cuentas. Escribo un gasto, hago una foto al ticket o le digo a un agente de IA «15 euros de gasolina». La app completa el resto y me enseña en qué se va el dinero.",
    },
    image: finanzappImage,
    tags: ["Next.js", "TypeScript", "PostgreSQL", "AI SDK", "Playwright"],
    codeUrl: "https://github.com/mtmarctoni/finanzapp",
  },
  {
    en: {
      title: "Majorcan Painter's Website",
      description:
        "The official website of Antoni Mas Rexach, in Spanish, Catalan and English. Visitors look at his paintings, read about his life, and ask about a work they like. I rebuilt it in 2026, and I still run it.",
      demoUrl: "https://masrexach.com/en/",
    },
    es: {
      title: "Web de un Pintor Mallorquín",
      description:
        "La web oficial de Antoni Mas Rexach, en castellano, catalán e inglés. Los visitantes ven sus cuadros, conocen su vida y preguntan por la obra que les gusta. La rehíce en 2026 y la sigo manteniendo.",
      demoUrl: "https://masrexach.com/",
    },
    image: masRexachImage,
    tags: ["Astro", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Vitest"],
    codeUrl: "https://github.com/mtmarctoni/masrexach",
  },
  {
    en: {
      title: "Sports Psychologist's Website",
      description:
        "The website of a sports psychologist, in Spanish and Catalan. Athletes see how the sessions work and ask for a free first one. I built it in 2025, and I still run it.",
    },
    es: {
      title: "Web de un Psicólogo Deportivo",
      description:
        "La web de un psicólogo deportivo, en castellano y catalán. Los deportistas ven cómo son las sesiones y piden una primera gratis. La hice en 2025 y la sigo manteniendo.",
    },
    image: pereBarceloImage,
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "next-intl", "Playwright"],
    demoUrl: "https://perebarcelopsicologo.com",
    codeUrl: "https://github.com/mtmarctoni/perebarcelopsicologo",
  },
  {
    en: {
      title: "Fantasy Football Assistant",
      description:
        "My assistant for a fantasy football league. It estimates the points of every player from past matches, injuries and betting odds, and sets my team before each deadline. Before it spends any of my budget, it asks me on Telegram.",
    },
    es: {
      title: "Asistente para mi Liga Fantasy",
      description:
        "Mi asistente para una liga fantasy de fútbol. Estima los puntos de cada jugador con sus partidos, las lesiones y las cuotas de apuestas, y pone mi equipo antes de cada jornada. Antes de gastar presupuesto, me pregunta por Telegram.",
    },
    image: futmondoBotImage,
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Telegram", "Vitest"],
    codeUrl: "https://github.com/mtmarctoni/futmondobot",
  },
  {
    en: {
      title: "Official Bulletin Reader",
      description:
        "Each issue of the official bulletin of the Balearic Islands has dozens of documents. This tool checks them all and emails only the ones that matter, such as new subsidies for solar energy. It also says when a customer is named in one.",
    },
    es: {
      title: "Lector del Boletín Oficial",
      description:
        "Cada número del boletín oficial de las Islas Baleares trae decenas de documentos. Esta herramienta los revisa todos y envía por correo solo los que importan, como las nuevas ayudas a la energía solar. También avisa si en alguno aparece un cliente.",
    },
    image: bulletinReaderImage,
    tags: ["Node.js", "TypeScript", "Cheerio", "Nodemailer", "Vitest"],
    codeUrl: "https://github.com/mtmarctoni/webscrapingboib",
  },
];
