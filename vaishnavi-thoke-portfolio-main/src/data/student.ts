/**
 * Single source of truth for all student-specific portfolio data.
 *
 * To create a portfolio for a new student, edit ONLY this file.
 * Any optional string left as "" or array left as [] is hidden automatically.
 */

export type AccentColor = "violet" | "cyan" | "blue" | "teal";

export type SocialLink = {
  label: string;
  href: string;
  /** Icon name: "Linkedin" | "Instagram" | "Github" | "Globe" | "Mail" */
  icon: string;
};

export type SkillItem = {
  label: string;
  /** Optional icon name from the iconMap in src/routes/index.tsx */
  icon?: string;
};

export type SkillGroup = {
  title: string;
  accent?: AccentColor;
  icon?: string;
  items: SkillItem[];
};

export type ProjectItem = {
  title: string;
  description: string;
  code?: string;
  link?: string;
  icon?: string;
};

export type CertificationItem = {
  title: string;
  issuer?: string;
  year?: string;
  link?: string;
  icon?: string;
};

export type LaunchpadItem = {
  title: string;
  category: string;
  icon?: string;
  accent?: AccentColor;
};

export interface StudentProfile {
  fullName: string;
  displayName: string;
  brandName: string;
  initials: string;
  email: string;
  phone: string;
  /** Optional digits-only WhatsApp number; defaults to digits extracted from `phone`. */
  whatsappNumber?: string;
  college: string;
  collegeShort?: string;
  degree: string;
  degreeShort: string;
  /** Leave "" if branch should not be displayed. */
  branch: string;
  academicYear: string;
  division: string;
  educationWatermark?: string;

  socials: SocialLink[];

  hero: {
    eyebrow: string;
    greeting: string;
    /** Split full name styling: first part plain, highlight part gradient. */
    nameFirst: string;
    nameHighlight: string;
    roles: string[];
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    codeTag: string;
    chipLabel: string;
    topCard: { title: string; subtitle: string; icon?: string };
    bottomCard: { title: string; subtitle: string; icon?: string };
    metaText?: string;
  };

  about: {
    eyebrow: string;
    headingLine1: string;
    headingHighlight: string;
    description: string;
    educationKicker: string;
    focusKicker: string;
    focusTitle: string;
    focusMain: string;
    focusCopy: string;
    quote: string;
  };

  skillsSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    footnote: string;
  };

  /** Grouped skills & interests rendered as glassmorphism cards. */
  skills: SkillGroup[];
  /** Optional standalone interests list (hidden when empty). */
  interests: string[];
  /** Optional standalone hobbies list (hidden when empty). */
  hobbies: string[];

  projectsSection?: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };
  /** Optional projects list (hidden when empty). */
  projects: ProjectItem[];

  certificationsSection?: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };
  /** Optional certifications list (hidden when empty). */
  certifications: CertificationItem[];

  launchpadsSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    footnote: string;
  };
  /** Learning programs / launchpads (hidden when empty). */
  launchpads: LaunchpadItem[];

  educationSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };

  contactSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    emailButtonLabel: string;
    whatsappButtonLabel: string;
    formStep: string;
    formTitle: string;
    formSubtitle: string;
    privacyNote: string;
  };

  closing: {
    highlight: string;
    rest: string;
  };

  footer: {
    tagline: string;
  };

  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
}

