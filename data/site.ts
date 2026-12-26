export type Segment = { t: string; hl?: boolean };

export const site = {
  name: "Nidhi Yadav",
  role: "Frontend Developer & Creative UI Developer",
  description:
    "Nidhi Yadav is a Frontend Developer in Mumbai building responsive, animated websites with React, Next.js, GSAP, Shopify and WordPress.",
  email: "nidhiyadav0331@gmail.com",
  phone: "+91 9021458748",
  phoneHref: "tel:+919021458748",
  location: "Mumbai, India",
  resume: "/resume.pdf", // replace public/resume.pdf with your real resume
  // TODO: replace with your personal profile URLs
  socials: {
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Skills", id: "expertise" },
  { label: "Contact", id: "contact" },
];

export const aboutParagraphs: Segment[][] = [
  [
    { t: "I’m Nidhi Yadav, a frontend developer with " },
    { t: "2+ years of experience", hl: true },
    { t: " and a passion for building engaging, intuitive and visually refined digital experiences. I enjoy combining design thinking with development to turn ideas into functional websites and interfaces." },
  ],
  [
    { t: "From translating " },
    { t: "Figma designs", hl: true },
    { t: " into production-ready interfaces to building interactive websites with " },
    { t: "GSAP", hl: true },
    { t: " and customising " },
    { t: "Shopify storefronts", hl: true },
    { t: ", I enjoy bringing ideas to life through code." },
  ],
];

export const education = {
  degree: "B.Sc. Information Technology",
  school: "University of Mumbai",
  years: "2021–2024",
  cgpa: "9.23",
};

export const experience = {
  title: "Front-End Developer",
  company: "Sumcircle Tech Pvt. Ltd.",
  location: "Mumbai, India",
  period: "July 2024 – Present",
  items: [
    {
      text: "Develop and maintain responsive websites and web applications across React.js, Next.js, WordPress and Shopify.",
      tags: ["React.js", "Next.js", "WordPress", "Shopify"],
    },
    {
      text: "Build reusable UI components and responsive layouts.",
      tags: ["Components", "Responsive"],
    },
    { text: "Translate Figma designs into functional interfaces.", tags: ["Figma"] },
    {
      text: "Customise Shopify storefronts using Liquid, including sections, snippets, product information and theme-level enhancements.",
      tags: ["Shopify Liquid"],
    },
    {
      text: "Implement interactive experiences and animations using JavaScript and GSAP.",
      tags: ["JavaScript", "GSAP"],
    },
    {
      text: "Work on website optimisation, SEO, accessibility and cross-browser compatibility.",
      tags: ["SEO", "Accessibility", "Performance"],
    },
  ],
};
