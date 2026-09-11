export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processData: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We analyze your core business objectives, operational challenges, technical constraints, and user requirements.",
  },
  {
    step: "02",
    title: "Scope",
    description:
      "We define clear technical specifications, system architecture, deliverables, milestone timelines, and project scope.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We design intuitive wireframes, responsive UI component systems, and data flows focused on usability and efficiency.",
  },
  {
    step: "04",
    title: "Build",
    description:
      "We engineer clean, modular, and maintainable code following strict TypeScript standards and modern agile practices.",
  },
  {
    step: "05",
    title: "Validate",
    description:
      "We conduct thorough quality assurance, security testing, cross-browser verification, and performance tuning.",
  },
  {
    step: "06",
    title: "Launch & Improve",
    description:
      "We deploy to production infrastructure, train your team, and provide ongoing technical maintenance and iterations.",
  },
];
