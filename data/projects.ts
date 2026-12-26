export type Project = {
  id: string;
  title: string;
  kind: string;
  tech: string[];
  url: string;
  description: string;
  /** Placeholder artwork. Replace with a real screenshot (e.g. /projects/supertech.jpg) when you have one. */
  /** Empty when there is no screenshot yet. */
  image: string;
  palette: { bg: string; accent: string };
};

export const projects: Project[] = [
  {
    id: "my-planzy",
    title: "My Planzy",
    kind: "React, AI-powered",
    tech: ["React", "Cloudflare Workers"],
    url: "https://planzy.my-planzy.workers.dev/",
    description: "Outing recommendations with a React frontend and a Cloudflare Workers backend.",
    image: "",
    palette: { bg: "#2E46D9", accent: "#A9B8FF" },
  },
  {
  id: "stenier-vision",
  title: "Steiner Vision",
  kind: "E-commerce storefront",
  tech: ["Shopify", "Shopify Liquid"],
  url: "https://shop.steiner-vision-germany.com/",
  description:
    "Customised a Shopify storefront for an eyewear brand, including collection and product pages, quick-buy functionality and colour variant selection.",
  image: "/projects/stenier-vision.webp",
  palette: { bg: "#0F2A44", accent: "#9ED8FF" },
  },
  {
    id: "supertech",
    title: "SuperTech",
    kind: "Corporate website",
    tech: ["Next.js", "React", "JavaScript"],
    url: "https://thesupertech.netlify.app/",
    description:
      "Developed a multi-page corporate website with reusable page templates, dynamic content sections and responsive navigation.",
    image: "/projects/supertech.webp",
    palette: { bg: "#1B2BFF", accent: "#A9B8FF" },
  },
  {
    id: "the-green-gecko",
    title: "The Green Gecko",
    kind: "Website",
    tech: ["React.js", "Tailwind CSS"],
    url: "https://thegreengecko.com/",
    description:
      "Built responsive website pages using reusable React components, interactive UI elements and Tailwind CSS styling.",
    image: "/projects/the-green-gecko.webp",
    palette: { bg: "#1F5B3A", accent: "#A9B8FF" },
  },
  {
    id: "aumen-healthcare",
    title: "Aumen Healthcare",
    kind: "Healthcare website",
    tech: ["Angular"],
    url: "https://aumenhealthcare.com/",
    description: "Frontend website project built using Angular.",
    image: "/projects/aumen-healthcare.webp",
    palette: { bg: "#EBDCC8", accent: "#0E6B6B" },
  },
  {
    id: "gravl",
    title: "Gravl",
    kind: "E-commerce storefront",
    tech: ["Shopify", "Shopify Liquid"],
    url: "https://gravlspace.com/",
    description:
      "Customised an e-commerce storefront with product and collection pages, quick-add-to-cart functionality and colour variant selection.",
    image: "/projects/gravl.webp",
    palette: { bg: "#161614", accent: "#FF5B1F" },
  },
  {
    id: "atrai",
    title: "Atrai",
    kind: "Animated website",
    tech: ["GSAP", "Tailwind CSS", "Figma"],
    url: "https://atrai.in/",
    description:
      "Built a responsive site from Figma designs with Tailwind CSS and GSAP scroll animations.",
    image: "/projects/atrai.webp",
    palette: { bg: "#F3C6D4", accent: "#3B1230" },
  },
  {
    id: "growin",
    title: "Growin",
    kind: "WordPress website",
    tech: ["WordPress"],
    url: "https://growin.biz/",
    description: "Customised responsive WordPress website layouts and content sections.",
    image: "/projects/growin.webp",
    palette: { bg: "#FFC21A", accent: "#171714" },
  },
  {
    id: "curovia",
    title: "Curovia",
    kind: "Healthcare website",
    tech: ["WordPress"],
    url: "https://curovia.co.uk/",
    description:
      "Customised responsive WordPress website layouts and content sections for a healthcare website.",
    image: "/projects/curovia.webp",
    palette: { bg: "#BFE3E0", accent: "#0B4A5A" },
  },
  {
    id: "the-sunsystems",
    title: "The Sunsystem",
    kind: "Corporate website",
    tech: ["HTML", "CSS", "JavaScript", "GSAP"],
    url: "https://thesunsystems.com/",
    description:
      "Developed responsive corporate website interfaces with interactive elements and cross-browser support.",
    image: "/projects/the-super-systems.webp",
    palette: { bg: "#2A1B4F", accent: "#8B6BFF" },
  },
  {
    id: "swift-tech-technologies",
    title: "Swift Tech Technologies",
    kind: "Corporate website",
    tech: ["HTML", "CSS", "JavaScript", "GSAP"],
    url: "https://theswifttechnologies.com/",
    description:
      "Developed responsive corporate website interfaces with interactive elements and cross-browser support.",
    image: "/projects/swift-tech-technologies.webp",
    palette: { bg: "#FF3D2E", accent: "#F4F3F0" },
  },
];

/** Order of the large case studies; everything else is listed under "More work". */
export const featuredIds = ["supertech", "aumen-healthcare", "gravl", "atrai", "stenier-vision", "my-planzy"];
