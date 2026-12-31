import {
  AstroIcon,
  ChromadbIcon,
  CssIcon,
  DockerIcon,
  EthereumIcon,
  EthersjsIcon,
  ExpressIcon,
  FoundryIcon,
  GitIcon,
  HardhatIcon,
  HtmlIcon,
  JavaScriptIcon,
  LangchainIcon,
  MetamaskIcon,
  MongodbIcon,
  NextjsIcon,
  NodeIcon,
  PostgresqlIcon,
  PrismaIcon,
  PythonIcon,
  ReactIcon,
  SolidityIcon,
  // SqlIcon,
  TailwindIcon,
  TypescriptIcon,
  VbaIcon,
  VsCodeIcon,
  VueIcon,
  WindsurfIcon,
} from "@/utils/skillIcons";

// Reorganize skills into a flat array with category information
export const skillsInfo = [
  // Languages
  {
    name: "JavaScript",
    icon: JavaScriptIcon,
    category: "languages",
  },
  {
    name: "TypeScript",
    icon: TypescriptIcon,
    category: "languages",
  },
  { name: "Solidity", icon: SolidityIcon, category: "languages" },
  { name: "Python", icon: PythonIcon, category: "languages" },

  // Blockchain
  { name: "Ethereum", icon: EthereumIcon, category: "blockchain" },
  { name: "Foundry", icon: FoundryIcon, category: "blockchain" },
  { name: "Metamask", icon: MetamaskIcon, category: "blockchain" },
  { name: "Hardhat", icon: HardhatIcon, category: "blockchain" },
  { name: "ethers.js", icon: EthersjsIcon, category: "blockchain" },

  // Frontend
  { name: "React", icon: ReactIcon, category: "frontend" },
  { name: "Vue.js", icon: VueIcon, category: "frontend" },
  { name: "HTML", icon: HtmlIcon, category: "frontend" },
  { name: "CSS", icon: CssIcon, category: "frontend" },
  { name: "TailwindCSS", icon: TailwindIcon, category: "frontend" },
  { name: "Next.js", icon: NextjsIcon, category: "frontend" },
  { name: "Astro", icon: AstroIcon, category: "frontend" },

  // Backend
  { name: "Express", icon: ExpressIcon, category: "backend" },
  { name: "MongoDB", icon: MongodbIcon, category: "backend" },
  // { name: "SQL", icon: SqlIcon, category: "backend" },
  { name: "Node.js", icon: NodeIcon, category: "backend" },
  { name: "Docker", icon: DockerIcon, category: "backend" },
  { name: "Prisma", icon: PrismaIcon, category: "backend" },
  { name: "PostgreSQL", icon: PostgresqlIcon, category: "backend" },
  { name: "ChromaDB", icon: ChromadbIcon, category: "backend" },
  { name: "Langchain", icon: LangchainIcon, category: "backend" },

  // Tools
  { name: "Git", icon: GitIcon, category: "tools" },
  { name: "VS Code", icon: VsCodeIcon, category: "tools" },
  { name: "Windsurf", icon: WindsurfIcon, category: "tools" },
  { name: "VBA", icon: VbaIcon, category: "tools" },
  // { name: "Pinecone", icon: PineconeIcon, category: "tools" },
];
