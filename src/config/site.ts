const url = process.env.NEXT_PUBLIC_SITE_URL || "https://hantalyze.com";

export const siteConfig = {
  name: "Hantalyze",
  legalName: "Hantalyze Software Solutions",
  tagline: "Build. Automate. Analyze. Grow.",
  description:
    "Hantalyze is a Pakistan-based software and digital solutions studio building web platforms, mobile apps, custom business software, AI automation, and digital growth systems for clients in Pakistan and worldwide.",
  url,
  email: "hantalyze@gmail.com",
  phone: "+92 322 6018180",
  whatsapp: "923226018180",
  whatsappMessage: "Hi Hantalyze, I'd like to discuss a project.",
  get whatsappUrl() {
    return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  location: "Gujranwala, Pakistan · Working remotely worldwide",
  social: {
    facebook: "https://www.facebook.com/Hantalyze/",
    instagram: "https://www.instagram.com/hantalyze",
    linkedin: "https://www.linkedin.com/company/hantalyze",
    x: "https://x.com/hantalyze",
    github: "https://github.com/hantalyze-admin",
  },
};
