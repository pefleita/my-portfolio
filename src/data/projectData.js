const PROJECT_DATA = [
  {
    id: 1,
    title: "React Portfolio Website",
    description:
      "Using Next.js and Tailwind CSS, with Framer Motion animations, my personal portfolio website showcases my projects, skills, and achievements. Features include:\n• Interactive 3D bunny model that follows cursor movement\n• Custom music player with playlist and playback controls\n• Dynamic dark/light theme switching\n• Responsive timeline with hover effects\n• Draggable windows for hobby showcase\n• Animated page transitions and UI elements",
    image: "/images/projects/portfolio.webp",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Rickyoung221/my-portfolio",
    previewUrl: "/",
  },
  {
    id: 2,
    title: "Chrome-Extension-HMR Template",
    description:
      "A modern Chrome Extension template using Manifest V3, React, TypeScript, and Webpack with Hot Module Replacement (HMR) for instant updates during development, enabling fast and efficient creation of scalable and maintainable extensions.",
    image: "/images/projects/chrome-extension.avif",
    tag: ["All", "Web"],
    gitUrl:
      "https://github.com/Rickyoung221/chrome-extension-mv3-react-ts-hotReload-template",
    previewUrl: "/",
  },
  {
    id: 3,
    title: "Meta KDD Cup 2024",
    description:
      "A solution for the KDD Cup 2024 Meta-Crag Challenge, utilizing advanced machine learning techniques to analyze and model complex datasets for competitive performance.",
    image: "/images/projects/meta-kdd-cup.png",
    tag: ["All", "ML"],
    gitUrl: "https://github.com/Rickyoung221/Meta-Crag-KDD-Cup2024",
    previewUrl: "/",
  },
  {
    id: 4,
    title: "Swift Link Web App",
    description:
      "A web-based ride-sharing platform with a modern, responsive design and scalable architecture for seamless booking and management of rides.",
    image: "/images/projects/swift-link.jpeg",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Rickyoung221/Ride-Share-Web",
    previewUrl: "/",
  },
  {
    id: 5,
    title: "Reliable UDP - simulate TCP",
    description:
      "implementing a reliable data transfer protocol (TCP) over UDP, showcasing key networking concepts like packet handling and error recovery.",
    image: "/images/projects/udp-tcp.png",
    tag: ["All", "Systems"],
    gitUrl:
      "https://github.com/Rickyoung221/UCLA-CS118-SPRING2021/tree/main/Project2",
    previewUrl: "/",
  },
  {
    id: 6,
    title: "SafeGrocer: COVID-19 Risk",
    description:
      "A web app from LA Hacks that assesses COVID-19 risks and recommends low-risk grocery stores based on user location, integrating real-time data for personalized safety guidance.",
    image: "/images/projects/la-hackathon.jpeg",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Rickyoung221/LAHackCoronaVirus",
    previewUrl: "/",
  },
  {
    id: 7,
    title: "Capstone: Partitioning Advisor",
    description:
      "This project presents a lightweight, workload-aware Partitioning Advisor for Spark–Hive systems. It recommends an optimal partitioning strategy (Hive partitioning or Spark repartition) and partition count based on data size, query type, and optimization objective. The system is built on an empirical experiment summary, enabling fast and interpretable lookup-based recommendations without complex cost models. Evaluated across multiple workloads, the Advisor achieves 100% agreement with the best observed configurations for runtime. Results show that partitioning decisions significantly impact performance, especially for join queries and large datasets. The solution is fully reproducible and designed to reduce manual tuning while improving consistency in distributed data processing pipelines.",
    image: "/images/projects/capstone.png",
    tag: ["All", "Data"],
    gitUrl: "https://github.com/Rickyoung221/UCLA_Capstone",
    previewUrl: "/",
  },
];

export default PROJECT_DATA;
