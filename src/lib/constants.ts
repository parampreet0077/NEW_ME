export const SITE_METADATA = {
  name: "Param's World",
  titleTemplate: "%s | Param's World",
  defaultTitle: "Param's World — Full Stack, AI Engineering & Cybersecurity",
  description:
    "Official portfolio of Param. Senior-level systems engineering across Full Stack Web Development, Generative AI & Automation Pipelines, and Robust Cybersecurity.",
  siteUrl: "https://params-world.placeholder.dev",
  author: "Param",
  domains: [
    {
      id: "fullstack",
      title: "Full Stack Development",
      description: "High-concurrency React & Next.js architectures, distributed microservices, and edge computing.",
    },
    {
      id: "ai-automation",
      title: "AI Engineering & Automation",
      description: "Autonomous LLM agents, RAG architectures, workflow automation, and multi-model orchestration.",
    },
    {
      id: "cybersecurity",
      title: "Cybersecurity",
      description: "Zero-trust architecture, threat modeling, API vulnerability assessment, and defensive systems.",
    },
  ] as const,
  themeColor: "#0066ff",
  accentCyan: "#00d4ff",
};
