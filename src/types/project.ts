export interface ProjectFeature {
  title: string;
  description: string;
}

export interface EngineeringDetail {
  title: string;
  description: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface GalleryItem {
  caption: string;
  type: "browser" | "mobile" | "diagram";
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle?: string;
  category: "Web App" | "Mobile App" | "Custom Software" | "AI & Automation" | "Digital Growth";
  serviceSlug?: string;
  summary: string;
  description?: string;
  problem: string;
  requirements: string[];
  approach: string;
  solution: string;
  features?: ProjectFeature[];
  engineeringDetails?: EngineeringDetail[];
  challenges?: ProjectChallenge[];
  results?: string[];
  technologies: string[];
  featured: boolean;
  isDevelopmentPlaceholder?: boolean;
  coverImage?: string;
  gallery?: GalleryItem[];
  clientName?: string;
  year?: string;
  liveUrl?: string;
  repositoryUrl?: string;
}
