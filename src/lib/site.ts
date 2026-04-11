export const site = {
  name: "Gerold",
  title: "Gerold — Web Developer & UX Designer",
  description:
    "Portfolio of Gerold, a web developer and UX designer who breaks down complex user-experience problems to create integrity-focused solutions.",
  email: "mail@gerolddesign.com",
  phone: "+01 123 654 8096",
  address: "Warne Park Street Pine, FL 33157, New York",
  social: {
    twitter: "#",
    dribbble: "#",
    linkedin: "#",
    github: "#",
  },
};

export const navLinks = [
  { label: "Services", href: "#services-section" },
  { label: "Works", href: "#works-section" },
  { label: "Resume", href: "#resume-section" },
  { label: "Skills", href: "#skills-section" },
  { label: "Testimonials", href: "#testimonials-section" },
  { label: "Contact", href: "#contact-section" },
];

export const funfacts = [
  { label: "Years of\nExperience", value: 14, suffix: "" },
  { label: "Projects\nCompleted", value: 50, suffix: "+" },
  { label: "Happy\nClients", value: 1.5, suffix: "K", decimals: 1 },
  { label: "Awards\nWon", value: 14, suffix: "" },
];

export const services = [
  {
    number: "01",
    title: "Branding Design",
    description:
      "I break down complex user-experience problems to create integrity-focused solutions that connect billions of people.",
  },
  {
    number: "02",
    title: "Web Design",
    description:
      "Custom responsive websites built with modern tooling, fast load times and accessibility baked in.",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "Research-driven product design — wireframes, prototypes and polished interfaces that users love.",
  },
  {
    number: "04",
    title: "Graphics Design",
    description:
      "Brand systems, marketing visuals and illustration work that make products stand out.",
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  tags: ("uxui" | "branding" | "mobile-app")[];
  image: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "deloitte",
    title: "Deloitte",
    category: "Branding",
    tags: ["branding"],
    image: "/img/portfolio/2.jpg",
    description: "Project was about precision and information.",
  },
  {
    slug: "new-age",
    title: "New Age",
    category: "UX/UI",
    tags: ["uxui"],
    image: "/img/portfolio/1.jpg",
    description: "Project was about precision and information.",
  },
  {
    slug: "sebastian",
    title: "Sebastian",
    category: "Apps",
    tags: ["mobile-app"],
    image: "/img/portfolio/3.jpg",
    description: "Project was about precision and information.",
  },
  {
    slug: "mochnix",
    title: "Mochnix",
    category: "Branding",
    tags: ["branding"],
    image: "/img/portfolio/4.jpg",
    description: "Project was about precision and information.",
  },
];

export const portfolioFilters = [
  { label: "All", value: "*" as const },
  { label: "UX/UI", value: "uxui" as const },
  { label: "Branding", value: "branding" as const },
  { label: "Apps", value: "mobile-app" as const },
];

export const experience = [
  { time: "2022 - Present", title: "Lead Developer", institute: "Blockdots, London" },
  { time: "2021 - 2022", title: "Full Stack Web Developer", institute: "Parsons, The New School" },
  { time: "2020 - 2021", title: "UI Designer", institute: "House of Life, Leeds" },
  { time: "2018 - 2020", title: "Junior Graphics Designer", institute: "Theme Junction, Bursa" },
];

export const education = [
  { time: "2020 - 2023", title: "Programming course", institute: "Harvard University" },
  { time: "2016 - 2020", title: "Graphic design course", institute: "University of Denmark" },
  { time: "2012 - 2015", title: "Web design course", institute: "University of California" },
  { time: "2010 - 2011", title: "Design & Technology", institute: "Parsons, The New School" },
];

export const skills = [
  { name: "Figma", icon: "/img/icons/figma.svg", percent: 92 },
  { name: "Sketch", icon: "/img/icons/sketch.svg", percent: 80 },
  { name: "XD", icon: "/img/icons/xd.svg", percent: 85 },
  { name: "WordPress", icon: "/img/icons/wp.svg", percent: 99 },
  { name: "React", icon: "/img/icons/react.svg", percent: 89 },
  { name: "JavaScript", icon: "/img/icons/js.svg", percent: 93 },
];

export const testimonials = [
  {
    quote:
      "Taylor is a professional Designer he really helps my business by providing value to my business.",
    name: "Brandon Fraser",
    designation: "Senior Software Dev, Cosmic Sport",
    logo: "/img/testimonials/logo/1.png",
    avatar: "/img/testimonials/user/1.jpg",
  },
  {
    quote:
      "Taylor is a professional Designer he really helps my business by providing value to my business.",
    name: "Tim Bailey",
    designation: "SEO Specialist, Theme Junction",
    logo: "/img/testimonials/logo/2.png",
    avatar: "/img/testimonials/user/2.jpg",
  },
  {
    quote:
      "A great experience from start to finish. Communication was clear, and the result exceeded expectations.",
    name: "Sarah Miles",
    designation: "Product Lead, Northwind",
    logo: "/img/testimonials/logo/1.png",
    avatar: "/img/testimonials/user/1.jpg",
  },
  {
    quote:
      "Delivered on time, with attention to every detail. I recommend Gerold for any serious design work.",
    name: "Marcus Oh",
    designation: "Founder, Qwillo",
    logo: "/img/testimonials/logo/2.png",
    avatar: "/img/testimonials/user/2.jpg",
  },
];

export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
};

export const posts: Post[] = [
  {
    slug: "top-10-ui-ux-designers",
    title: "Top 10 UI/UX Designers",
    category: "Tutorial",
    date: "Oct 01, 2022",
    image: "/img/blog/1.jpg",
    excerpt:
      "Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia.",
  },
  {
    slug: "app-development-guides",
    title: "App Development Guides",
    category: "Tips",
    date: "Nov 01, 2022",
    image: "/img/blog/2.jpg",
    excerpt:
      "Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia.",
  },
  {
    slug: "learn-graphic-design-free",
    title: "Learn Graphic Design Free",
    category: "Freebies",
    date: "Dec 01, 2022",
    image: "/img/blog/3.jpg",
    excerpt:
      "Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia.",
  },
  {
    slug: "modern-logistics-technology",
    title: "The Role of Technology in Modern Logistics Management",
    category: "Tutorial",
    date: "Jul 11, 2023",
    image: "/img/blog/blog-4.jpg",
    excerpt:
      "Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
  },
];
