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
    fullDescription: `StreamingCity is a high-performance, cross-platform sports live streaming platform that enables users to watch live sporting events seamlessly across web, desktop, and mobile devices. Designed to provide an uninterrupted viewing experience, the platform supports multi-stream viewing, allowing users to watch up to four live matches simultaneously without requiring account registration or authentication. Its responsive interface automatically adapts to different screen sizes, ensuring a consistent experience across all devices.

The platform is optimized for fast content delivery and low-latency streaming, enabling users to enjoy live sports with minimal buffering. It features real-time score overlays, match information, and an intuitive viewing interface that helps fans stay updated while following multiple games at once. By leveraging a scalable streaming architecture, StreamingCity efficiently handles concurrent viewers and delivers reliable performance during high-traffic live events.

With a focus on accessibility, speed, and user experience, StreamingCity simplifies how sports enthusiasts discover and watch live matches. The combination of responsive design, multi-device compatibility, high-performance content delivery, and real-time match updates provides an engaging viewing experience, making it an ideal platform for fans who want to stay connected to their favorite sporting events anytime, anywhere.`,
    technologies: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MySQL",
      "Sequelize ORM",
      "JWT Authentication",
      "AWS EC2",
      "PM2",
      "Redis",
      "OneSignal",
      "SendGrid",
    ],
    role: "Backend Developer",
    duration: "Oct 2022 – Feb 2023",
    icon: "📺",
    image: "/projects/streamingcity.png",
    link: "https://streamingcity.kr",
    highlights: [
      "Enabled multi-stream live sports viewing with support for up to 4 concurrent matches.",
      "Built a responsive cross-platform experience for Web, Desktop, and Mobile devices.",
      "Delivered authentication-free streaming for instant, frictionless user access.",
      "Optimized backend APIs for low-latency performance and high request throughput.",
      "Integrated third-party streaming providers for reliable live content delivery.",
      "Implemented real-time score overlays and live match updates during streaming.",
      "Designed a scalable streaming architecture to support high concurrent user traffic.",
      "Enhanced content delivery to minimize buffering and ensure smooth playback.",
    ],
  },
  {
    id: "clasy",
    title: "Clasy – The Health App",
    shortDescription:
      "A health and fitness platform for discovering fitness classes, connecting with trainers, and building a healthy lifestyle through community engagement.",
    fullDescription: `Clasy is a social fitness discovery platform that helps people find, track, and share the best workout classes. Whether you're searching for yoga, HIIT, cycling, strength training, or any other fitness experience, Clasy makes discovering the right class simple, personalized, and community-driven.

Instead of relying on random reviews, Clasy lets you rate and review the classes you've attended, create a personalized list of workouts you want to try, and receive recommendations based on your preferences, activity, and trusted feedback from friends and the fitness community.

Our platform is built to make every fitness decision easier. Follow friends, explore trending classes, share your experiences, and discover new studios with confidence. By combining personal tracking, authentic reviews, and social recommendations, Clasy transforms the way people discover and enjoy fitness.`,
    technologies: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MySQL",
      "Sequelize ORM",
      "Firebase Authentication",
      "Firebase Cloud Messaging (FCM)",
      "AWS Lambda",
      "AWS S3",
      "AWS Amplify",
      "Google Places API",
    ],
    role: "Backend Developer",
    duration: "Mar 2023 – Sep 2023",
    icon: "💪",
    image: "/projects/clasy.png",
    link: "https://clasyapp.com",
    highlights: [
      "Rate & Review Classes – Record your experiences, rate workout classes, and build your personal fitness history.",
      "Save Classes for Later – Create your own wishlist of classes and studios to explore when you're ready.",
      "Connect with Friends – Follow other fitness enthusiasts, exchange recommendations, and stay motivated together.",
      "Get Personalized Recommendations – Discover classes tailored to your interests, past ratings, location, and community activity.",
      "Explore with Confidence – Find highly rated fitness experiences backed by real reviews from people you trust.",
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
    fullDescription: `Sport-Conn is a comprehensive sports networking and talent management platform that connects athletes, coaches, clubs, recruiters, academies, scouts, and sports professionals through a centralized digital ecosystem. The platform enables users to build professional profiles, discover opportunities, expand their network, and collaborate within the sports industry through an intuitive and scalable web application.

Built with a scalable backend architecture, Sport-Conn provides high-performance RESTful APIs to power user management, networking features, analytics, and data-driven insights. The platform includes optimized data aggregation for dashboards and reporting, intelligent search capabilities, and Redis-powered caching to reduce database load and improve API response times. Designed to support thousands of active users, the application delivers reliable performance, efficient data processing, and a seamless user experience while handling high volumes of concurrent requests. With a focus on scalability, performance optimization, and maintainability, Sport-Conn provides a robust foundation for connecting the global sports community and facilitating professional growth within the industry.`,
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Redis",
      "AWS EC2",
      "RESTful APIs",
      "MongoDB Aggregation Pipeline",
      "JWT Authentication",
      "PM2",
    ],
    role: "Backend Developer",
    duration: "Jul 2023 – Dec 2023",
    icon: "🏅",
    image: "/projects/sportconn.png",
    link: "https://www.sportconn.com/",
    highlights: [
      "Developed scalable RESTful APIs supporting 5,000+ athletes, coaches, recruiters, and sports professionals.",
      "Designed optimized MongoDB aggregation pipelines for analytics, dashboards, and reporting.",
      "Improved API response times by 20% by implementing Redis caching for high-traffic endpoints.",
      "Engineered a scalable backend architecture to support high-performance data processing and concurrent user requests.",
      "Deployed, monitored, and maintained backend services on AWS EC2 for reliable application performance.",
      "Implemented secure JWT-based authentication and role-based access control for multiple user types.",
    ],
  },
  {
    id: "fvrdtv",
    title: "FVRD TV",
    shortDescription:
      "A next-generation streaming platform for creators, entrepreneurs, athletes, and gamers with live streaming, VOD, and content approval workflows.",
    fullDescription: `FVRD TV is a next-generation digital streaming platform that empowers creators, entrepreneurs, athletes, gamers, trainers, artists, and small businesses to publish, manage, and monetize their content. The platform supports both live streaming and on-demand video experiences, providing creators with a seamless way to reach and engage their audiences across multiple devices.

Built with a scalable, cloud-based architecture, FVRD TV streamlines the entire content lifecycle—from creator onboarding and content submission to administrative approval workflows and secure media publishing. The platform includes robust user management services, cloud storage integration for efficient media handling, and a subscription-ready architecture that enables future premium content monetization. Designed for performance, scalability, and ease of use, FVRD TV delivers a reliable streaming experience while simplifying content management for creators and administrators alike.`,
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "JWT Authentication",
      "AWS EC2",
      "AWS S3",
      "Redis",
      "OneSignal",
      "SendGrid",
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
    fullDescription: `Lively is a feature-rich social networking and live entertainment platform that enables users to connect with nearby people, create and share content, host live streams, and engage with their community through real-time interactions. The platform combines social networking, live streaming, creator monetization, and digital payments into a unified ecosystem, providing users with an engaging and interactive experience across mobile devices.

Built with a scalable backend architecture, Lively supports geo-location based user discovery, real-time messaging, live chat, virtual gifting, and an in-app virtual currency system (Cookies) for creator monetization. The platform includes a secure wallet and cash-out system, premium membership subscriptions, in-app purchases, and transaction management to facilitate seamless digital payments. Designed for high performance and scalability, Lively delivers responsive APIs, reliable real-time communication, and secure financial workflows while supporting large volumes of concurrent users and live interactions.`,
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
      "Developed real-time messaging, live chat, and live streaming infrastructure for seamless user engagement.",
      "Implemented geo-location based user discovery with scalable RESTful APIs for social networking and content management.",
      "Built a secure virtual gifting system with in-app currency (Cookies), digital wallet, and cash-out workflows.",
      "Integrated Stripe payment gateway, premium memberships, and in-app purchase workflows for creator monetization.",
      "Optimized backend performance using scalable architecture to support concurrent users, real-time events, and high-volume transactions.",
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
    fullDescription: `+twe is an AI-powered learning, career development, and professional networking platform that helps students and professionals discover jobs, internships, scholarships, universities, and educational opportunities through personalized recommendations and an interactive social learning ecosystem. The platform combines career guidance, AI-driven content discovery, and community engagement to support users throughout their academic and professional journeys.

Built with a scalable backend architecture, +twe leverages AI-powered recommendation systems to deliver personalized career opportunities, learning resources, and educational content based on user interests and goals. The platform includes goal tracking, gamified learning experiences, professional networking, premium subscription plans, and social engagement features to improve user retention and learning outcomes. Designed for high performance and scalability, +twe provides secure RESTful APIs, efficient data processing, and a seamless user experience while supporting large-scale user interactions, personalized recommendations, and content management across web and mobile platforms.`,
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
    fullDescription: `KickScore is a comprehensive sports technology platform that delivers real-time football and basketball scores, live match updates, fixtures, standings, player statistics, fantasy sports features, and sports news from leagues and tournaments worldwide. The platform provides sports enthusiasts with accurate, real-time data, interactive analytics, and an engaging user experience across web and mobile platforms.

Built on a scalable microservices architecture, KickScore powers high-performance RESTful APIs for live scores, fantasy sports, player statistics, and match insights. The platform integrates multiple third-party sports data providers to deliver real-time match events, fixtures, standings, and historical statistics with minimal latency. Cloud-native backend services are deployed on AWS, leveraging Lambda, API Gateway, and S3 to build scalable, serverless APIs capable of handling high traffic during live sporting events. Designed for performance, reliability, and scalability, KickScore delivers fast API responses, efficient data processing, and a seamless experience for thousands of sports fans following live competitions worldwide.`,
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
    fullDescription: `Looks is a modern on-demand fashion and beauty marketplace platform that connects users with trusted beauty professionals through a seamless online booking experience. The platform enables customers to discover salons, hairstylists, makeup artists, barbers, spas, and other beauty service providers, explore professional portfolios, compare verified reviews and ratings, and schedule appointments effortlessly. Designed as a service marketplace, Looks simplifies the process of discovering, booking, and managing beauty services from a single, intuitive platform.

Built with a scalable backend architecture and RESTful APIs, Looks streamlines the complete service booking lifecycle—from service discovery and appointment scheduling to booking management, secure payment processing, and customer engagement. The platform includes professional profiles with portfolios, real-time appointment management, customer reviews and ratings, service categorization, booking history, and integrated payment gateway support through Razorpay and Stripe.

Optimized for performance, scalability, and security, the platform delivers a fast, responsive, and reliable user experience across devices while efficiently handling concurrent bookings and transactions. By combining secure payment integration, intelligent booking workflows, and a user-centric marketplace experience, Looks empowers customers to confidently find and book beauty services while enabling professionals to showcase their expertise, manage appointments, and grow their business online.
`,
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Firebase Authentication",
      "Google Maps API",
      "Razorpay",
      "Stripe",
      "AWS S3",
      "Multer",
    ],
    role: "Backend Developer",
    duration: "2023",
    icon: "💅",
    image: "/projects/looks.png",
    highlights: [
      "Developed a location-based service discovery system with advanced search and filtering.",
      "Built a real-time appointment booking and scheduling system with booking management workflows.",
      "Integrated secure payment gateways using Razorpay and Stripe for seamless online transactions.",
      "Implemented professional profiles with portfolio management and service catalog features.",
      "Designed a verified reviews and ratings system to improve trust and customer engagement.",
      "Developed scalable REST APIs for user management, appointments, and payment processing.",
      "Optimized backend performance for reliable booking, payment, and notification workflows.",
      "Enabled role-based access for customers and beauty professionals with secure authentication.",
    ],
  },
];
