import type { ImageMetadata } from "astro";
import sagebrook from "../assets/projects/sagebrook.webp";
import gopink from "../assets/projects/gopink.webp";
import cashValues from "../assets/projects/cash-values.webp";
import elegantEats from "../assets/projects/elegant-eats.webp";
import photoBooth from "../assets/projects/photo-booth.webp";
import bapsNThat from "../assets/projects/baps-n-that.webp";
import metacare from "../assets/projects/metacare.webp";

// All copy for the site lives in this file.
// In paragraphs, text wrapped in ** is shown highlighted.

export const profile = {
  name: "Omayer Hamdi",
  role: "WordPress & Front-End Developer",
  tagline: "I build fast, accessible WordPress websites that clients can run themselves.",
  description:
    "Omayer Hamdi is a WordPress and front-end developer in Bangladesh, building fast, accessible WordPress and Elementor websites for agencies in the US and Australia and for growing businesses.",
};

export type Social = { label: string; href: string; icon: string };

// The email address is stored encoded (each character XOR 0x2a, as hex), so it never
// appears as plain text in this repository or in the built HTML. The page decodes it
// only when a visitor hovers, focuses or clicks the link. See EmailLink.astro.
export const emailCode = "45474b534f58424b474e436a4d474b434604494547";

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/omayerhamdi", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/omayerhamdi", icon: "linkedin" },
  { label: "X", href: "https://x.com/OmayerHamdi", icon: "x" },
  { label: "Instagram", href: "https://www.instagram.com/omayerhamdi", icon: "instagram" },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

export const about: string[] = [
  "I'm a developer who loves turning designs and ideas into websites that are fast, accessible and easy to run. My favourite work sits where **design and engineering** meet: pages that look right on every screen and are built properly underneath.",
  "Since 2024 I've been a **white-label developer** for a web design agency in the United States, building **29 projects** under its name. I'm also a design and development partner for **a communications agency in Australia**, and I work directly with growing businesses that want a site they can update without calling anyone.",
  "My journey began in **2020** with small scripts and CMS sites I built for fun. I learned HTML, CSS, JavaScript and React through **Programming Hero** and **Learn with Sumit**, then moved into **WordPress and Elementor**, where most business websites live.",
  "Every project starts with a clear plan and ends with a proper handover: tested on desktop, tablet and mobile, checked for **accessibility, speed and SEO**, and documented so the next person can pick it up with ease.",
];

export type Job = {
  period: string;
  title: string;
  org: string;
  text: string;
  tags: string[];
};

export const experience: Job[] = [
  {
    period: "2026 — Present",
    title: "Web Design & Development Partner",
    org: "First Draft Communications",
    text: "Design and build websites for an Australian communications agency and its clients, from layout and content audits through to launch, including the agency's own new website.",
    tags: ["Web Design", "WordPress", "Elementor Pro", "Content Audit"],
  },
  {
    period: "2024 — Present",
    title: "White-label WordPress Developer",
    org: "Web Design Agency, US",
    text: "Build client websites from Figma designs or written briefs in WordPress and Elementor Pro, delivered under the agency's name. Over two years and 29 projects, each site is handed back tested, documented and ready for its client.",
    tags: ["WordPress", "Elementor Pro", "Figma", "Custom Themes", "Documentation"],
  },
  {
    period: "2024 — 2025",
    title: "Designer & Developer",
    org: "Cash & Values",
    text: "Designed and developed the website of an ethical coaching business run by a fractional CFO, with a focus on leadership, values and 1:1 bookings.",
    tags: ["UI Design", "WordPress", "Elementor"],
  },
  {
    period: "2023 — 2024",
    title: "Freelance Web Developer",
    org: "Independent Projects",
    text: "Built more than ten websites across business, health, hospitality and events in WordPress and Elementor, using ACF and custom code where a project needed more than the page builder offers.",
    tags: ["WordPress", "Elementor", "ACF", "HTML", "CSS", "JavaScript"],
  },
];

export type Project = {
  title: string;
  text: string;
  image: ImageMetadata;
  alt: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Sagebrook Pediatrics",
    text: "A website for an independent pediatric practice, built around the question parents ask at 9 pm. It includes live opening hours, a dose finder and the healthcare notices a practice must publish, passes automated WCAG 2.2 AA checks on every page, and comes with three handover documents.",
    image: sagebrook,
    alt: "Sagebrook Pediatrics home page on a laptop",
    tags: ["WordPress", "Elementor Pro", "Accessibility"],
  },
  {
    title: "GoPink Insurance",
    text: "A vibrant, user-focused website for a Florida insurance agency, designed to make coverage choices simple and build trust with first-time visitors.",
    image: gopink,
    alt: "GoPink Insurance website shown on three screens",
    tags: ["WordPress"],
  },
  {
    title: "Cash & Values",
    text: "An ethical coaching platform focused on leadership, values and 1:1 bookings, designed and developed from a blank page.",
    image: cashValues,
    alt: "Cash & Values website on a laptop screen",
    tags: ["UI Design", "WordPress", "Elementor"],
  },
  {
    title: "Elegant Eats",
    text: "A website for a specialised catering agency, with the interface, user journey and SEO planned together so its menus and services are easy to explore.",
    image: elegantEats,
    alt: "Catering company website shown on three screens",
    tags: ["WordPress", "Elementor", "SEO"],
  },
  {
    title: "Fotocube",
    text: "A redesign of a photo booth rental website with clearer navigation and a cleaner look, written in German for its local audience.",
    image: photoBooth,
    alt: "Photo booth rental website shown on several screens",
    tags: ["WordPress", "Elementor", "Localisation"],
  },
  {
    title: "Baps 'n' That",
    text: "A fast-loading website for a catering and food truck business, with SEO set up from the start to help it stand out locally.",
    image: bapsNThat,
    alt: "Baps 'n' That catering website in a browser window",
    tags: ["WordPress", "Elementor", "Custom Code"],
  },
  {
    title: "Metacare",
    text: "A website for a healthcare company, with clear service pages, a careers section and a friendly, illustrated look.",
    image: metacare,
    alt: "Metacare healthcare website in a browser window",
    tags: ["WordPress", "Elementor"],
  },
];
