// All portfolio content lives here so the components stay about layout.

export const profile = {
  name: "Rana Talha",
  role: "Full stack mobile and web developer",
  location: "Islamabad, Pakistan",
  email: "rana.talha3d@gmail.com",
  phone: "03229687307",
  github: "https://github.com/Talha5t5",
  linkedin: "https://www.linkedin.com/in/rana-talha-28275427a/",
  cv: "/Rana_Talha_CV.pdf",
};

export const appMeta = {
  "Call Loom": {
    "img": "/app-icons/com.calloom3.png",
    "icon": "PhoneCall",
    "color": "#2540F5",
    "short": "Call Loom"
  },
  "EMS Veeivs": {
    "img": "/app-icons/com.veeivs.hub.png",
    "icon": "Users",
    "color": "#0E9F8E",
    "short": "EMS Veeivs"
  },
  "Revel": {
    "img": "/app-icons/com.veeivs.revel.png",
    "icon": "PartyPopper",
    "color": "#E0457B",
    "short": "Revel"
  },
  "Slipy": {
    "icon": "ReceiptText",
    "color": "#F26B1D",
    "short": "Slipy"
  },
  "Slipy Retail": {
    "icon": "Store",
    "color": "#7A4CE0",
    "short": "Retail"
  },
  "Slipy Sales": {
    "icon": "TrendingUp",
    "color": "#1C8FE3",
    "short": "Sales"
  },
  "Slipy Connect": {
    "icon": "Megaphone",
    "color": "#C99700",
    "short": "Connect"
  },
  "Culinara": {
    "img": "/app-icons/com.Culinara.png",
    "icon": "UtensilsCrossed",
    "color": "#C93A3A",
    "short": "Culinara"
  },
  "Dear Petals": {
    "img": "/app-icons/com.dearpetals.png",
    "icon": "Flower2",
    "color": "#D9589B",
    "short": "Dear Petals"
  },
  "Land Area Calculator by GPS": {
    "img": "/app-icons/com.land.area.landareacalculator.gps.png",
    "icon": "MapPinned",
    "color": "#2E9E4F",
    "short": "Land Area"
  },
  "Voice Notes – Voice to Text": {
    "img": "/app-icons/com.createmessagebyvoice.voicenotes.aivoice.png",
    "icon": "Mic",
    "color": "#4B56D6",
    "short": "Voice Notes"
  }
};

export const siteMeta = {
  "UV Rubbers": { icon: "/site-icons/uvrubbers.png", short: "UV Rubbers" },
  "Vyntril": { icon: "/site-icons/vyntril.png", short: "Vyntril" },
  "LeanLinking": { icon: "/site-icons/leanlinking.webp", short: "LeanLinking" },
  "Leads Pedio": { icon: "/site-icons/leadspedio.png", short: "Leads Pedio" },
  "Leadnova": { icon: "/site-icons/leadnova.png", short: "Leadnova" },
  "The Techsperts": { icon: "/site-icons/techsperts.png", short: "Techsperts" },
  "Green Edge Energy": { icon: "/site-icons/greenedge.png", short: "Green Edge" },
  "Vantage Cad Services": { icon: "/site-icons/vantagecad.png", short: "Vantage CAD" },
  "Headgear Hub": { color: "#7A4CE0", short: "Headgear" },
  "Restaurant Menu": { color: "#F26B1D", short: "Menu" },
};

