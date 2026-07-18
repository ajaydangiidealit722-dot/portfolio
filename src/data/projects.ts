export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  link?: string;
  github?: string;
  role: string;
  duration: string;
  icon: string;
  image?: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: "streamingcity",
    title: "StreamingCity",
    shortDescription:
      "A sports live streaming platform allowing users to watch live sporting events with multi-screen viewing across web, desktop, and mobile.",
    fullDescription:
      "StreamingCity is a sports live streaming platform that allows users to watch live sporting events across web, desktop, and mobile devices. The platform supports streaming multiple matches simultaneously (up to 4) and provides free access without requiring users to log in. Built high-performance content delivery infrastructure with responsive streaming interface and real-time score overlays.",
    technologies: [
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT",
      "AWS",
      "Redis",
      "Firebase",
      "Sequelize",
      "REST APIs",
    ],
    role: "Backend Developer",
    duration: "Oct 2022 – Feb 2023",
    icon: "📺",
    image: "/projects/streamingcity.png",
    link: "https://streamingcity.kr",
    highlights: [
      "Live sports streaming with multi-screen viewing (up to 4 matches)",
      "Cross-platform support — Web, Desktop, Mobile",
      "No-login streaming experience for instant access",
      "Optimized backend performance and API response time",
      "Integrated third-party streaming services",
    ],
  },
  {
    id: "clasy",
    title: "Clasy – The Health App",
    shortDescription:
      "A health and fitness platform for discovering fitness classes, connecting with trainers, and building a healthy lifestyle through community engagement.",
    fullDescription:
      "Clasy is a health and fitness platform where users can discover fitness classes, connect with trainers and fitness enthusiasts, rate workouts, and build a healthy lifestyle through community engagement. Features include fitness class discovery, user profiles with reviews and ratings, community engagement tools, advanced search and filtering, and instructor management dashboards.",
    technologies: [
      "Node.js",
      "Express.js",
      "MySQL",
      "Firebase Auth",
      "JWT",
      "AWS",
      "Sequelize",
      "Redis",
    ],
    role: "Backend Developer",
    duration: "Mar 2023 – Sep 2023",
    icon: "💪",
    image: "/projects/clasy.png",
    link: "https://clasyapp.com",
    highlights: [
      "Fitness class discovery with smart search & filtering",
      "Reviews and ratings system for classes and trainers",
      "Community engagement features for fitness enthusiasts",
      "Scalable database architecture for growing user base",
      "Integrated notification and communication services",
    ],
  },
  {
    id: "gm10",
    title: "GM10",
    shortDescription:
      "A collectibles social marketplace enabling collectors to buy, sell, and trade collectibles with secure payments and automated customer engagement.",
    fullDescription:
      "GM10 is a collectibles social marketplace designed for collectors to discover, buy, sell, and trade collectibles through a secure and user-friendly platform. Built scalable backend services for marketplace transactions, payment processing, user management, and automated email marketing workflows. Integrated Stripe for secure payments and Mailchimp for customer engagement, supporting a growing community of 2,000+ active collectors.",
    technologies: [
      "Node.js",
      "Express.js",
      "MySQL",
      "Serverless-Express",
      "Stripe",
      "Mailchimp",
      "REST APIs",
      "AWS",
    ],
    role: "Backend Developer",
    duration: "Feb 2023 – Jul 2023",
    icon: "🃏",
    image: "/projects/gm10.png",
    link: "https://www.thegm10.com",
    highlights: [
      "Built secure marketplace transaction system for buying and selling collectibles",
      "Integrated Stripe for seamless online payment processing",
      "Automated customer engagement with Mailchimp email workflows",
      "Developed scalable REST APIs using Node.js and Serverless-Express",
      "Supported a community of 2,000+ active collectors with reliable backend services",
    ],
  },
  {
    id: "sportconn",
    title: "Sport-Conn",
    shortDescription:
      "A sports networking platform connecting athletes, coaches, and industry professionals with scalable APIs, analytics, and high-performance backend services.",
    fullDescription:
      "Sport-Conn is a sports industry platform that connects athletes, coaches, clubs, recruiters, and sports professionals through a centralized networking ecosystem. Developed scalable REST APIs, optimized data aggregation for analytics and reporting, and implemented Redis caching to improve application performance. The platform supports over 5,000 registered professionals with reliable, high-performance backend infrastructure.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "AWS",
      "REST APIs",
    ],
    role: "Backend Developer",
    duration: "Jul 2023 – Dec 2023",
    icon: "🏅",
    image: "/projects/sportconn.png",
    link: "https://www.sportconn.com/",
    highlights: [
      "Built scalable REST APIs supporting 5,000+ registered sports professionals",
      "Developed MongoDB aggregation pipelines for analytics and reporting",
      "Reduced API response time by 20% using Redis caching on high-frequency endpoints",
      "Designed scalable backend architecture for high-performance data processing",
      "Deployed and maintained backend services on AWS infrastructure",
    ],
  },
  {
    id: "fvrdtv",
    title: "FVRD TV",
    shortDescription:
      "A next-generation streaming platform for creators, entrepreneurs, athletes, and gamers with live streaming, VOD, and content approval workflows.",
    fullDescription:
      "FVRD TV is a next-generation streaming platform designed for creators, entrepreneurs, athletes, gamers, trainers, artists, and small businesses. The platform offers live streaming, on-demand content, and creator onboarding with content approval workflows. Built creator content upload workflows, user management services, and integrated cloud storage with subscription-ready architecture.",
    technologies: [
      "Node.js",
      "AWS S3",
      "Lambda",
      "API Gateway",
      "Firebase Auth",
      "JWT",
      "MySQL",
      "Sequelize",
    ],
    role: "Backend Developer",
    duration: "2024",
    icon: "🎬",
    image: "/projects/fvrdtv.png",
    link: "https://www.fvrdtv.com",
    highlights: [
      "Live streaming and video-on-demand infrastructure",
      "Creator onboarding with content approval workflow",
      "Media management with AWS S3 cloud storage",
      "Subscription-ready architecture for monetization",
      "Scalable serverless backend with AWS Lambda",
    ],
  },
  {
    id: "lively",
    title: "Lively",
    shortDescription:
      "A social networking and live entertainment platform with real-time chat, livestreaming, virtual gifting, geo-location discovery, and wallet management.",
    fullDescription:
      "Lively is a social networking and live entertainment platform where users can connect with nearby people, create content, livestream, send virtual gifts, earn money, and interact through messaging and live chat. Features include geo-location based discovery, virtual currency management (Cookies), wallet & cash-out system, premium memberships, and in-app purchases.",
    technologies: [
      "Node.js",
      "Express.js",
      "MySQL",
      "Firebase",
      "JWT",
      "Stripe",
      "AWS",
      "Redis",
    ],
    role: "Backend Developer",
    duration: "2024",
    icon: "🎭",
    image: "/projects/lively.png",
    highlights: [
      "Real-time chat and live streaming infrastructure",
      "Geo-location based user discovery system",
      "Virtual gifting with currency management (Cookies)",
      "Wallet & cash-out with Stripe payment integration",
      "Premium memberships and in-app purchase backend",
    ],
  },
  {
    id: "veels",
    title: "Veels – Movies & Shows",
    shortDescription:
      "A movie and TV streaming platform offering web series, movies, TV shows with personalized recommendations and multi-profile support.",
    fullDescription:
      "Veels is a movie and TV streaming platform offering web series, movies, TV shows, and international entertainment with personalized recommendations and multi-profile support. Features include video streaming infrastructure, Picture-in-Picture (PiP) support, kids profile, push notifications, advanced search, and multi-user profile management.",
    technologies: [
      "Node.js",
      "Express.js",
      "AWS",
      "Firebase Auth",
      "JWT",
      "MySQL",
    ],
    role: "Backend Developer",
    duration: "2023",
    icon: "🎥",
    image: "/projects/veels.png",
    highlights: [
      "Video streaming backend with optimized delivery",
      "Personalized recommendation engine",
      "Picture-in-Picture (PiP) support APIs",
      "Multi-user profile management with kids mode",
      "Push notification system for content updates",
    ],
  },
  {
    id: "twe",
    title: "+twe",
    shortDescription:
      "An AI-powered learning, career development, and professional networking platform helping users discover jobs, internships, scholarships, and universities.",
    fullDescription:
      "+twe is an AI-powered learning, career development, and professional networking platform that helps students and professionals discover jobs, internships, scholarships, universities, and educational opportunities while engaging in a social learning community. Features AI-powered recommendations, goal tracking, gamified learning experiences, and premium subscription tiers.",
    technologies: [
      "Node.js",
      "Express.js",
      "MySQL",
      "MongoDB",
      "Redis",
      "OpenAI APIs",
      "Firebase Auth",
      "JWT",
    ],
    role: "Backend Developer",
    duration: "2024",
    icon: "🧠",
    image: "/projects/twe.png",
    link: "https://www.twe.co/",
    highlights: [
      "AI-powered job, scholarship, and university recommendations",
      "Gamified learning with progress tracking and badges",
      "Community networking with professional profiles",
      "Premium subscription management system",
      "Integrated OpenAI for intelligent matching",
    ],
  },
  {
    id: "kickscore",
    title: "KickScore",
    shortDescription:
      "A real-time football and basketball platform with live scores, fixtures, standings, fantasy sports, and sports-related updates from leagues worldwide.",
    fullDescription:
      "KickScore is a real-time football and basketball platform providing live scores, fixtures, standings, statistics, fantasy sports features, and sports-related updates from leagues worldwide. Designed and developed scalable backend microservices, built Fantasy Sports APIs, integrated third-party football data providers, and managed AWS cloud deployment with Lambda functions and API Gateway.",
    technologies: [
      "Node.js",
      "Express.js",
      "MySQL",
      "Redis",
      "AWS Lambda",
      "API Gateway",
      "S3",
      "RDS",
      "Firebase Auth",
      "JWT",
      "RapidAPI",
      "Sequelize",
      "OpenAI APIs",
    ],
    role: "Backend Developer",
    duration: "Oct 2023 – Dec 2024",
    icon: "⚽",
    image: "/projects/kickscore.png",
    link: "https://www.kickscore.ng",
    highlights: [
      "Real-time live scores and match statistics",
      "Fantasy Sports backend with complete API suite",
      "Integrated multiple third-party football data providers",
      "AWS Lambda serverless architecture for scalability",
      "OpenAI-powered sports predictions and insights",
    ],
  },
  {
    id: "looks",
    title: "Looks",
    shortDescription:
      "An on-demand fashion and beauty platform connecting users with beauty professionals through appointment booking and service discovery.",
    fullDescription:
      "Looks is an on-demand fashion and beauty platform that connects users with beauty professionals and service providers through an easy-to-use booking platform. Features include service discovery, appointment booking system, professional profiles with portfolios, reviews & ratings, and integrated payment processing with both Razorpay and Stripe.",
    technologies: [
      "Node.js",
      "Express.js",
      "MySQL",
      "MongoDB",
      "AWS",
      "Firebase Auth",
      "JWT",
      "Razorpay",
      "Stripe",
    ],
    role: "Backend Developer",
    duration: "2023",
    icon: "💅",
    image: "/projects/looks.png",
    highlights: [
      "Service discovery with location-based search",
      "Appointment booking and scheduling system",
      "Dual payment gateway integration (Razorpay + Stripe)",
      "Professional profiles with portfolio management",
      "Reviews & ratings with verified bookings",
    ],
  },
];
