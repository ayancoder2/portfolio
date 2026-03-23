export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  gradient: string;
  image?: string; // Optional image to replace gradient
  gallery?: string[]; // Multiple images for case study
  problem: string;
  solution: string;
  results: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: "imx-appraiser",
    title: "IMX Appraiser",
    category: "Auto Buying & Leasing Platform",
    tags: ["React", "Next.js", "Forms", "Lead Gen", "UI/UX"],
    gradient: "linear-gradient(135deg, #00f2ff 0%, #0066ff 100%)",
    image: "/images/imx.png",
    problem:
      "Users needed a seamless way to submit their personal and vehicle information for auto buying and leasing. The existing processes were disjointed, making it difficult for the company to properly organize, validate user data, and capture leads effectively.",
    solution:
      "I built a streamlined, step-by-step interactive form platform. Users first provide their name and phone number, then progressively fill in comprehensive vehicle details. The flow ends with a clean review step before final submission, ensuring high conversion rates and data accuracy.",
    results: [
      "Smooth, intuitive user experience that reduces form abandonment.",
      "Organized and validated user data pipeline for the company.",
      "Accelerated the auto buying/leasing lead generation process.",
    ],
    liveUrl: "https://imxappraiser.com/",
  },
  {
    id: "rhoddi",
    title: "RHODDI App",
    category: "Vehicle Management System",
    tags: ["Mobile App", "React Native", "IoT Integration", "UI/UX", "Dashboard"],
    gradient: "linear-gradient(135deg, #7000ff 0%, #ff00ff 100%)",
    image: "/images/intro.png",
    gallery: ["/images/sign.png", "/images/home.png"],
    problem:
      "Vehicle owners needed a secure, seamless, and centralized way to monitor and manage their vehicles directly from their phones without navigating complex, fragmented interfaces.",
    solution:
      "Designed and developed the RHODDI mobile application focusing on convenience, safety, and ease of use. The dashboard aggregates real-time vehicle information including fuel range, oil life, vehicle location, and climate controls. An elegant onboarding sequence guides new users, and advanced voice commands were integrated for hands-free control.",
    results: [
      "Delivered a 100% secure and seamless vehicle control experience.",
      "Enabled real-time monitoring and location sharing on the go.",
      "Simplified onboarding and operations with built-in voice command functionality.",
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "khatam-ecommerce",
    title: "KHATAM Fashion",
    category: "Fashion E-Commerce",
    tags: ["Next.js", "Stripe Checkout", "Auth", "UI/UX", "Responsive Design"],
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    image: "/images/music.png",
    problem:
      "A fast-growing fashion brand needed a premium online presence to showcase their traditional Malay clothing (Baju Melayu) collections with a modern touch, while also offering a frictionless shopping and sign-in experience.",
    solution:
      "Engineered a visually stunning and highly performant e-commerce platform. Users can effortlessly explore lookbooks, learn about the brand's cultural heritage, and securely authenticate to manage their shopping carts and orders.",
    results: [
      "Created an elegant digital storefront that perfectly matches the brand's aesthetic.",
      "Simplified the shopping experience resulting in higher cart conversions.",
      "Provided a seamless user authentication and exploration journey.",
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "keyperion-scan",
    title: "KEYPERION SCAN Admin",
    category: "AI & AR Inspection Platform",
    tags: ["React", "Dashboard", "Chart.js", "System Health", "Node.js"],
    gradient: "linear-gradient(135deg, #0ba360 0%, #3cba92 100%)",
    image: "/images/admin.png",
    problem:
      "Managing a massive AI and AR-based property inspection platform required a centralized way to monitor active users, subscription billing, AI mold detection rates, and system health without getting overwhelmed by raw data logs.",
    solution:
      "Developed a comprehensive admin panel featuring modular controls for user management, billing, and API integrations. I built real-time visual charts for AR measurement and AI detection rates, and integrated a live system health section for monitoring runtime performance.",
    results: [
      "Gave admins a highly clear, centralized overview of platform growth and activity distribution.",
      "Enabled real-time monitoring of API status, database stability, and system activity logs.",
      "Vastly simplified complex AI and AR measurement data through intuitive graphic visualization.",
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "cinematic-stream",
    title: "Cinematic Streaming App",
    category: "Mobile Entertainment",
    tags: ["React Native", "Video Streaming", "UI/UX", "Monetization", "Framer Motion"],
    gradient: "linear-gradient(135deg, #ff0844 0%, #ffb199 100%)",
    image: "/images/list.png",
    gallery: ["/images/login.png", "/images/rediscover.png"],
    problem:
      "Users of short-form video content lacked an immersive, unified platform. Existing apps failed to combine cinematic episode previews seamlessly with built-in engagement and robust user-reward systems.",
    solution:
      "Designed a modern mobile streaming interface anchored by a cinematic background preview and a highly prominent “Watch Now” CTA to drive instant viewing. Integrated a robust user credit system for monetization, alongside interactive features like saving and liking. The persistent navigation bar simplifies browsing across Feed, Discover, Store, and Profile.",
    results: [
      "Delivered a truly immersive entertainment experience optimized for immediate content playback.",
      "Fostered deep, continuous user interaction via native reward and engagement tools.",
      "Streamlined discovery and account management using an intuitive, modern navigation architecture.",
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
];