export const projects = [
    {
      title: "Call Loom",
      description: "Call tracking and analytics platform with Twilio voice calling through custom native modules and socket-based real-time call events.",
      technologies: ["React Native", "Twilio", "Socket.IO", "Node.js"],
      category: "Google Play App",
      links: { live: "https://play.google.com/store/apps/details?id=com.calloom3" }
    },
    {
      title: "EMS Veeivs",
      description: "HR management, attendance tracking and employee organisation system.",
      technologies: ["React Native", "Node.js", "MongoDB"],
      category: "Google Play App",
      links: { live: "https://play.google.com/store/apps/details?id=com.veeivs.hub" }
    },
    {
      title: "Revel",
      description: "End-to-end event planning and management application.",
      technologies: ["React Native", "Node.js", "MongoDB"],
      category: "Google Play App",
      links: { live: "https://play.google.com/store/apps/details?id=com.veeivs.revel" }
    },
    {
      title: "Slipy",
      description: "Digital receipt management, price scanning, shopping lists and exclusive deals.",
      technologies: ["React Native (Expo)", "Node.js", "MongoDB"],
      category: "Past App",
      links: {}
    },
    {
      title: "Slipy Retail",
      description: "Retail operations app for stock, billing, loyalty and promotions.",
      technologies: ["React Native", "Express.js", "MongoDB"],
      category: "Past App",
      links: {}
    },
    {
      title: "Slipy Sales",
      description: "Field sales and order-tracking app for retail teams.",
      technologies: ["React Native", "REST APIs"],
      category: "Past App",
      links: {}
    },
    {
      title: "Slipy Connect",
      description: "Brand-ambassador toolkit for engagement, promotion and campaign growth.",
      technologies: ["React Native", "Firebase"],
      category: "Past App",
      links: {}
    },
    {
      title: "Culinara",
      description: "Dining and culinary experience app with curated table booking and discovery.",
      technologies: ["React Native", "REST APIs"],
      category: "Google Play App",
      links: { live: "https://play.google.com/store/apps/details?id=com.Culinara" }
    },
    {
      title: "Dear Petals",
      description: "Bespoke floral e-commerce app with catalogue, custom orders and payments.",
      technologies: ["React Native", "Payment APIs"],
      category: "Google Play App",
      links: { live: "https://play.google.com/store/apps/details?id=com.dearpetals" }
    },
    {
      title: "Land Area Calculator by GPS",
      description: "Utility app measuring land area in real time from device GPS data.",
      technologies: ["React Native", "Geolocation", "AdMob"],
      category: "Google Play App",
      links: { live: "https://play.google.com/store/apps/details?id=com.land.area.landareacalculator.gps" }
    },
    {
      title: "Voice Notes – Voice to Text",
      description: "Speech-to-text app for fast voice-driven note taking and messaging.",
      technologies: ["React Native", "Native Speech Modules", "AdMob"],
      category: "Google Play App",
      links: { live: "https://play.google.com/store/apps/details?id=com.createmessagebyvoice.voicenotes.aivoice" }
    },
    {
      title: "UV Rubbers",
      description: "Product and lead-generation site for EPDM roof seal kits, with server-rendered pages, responsive layout and SEO.",
      technologies: ["Next.js", "React", "REST APIs"],
      category: "Website",
      links: { live: "https://uvrubbers.com.au/" }
    },
    {
      title: "Vyntril",
      description: "Corporate site for a Workday consulting partner covering implementation support and AMS services.",
      technologies: ["Next.js", "React", "SSG/SSR"],
      category: "Website",
      links: { live: "https://vyntril.com/" }
    },
    {
      title: "LeanLinking",
      description: "Marketing and lead-generation site for a supplier relationship management platform, with gated content forms and SEO structure.",
      technologies: ["Responsive UI", "SEO"],
      category: "Website",
      links: { live: "https://leanlinking.com/" }
    },
    {
      title: "Leads Pedio",
      description: "Site for a pay-per-call and lead generation partner serving insurance, legal, home services and finance.",
      technologies: ["Next.js", "React", "SEO"],
      category: "Website",
      links: { live: "https://leadspedio.com/" }
    },
    {
      title: "Leadnova",
      description: "Marketing site for a lead generation company working across home services, finance, insurance, legal and automotive.",
      technologies: ["WordPress", "Responsive UI", "SEO"],
      category: "Website",
      links: { live: "https://leadnovamarketing.com/" }
    },
    {
      title: "The Techsperts",
      description: "Site for a pay-per-call tech support partner covering call tracking, routing, IVR, integrations and reporting.",
      technologies: ["Next.js", "React", "SEO"],
      category: "Website",
      links: { live: "https://thetechsperts.co/" }
    },
    {
      title: "Green Edge Energy",
      description: "Site for a Victorian commercial refrigeration, air conditioning and electrical business, with quote requests.",
      technologies: ["Next.js", "React", "SEO"],
      category: "Website",
      links: { live: "https://www.greenedgeenergy.com.au/" }
    },
    {
      title: "Vantage Cad Services",
      description: "Company website for Vantage CAD Services with portfolio and contact forms.",
      technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
      category: "Website",
      links: { live: "https://vantagecadservices.com/" }
    },
    {
      title: "Headgear Hub",
      description: "E-commerce storefront for headphones with product galleries and checkout flow.",
      technologies: ["React.js", "HTML", "CSS", "JavaScript"],
      category: "Web Application",
      links: { live: "https://headgear-hub.vercel.app/" }
    },
    {
      title: "Restaurant Menu",
      description: "Web app showcasing a dynamic restaurant menu with item filtering and responsive design.",
      technologies: ["React.js", "Next.js", "CSS"],
      category: "Web Application",
      links: { live: "https://restaurant-menu-navy-six.vercel.app/" }
    },
    {
      title: "Qari Sahab",
      description: "Quran recitation and learning app with audio playback.",
      technologies: ["React Native", "Node.js", "MongoDB"],
      category: "Open Source",
      links: { live: "https://github.com/Talha5t5/QariSahabApp" }
    },
    {
      title: "Campus Community",
      description: "Community platform for students to post, share and collaborate on campus events.",
      technologies: ["React Native", "Node.js", "Express", "MongoDB"],
      category: "Open Source",
      links: { live: "https://github.com/Talha5t5/Campus-Community" }
    },
    {
      title: "Influencers Hub",
      description: "Marketplace connecting brands and influencers for collaboration and campaign management.",
      technologies: ["React Native", "Node.js", "MongoDB"],
      category: "Open Source",
      links: { live: "https://github.com/Talha5t5/Influencers-Hub" }
    },
    {
      title: "Product Pedia",
      description: "Product catalogue app for browsing and looking up product information.",
      technologies: ["React Native", "Node.js", "MongoDB"],
      category: "Open Source",
      links: { live: "https://github.com/Talha5t5/ProductPedia" }
    }
  ];