export const student: StudentProfile = {
  fullName: "Diveshri Jivtode",
  displayName: "Diveshri Jivtode",
  brandName: "Diveshri",
  initials: "DJ",
  email: "diveshrijivtode02@gmail.com",
  phone: "+91 8080486620",
  whatsappNumber: "918080486620",
  college: "JD College of Engineering and Management",
  collegeShort: "",
  degree: "Bachelor of Technology",
  degreeShort: "B.Tech",
  branch: "",
  academicYear: "First Year",
  division: "C",
  educationWatermark: "01",

  socials: [],

  hero: {
    eyebrow: "Welcome to my portfolio",
    greeting: "Hi, I'm",
    nameFirst: "Diveshri",
    nameHighlight: "Jivtode",
    roles: [
      "Web Development Enthusiast",
      "Artificial Intelligence Enthusiast",
      "Data Analytics Explorer",
      "Technology Learner",
    ],
    description:
      "I'm Diveshri Jivtode, a first-year B.Tech student at JD College of Engineering and Management. I'm interested in Web Development, Artificial Intelligence, and Data Analytics with Python. I enjoy exploring new technologies, gaining practical knowledge, and continuously developing my technical skills.",
    primaryCtaLabel: "Explore My Interests",
    secondaryCtaLabel: "Let's Connect",
    codeTag: "< learning />",
    chipLabel: "B.TECH STUDENT",
    topCard: {
      title: "Curious learner",
      subtitle: "Exploring new technologies daily",
      icon: "Sparkles",
    },
    bottomCard: {
      title: "Focused on",
      subtitle: "Web Dev · AI · Data Analytics",
      icon: "Compass",
    },
  },

  about: {
    eyebrow: "A little about me",
    headingLine1: "Curiosity Meets",
    headingHighlight: "Modern Technology",
    description:
      "I'm currently pursuing my first year of B.Tech at JD College of Engineering and Management. I'm deeply curious about technology, web development, artificial intelligence, and data analytics with Python. With a strong willingness to learn, I'm focused on building practical technical skills and growing step by step.",
    educationKicker: "Where I am now",
    focusKicker: "What drives me",
    focusTitle: "Web, AI & Data Analytics",
    focusMain: "Technology Learner",
    focusCopy:
      "Exploring web development, artificial intelligence, and data analytics with Python to gain practical knowledge and continuously develop my skills.",
    quote:
      "Every strong technical foundation begins with curiosity, consistent effort, and a willingness to learn.",
  },

  skillsSection: {
    eyebrow: "What I'm exploring",
    headingStart: "Areas of",
    headingHighlight: "Interest & Learning.",
    description:
      "Core domains I'm actively exploring and learning about as a first-year B.Tech student — areas of growing interest rather than claimed professional expertise.",
    footnote:
      "Areas of interest and ongoing learning — continuously building practical knowledge over time.",
  },

  skills: [
    {
      title: "Web Development",
      accent: "violet",
      icon: "Code2",
      items: [{ label: "Web Development", icon: "Globe" }],
    },
    {
      title: "Artificial Intelligence",
      accent: "blue",
      icon: "Brain",
      items: [{ label: "Artificial Intelligence", icon: "Sparkles" }],
    },
    {
      title: "Data Analytics",
      accent: "cyan",
      icon: "BarChart3",
      items: [{ label: "Data Analytics with Python", icon: "Database" }],
    },
  ],

  interests: [],
  hobbies: [],

  projectsSection: {
    eyebrow: "Selected work",
    headingStart: "Featured",
    headingHighlight: "Projects.",
    description: "Practical work, experiments, and projects built while learning.",
  },
  projects: [],

  certificationsSection: {
    eyebrow: "Credentials",
    headingStart: "Certifications &",
    headingHighlight: "Courses.",
    description: "Verified courses and certifications earned along the way.",
  },
  certifications: [],

  launchpadsSection: {
    eyebrow: "Continuous learning",
    headingStart: "My Learning",
    headingHighlight: "Journey.",
    description:
      "Guided program supporting my curiosity and practical growth in technology.",
    footnote:
      "Currently focused on building a solid foundation through structured learning and hands-on exploration.",
  },
  launchpads: [
    {
      title: "Webtor Launchpad",
      category: "Learning Program",
      icon: "Rocket",
      accent: "cyan",
    },
  ],

  educationSection: {
    eyebrow: "The foundation",
    headingStart: "Growing with",
    headingHighlight: "every semester.",
    description:
      "Bachelor of Technology (B.Tech) at JD College of Engineering and Management. First Year, Division C, building strong fundamentals while exploring web development, artificial intelligence, and data analytics with Python.",
  },

  contactSection: {
    eyebrow: "A message starts it",
    headingStart: "Let's Connect & Grow",
    headingHighlight: "Together.",
    description:
      "I'm open to internship opportunities, collaborations, and professional connections. Whether you'd like to talk about technology, share learning opportunities, or connect, I'd love to hear from you.",
    emailButtonLabel: "Email Me",
    whatsappButtonLabel: "WhatsApp",
    formStep: "01 / SAY HELLO",
    formTitle: "Send a message",
    formSubtitle: "Your note goes straight to my portfolio inbox.",
    privacyNote: "Your contact details are only used to respond to your message.",
  },

  closing: {
    highlight: "Curiosity.",
    rest: "Learning. Growth.",
  },

  footer: {
    tagline: "Built with curiosity and continuous learning.",
  },

  seo: {
    title: "Diveshri Jivtode | Portfolio",
    description:
      "Meet Diveshri Jivtode, a First Year B.Tech student at JD College of Engineering and Management interested in Web Development, Artificial Intelligence, and Data Analytics with Python.",
    ogTitle: "Diveshri Jivtode | Portfolio",
    ogDescription:
      "First Year B.Tech student at JD College of Engineering and Management exploring Web Development, Artificial Intelligence, and Data Analytics with Python.",
  },
};

export function getEmailHref(profile: StudentProfile = student): string {
  return `mailto:${profile.email}`;
}

export function getPhoneHref(profile: StudentProfile = student): string {
  return `tel:${profile.phone.replace(/\s+/g, "")}`;
}

export function getWhatsAppHref(profile: StudentProfile = student): string {
  const digits = (profile.whatsappNumber || profile.phone).replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}
