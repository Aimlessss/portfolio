export type Project = {
  title: string;
  description: string;
  tech?: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    title: "MOHESR University Onboarding Agent",
    description: "Built a RAG assistant that helps 100+ users look up required API fields and build requests using UAE higher education specifications, with citations to the source documents.",
    liveUrl: "https://ministries-of-edu-mohesr-ai-agent.vercel.app/",
  },
    {
    title: "Nebras Open Finance Agent",
    description:
        "Started as a side project and evolved into a production-grade AI agent built on a large-scale knowledge base containing thousands of documents. Implemented retrieval-augmented generation (RAG), reranking pipelines, and semantic caching for improved response quality and latency. Currently used by 30–40 active users and growing.",
    liveUrl : 'https://open-finance-ai-agent.vercel.app/'
    },
  {
    title: "HFT Trades decision based agent",
    description:
      "Tried implementing a decision-making agent which takes trade - failed miserably.",
    githubUrl: 'https://github.com/Aimlessss/High-Frequency-Trading-Service'
  }
];