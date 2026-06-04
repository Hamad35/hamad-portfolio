import {
  BarChart3,
  Blocks,
  BriefcaseBusiness,
  Cloud,
  Code2,
  GraduationCap,
  LineChart,
  Mail,
  Megaphone,
  Rocket,
  Search,
  Smartphone,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type ProjectCategory =
  | "All"
  | "React"
  | "Flutter"
  | "WordPress"
  | "Marketing";

export type Project = {
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  stack: string[];
  metric: string;
  github: string;
  demo: string;
};

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Course = {
  title: string;
  description: string;
  duration: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Learn", href: "#learn" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "45+", label: "Projects shipped" },
  { value: "8+", label: "Core services" },
  { value: "99%", label: "Client satisfaction" },
];

export const timeline = [
  {
    period: "2021 - 2022",
    title: "Frontend Foundation",
    detail:
      "Built high-converting interfaces with React, WordPress, SEO, and paid traffic analytics.",
  },
  {
    period: "2023 - 2024",
    title: "Full Stack Delivery",
    detail:
      "Delivered dashboards, MERN products, landing funnels, and mobile-first Flutter prototypes.",
  },
  {
    period: "2025 - Present",
    title: "Cloud Growth Systems",
    detail:
      "Designing premium web experiences connected to AWS, automation, and performance marketing.",
  },
];

export const experiences = [
  {
    title: "Product Engineering",
    description:
      "React, TypeScript, APIs, clean UI systems, and production build workflows.",
    icon: Rocket,
  },
  {
    title: "Growth Marketing",
    description:
      "SEO, email journeys, Meta Ads, Google Ads, and campaign landing pages.",
    icon: Target,
  },
  {
    title: "Cloud Enablement",
    description:
      "AWS hosting, deployment pipelines, scalable storage, and business-ready infrastructure.",
    icon: Cloud,
  },
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "React",
  "Flutter",
  "WordPress",
  "Marketing",
];

export const projects: Project[] = [
  {
    title: "SaaS Analytics Command Center",
    category: "React",
    description:
      "A premium dashboard for founders to monitor revenue, acquisition, churn, and campaign ROI.",
    stack: ["React", "TypeScript", "Tailwind", "Charts"],
    metric: "+38% faster reporting",
    github: "https://github.com/",
    demo: "https://example.com",
  },
  {
    title: "Flutter Commerce App",
    category: "Flutter",
    description:
      "A smooth mobile storefront with smart collections, checkout flows, and push-ready screens.",
    stack: ["Flutter", "Firebase", "Stripe", "UX"],
    metric: "4.9 app rating target",
    github: "https://github.com/",
    demo: "https://example.com",
  },
  {
    title: "WordPress Growth Website",
    category: "WordPress",
    description:
      "A conversion-focused business site with custom sections, SEO structure, and analytics events.",
    stack: ["WordPress", "SEO", "Elementor", "GA4"],
    metric: "+61% organic lift",
    github: "https://github.com/",
    demo: "https://example.com",
  },
  {
    title: "Paid Ads Funnel Suite",
    category: "Marketing",
    description:
      "Landing pages, tracking, email capture, and creative testing built around measurable acquisition.",
    stack: ["Meta Ads", "Google Ads", "Email", "CRO"],
    metric: "-24% CPA reduction",
    github: "https://github.com/",
    demo: "https://example.com",
  },
];

export const services: Service[] = [
  {
    title: "React Development",
    description:
      "Fast, animated, accessible web apps with reusable components and polished interaction design.",
    icon: Code2,
  },
  {
    title: "Flutter Development",
    description:
      "Responsive mobile app interfaces and MVPs built for Android and iOS delivery.",
    icon: Smartphone,
  },
  {
    title: "WordPress Development",
    description:
      "Premium business websites, custom sections, CMS setup, and conversion-focused landing pages.",
    icon: Blocks,
  },
  {
    title: "AWS Solutions",
    description:
      "Cloud hosting, storage, deployment workflows, and scalable infrastructure foundations.",
    icon: Cloud,
  },
  {
    title: "SEO",
    description:
      "Technical audits, content structure, speed improvements, and search-ready page architecture.",
    icon: Search,
  },
  {
    title: "Email Marketing",
    description:
      "Lead magnets, nurture sequences, automations, and campaign templates that feel on-brand.",
    icon: Mail,
  },
  {
    title: "Meta Ads",
    description:
      "Campaign setup, creative testing, audience strategy, tracking, and funnel optimization.",
    icon: Megaphone,
  },
  {
    title: "Google Ads",
    description:
      "Search and display campaigns with keyword planning, conversion tracking, and performance review.",
    icon: BarChart3,
  },
];

export const courses: Course[] = [
  {
    title: "Meta Ads",
    description:
      "Launch and optimize Facebook and Instagram campaigns with clear conversion tracking.",
    duration: "4 weeks",
  },
  {
    title: "Google Ads",
    description:
      "Build high-intent search campaigns, refine keywords, and report meaningful ROAS.",
    duration: "4 weeks",
  },
  {
    title: "SEO",
    description:
      "Learn technical SEO, content planning, on-page optimization, and analytics basics.",
    duration: "5 weeks",
  },
  {
    title: "Email Marketing",
    description:
      "Create welcome flows, newsletters, segmentation logic, and campaign calendars.",
    duration: "3 weeks",
  },
  {
    title: "WordPress",
    description:
      "Design, customize, optimize, and publish professional WordPress websites.",
    duration: "6 weeks",
  },
  {
    title: "React JS",
    description:
      "Master components, hooks, routing, state patterns, and polished frontend workflows.",
    duration: "8 weeks",
  },
  {
    title: "MERN Stack",
    description:
      "Build full stack applications with MongoDB, Express, React, and Node.js.",
    duration: "12 weeks",
  },
  {
    title: "Full Stack Development",
    description:
      "Go from product idea to deployed application with frontend, backend, database, and auth.",
    duration: "16 weeks",
  },
  {
    title: "AWS",
    description:
      "Understand hosting, storage, serverless foundations, deployments, and cloud cost awareness.",
    duration: "6 weeks",
  },
];

export const contactLinks = [
  {
    label: "WhatsApp",
    href: "https://wa.me/923033336042",
    icon: Sparkles,
  },
  {
    label: "Email",
    href: "mailto:hammadzaheer35@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hamadzaheer6/",
    icon: BriefcaseBusiness,
  },
];

export const learningHighlights = [
  { label: "Live projects", icon: Code2 },
  { label: "Mentor feedback", icon: GraduationCap },
  { label: "Career roadmap", icon: LineChart },
];