export const experiences = [
  {
    title: "Full Stack Web & Mobile App Developer",
    company: "KhairBridge",
    location: "Islamabad, Pakistan",
    period: "Jul 2026 – Present",
    description: [
      "Build web and mobile products for a platform that gives NGOs one system for fundraising, programme management, approvals and reporting",
      "Develop and enhance features across the web and mobile apps, from the interface through to the backend"
    ]
  },
  {
    title: "Full Stack Mobile App Developer",
    company: "VEEIVS",
    location: "Islamabad, Pakistan",
    period: "Dec 2025 – Aug 2026",
    description: [
      "Shipped Call Loom, EMS Veeivs and Revel to Google Play in React Native with custom native modules",
      "Implemented Twilio voice calling and SMS through custom native modules, with Socket.IO for real-time communication and call tracking",
      "Integrated third-party fintech APIs for secure payment and transaction workflows",
      "Built backends in Node.js, Express.js, Next.js and MongoDB, and server-rendered Next.js websites with SEO"
    ]
  },
  {
    title: "Full Stack Mobile App Developer",
    company: "SLIPY",
    location: "Islamabad, Pakistan",
    period: "Jul 2025 – Dec 2025",
    description: [
      "Built the four-app Slipy suite (Slipy, Slipy Retail, Slipy Sales, Slipy Connect) in React Native (Expo) with custom native modules",
      "Developed backends in Node.js, Express.js and MongoDB for receipts, inventory, billing, loyalty and promotions",
      "Integrated REST APIs and implemented JWT and OTP authentication flows"
    ]
  },
  {
    title: "Full Stack Developer",
    company: "Softwise Solutions",
    location: "On-site",
    period: "Oct 2024 – Jul 2025",
    description: [
      "Developed cross-platform mobile applications in React Native",
      "Integrated third-party APIs and Firebase services (Auth, Analytics, push notifications) into production apps",
      "Worked with cross-functional teams to deliver user-focused mobile experiences"
    ]
  },
  {
    title: "Web Developer (Part-time)",
    company: "Outscalers",
    location: "Islamabad, Pakistan",
    period: "Jul 2024 – Sep 2024",
    description: [
      "Built responsive, mobile-first interfaces with seamless API integration",
      "Implemented dynamic app functionality using modern frontend technologies"
    ]
  },
  {
    title: "App Developer Intern",
    company: "Data Apps Studio",
    location: "Islamabad, Pakistan",
    period: "Mar 2024 – May 2024",
    description: [
      "Developed front-end and mobile applications with a focus on responsive UI",
      "Integrated RESTful APIs to ensure smooth, user-centric app workflows"
    ]
  },
  {
    title: "React Developer Intern",
    company: "Green International",
    location: "Islamabad, Pakistan",
    period: "Oct 2023 – Feb 2024",
    description: [
      "Contributed to React-based projects, developing and optimizing UI components",
      "Adhered to clean code principles and collaborated via Git for version control"
    ]
  }
];

export const skillGroups = [
  {
    title: "Mobile",
    skills: ["React Native", "Expo", "Flutter", "Custom native modules", "Android Studio", "Push notifications", "Google AdMob", "Play Store release"],
  },
  {
    title: "Web",
    skills: ["Next.js", "React.js", "JavaScript", "HTML5", "CSS3", "Redux / Context API", "Server-side rendering", "SEO"],
  },
  {
    title: "Backend and data",
    skills: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "REST APIs", "JWT and OTP auth", "Socket.IO", "Firebase"],
  },
  {
    title: "Integrations and tools",
    skills: ["Twilio voice and SMS", "Payment APIs", "Firebase Analytics", "Axios / Fetch", "Postman", "Git and GitHub", "GitHub Actions"],
  },
];

export const education = [
  { title: "BS Computer Science", place: "PMAS Arid Agriculture University, Rawalpindi" },
  { title: "F.Sc (Pre-Medical)", place: "Rangers College" },
];
