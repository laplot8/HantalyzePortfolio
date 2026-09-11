export interface TechnologyCategory {
  title: string;
  items: string[];
}

export const technologiesData: TechnologyCategory[] = [
  {
    title: "Frontend Development",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Mobile App Engineering",
    items: ["React Native", "TypeScript"],
  },
  {
    title: "Backend & Cloud",
    items: ["Node.js", "Express", "REST APIs", "Authentication"],
  },
  {
    title: "Data & Databases",
    items: ["MongoDB", "SQL", "Third-Party Integrations"],
  },
  {
    title: "AI & Automation",
    items: ["LLM Integrations", "Chatbots", "Workflow Automation"],
  },
];
