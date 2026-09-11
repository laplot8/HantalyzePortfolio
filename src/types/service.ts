export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  iconName: "Globe" | "Smartphone" | "Cpu" | "Bot" | "TrendingUp";
  capabilities: ServiceCapability[];
  technologies: string[];
  featured?: boolean;
}
