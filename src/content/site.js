// All copy for the home page lives here.

export const nav = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#clients", label: "Clients" },
  { href: "#contact", label: "Contact" },
];

export const social = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/cstraface/" },
  { label: "Instagram", href: "https://www.instagram.com/cstraface/" },
  { label: "Facebook", href: "https://www.facebook.com/cstraface" },
];

export const hero = {
  rotating: ["Expert", "Guru", "Admin", "Manager"],
  subtitle:
    "I'm an Idaho based product manager with 14 years of professional experience, working in D2C and E-Commerce.",
};

export const about = {
  rotating: ["Dad", "Closet Coder", "Home Automation Geek"],
  paragraphs: [
    "Hello there! My name is Chris. With a decade-long track record steering the helm of e-commerce and direct-to-consumer enterprises, I bring a wealth of expertise as a seasoned product manager.",
    "My journey has sculpted a unique fusion of marketing finesse and product leadership—an intricate dance between technical proficiency and an acute understanding of customer journeys. Operating with efficiency at the core of my approach, I stand ready to propel your e-commerce venture toward unprecedented growth. Let's collaborate to transform your business aspirations into thriving realities.",
  ],
  stats: [
    { value: "14", label: "Years of Experience" },
    { value: "100+", label: "Projects Completed" },
    { value: "30+", label: "Happy Clients" },
  ],
};

export const experience = [
  {
    date: "2019 – Present",
    company: "Lovevery",
    role: "Senior Product Manager",
    description: "Responsible for four 0-to-1 consumer launches.",
  },
  {
    date: "2017 – 2018",
    company: "Zume Inc.",
    role: "Brand Manager",
    description:
      "Responsibilities included performance and optimization of ad spend, management of brand messaging through all omnichannel touchpoints, pizza/sides/beverage menu management, eCommerce operations and merchandizing.",
  },
  {
    date: "2016 – 2017",
    company: "Clorox",
    role: "Client Insights Consultant",
    description:
      "Strategic insights consultant providing advanced business analytics and modeling on acquisition targets to Clorox’s New Business Development Unit.",
  },
  {
    date: "2014 – 2016",
    company: "Kinders BBQ",
    role: "Brand Manager",
    description:
      "Responsible for orchestrating Kinder's e-commerce strategy, while overseeing all digital marketing activities, including email and social channels.",
  },
];

export const services = [
  {
    name: "Shopify Store Setup",
    description: "General setup required to get your Shopify account connected to your store.",
  },
  {
    name: "Shopify Product Catalog Setup",
    description:
      "Sell & track your products by configuring your collections and inventory locations.",
  },
  {
    name: "Shopify Theme Development",
    description:
      "Tailor your shop to your brand with theme customizations that make your website perform like the best.",
  },
  {
    name: "Shopify Store Automations",
    description:
      "Eliminate busy work and increase efficiency by turning manual workflows into automated ones.",
  },
  {
    name: "Multi-site Setup",
    description:
      "Untangle inventory and ensure on-hand levels are properly tracking across your warehouse locations.",
  },
  {
    name: "e-Commerce Administration",
    description:
      "Day to day operations and on-call support to eliminate bugs and keep your site running smoothly.",
  },
];

export const clientLogos = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/img/partners/${n}.png`);

export const testimonials = [
  {
    name: "Andy S.",
    title: "CEO/CMO",
    quote:
      "One of the most talented managers I've worked with. He's a veritable \"Chris-Army Knife\" who can readily move between analytics, product marketing, email...you name it. If he's not yet an expert in a given area, he's quick to research and learn what he needs to be effective. He's also super responsive and driven. I'd highly recommend him to prospective employers or, selfishly, would be excited to have him on my team in the future.",
  },
  {
    name: "Julie O.",
    title: "SVP",
    quote:
      "I thoroughly enjoyed working for Chris on the Yoatz team. Chris is passionate about functional food and nutrition and has created some amazing products. Chris has high standards for quality and ingredients and makes sure that every ingredient in the product has a nutritional reason for being there. Chris is talented at package design, branding, and even photography. He designs and manages the Yoatz website which is best-in-class. Chris is involved in every facet of his business and his energy is contagious. I highly recommend Chris as a top notch entrepreneur and partner.",
  },
];
