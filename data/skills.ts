export type SkillGroup = { id: string; title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript ES6+", "TypeScript", "React.js", "Next.js", "Angular", "Responsive Web Design"],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    skills: ["React Hooks", "Reusable Components", "State Management", "Routing", "Next.js App Router", "Dynamic Routing", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "design",
    title: "UI/UX Design",
    skills: ["Figma", "Wireframing", "Prototyping", "UI Implementation", "Pixel-Perfect Design"],
  },
  {
    id: "motion",
    title: "Animation & Interaction",
    skills: ["GSAP", "GSAP ScrollTrigger", "Framer Motion", "Interactive UI", "Smooth Scrolling"],
  },
  {
    id: "cms",
    title: "CMS & E-commerce",
    skills: ["Shopify", "Shopify Liquid", "WordPress", "Theme Customisation", "Metafields", "Custom Sections", "Product Variants"],
  },
  {
    id: "integration",
    title: "Integration & Optimisation",
    skills: ["REST API Fundamentals", "SEO Optimisation", "Web Accessibility", "Cross-Browser Compatibility", "Performance Optimisation"],
  },
  {
    id: "tools",
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Adobe Photoshop", "Adobe Illustrator", "GitHub Copilot"],
  },
];

export const marqueeSkills = ["GSAP", "React", "Next.js", "TypeScript", "Figma", "Shopify", "Tailwind", "Framer Motion"];
