import { permanentRedirect } from "next/navigation";

const legacyMap: Record<string, string> = {
  "custom-erp": "dukanlo",
  "custom-erp-automation": "dukanlo",
  "cross-platform-field-app": "smartmart",
  "ai-support-automation": "spendexa",
};

export default async function LegacyCaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const anchor = legacyMap[slug] || slug;
  permanentRedirect(`/work#${encodeURIComponent(anchor)}`);
}
