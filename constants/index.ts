import { FaYoutube, FaFacebook } from "react-icons/fa";
import {
  RxDiscordLogo,
  RxGithubLogo,
  RxInstagramLogo,
  RxTwitterLogo,
  RxLinkedinLogo,
} from "react-icons/rx";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { MdEmail, MdPhone } from "react-icons/md";

export const SKILL_DATA = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React Query",
    image: "reactquery.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Framer Motion",
    image: "framer.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Stripe",
    image: "stripe.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
] as const;

// export const SOCIALS = [
//   {
//     name: "Instagram",
//     icon: RxInstagramLogo,
//     link: "https://instagram.com",
//   },
//   {
//     name: "Facebook",
//     icon: FaFacebook,
//     link: "https://facebook.com",
//   },
//   {
//     name: "Twitter",
//     icon: RxTwitterLogo,
//     link: "https://x.com/_sanidhyy",
//   },
// ] as const;
export const SOCIALS = [
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    link: "https://linkedin.com/in/sujan-v",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    link: "https://github.com/Sujan-V",
  },
  {
    name: "LeetCode",
    icon: SiLeetcode,
    link: "https://leetcode.com/u/Sujan_Heart_Full/",
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Material UI",
    image: "mui.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React Query",
    image: "reactquery.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 80,
    height: 80,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Express.js",
    image: "express.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Firebase",
    image: "firebase.png",
    width: 55,
    height: 55,
  },
  {
    skill_name: "PostgreSQL",
    image: "postgresql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Prisma",
    image: "prisma.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Graphql",
    image: "graphql.png",
    width: 80,
    height: 80,
  },
] as const;

export const FULLSTACK_SKILL = [
  {
    skill_name: "React Native",
    image: "reactnative.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Tauri",
    image: "tauri.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Docker",
    image: "docker.png",
    width: 70,
    height: 70,
  },

  {
    skill_name: "Figma",
    image: "figma.png",
    width: 50,
    height: 50,
  },
] as const;

export const OTHER_SKILL = [
  {
    skill_name: "Go",
    image: "go.png",
    width: 60,
    height: 60,
  },
] as const;

// export const PROJECTS = [
//   {
//     title: "Modern Next.js 14 Portfolio",
//     description:
//       'Embark on a journey through my professional evolution with the "Modern Next.js Portfolio" - a dynamic showcase of my skills, experiences, and passion for web development. Crafted with precision and powered by Next.js, this portfolio is more than just a static display; it\'s an immersive experience that reflects the cutting edge of modern web technologies.',
//     image: "/projects/project-1.png",
//     link: "https://example.com",
//   },
//   {
//     title: "Interactive Cards Portfolio",
//     description:
//       'Step into the extraordinary world of my professional journey through the "Interactive Cards Portfolio" - an innovative and visually captivating platform that redefines the traditional portfolio experience. Ditching the conventional static layout, this portfolio leverages interactive cards to showcase my skills, projects, and personality in an engaging and dynamic manner.',
//     image: "/projects/project-2.png",
//     link: "https://example.com",
//   },
//   {
//     title: "Space Themed Website",
//     description:
//       'Embark on an interstellar journey with my "Space Themed Website", a mesmerizing space-themed website that invites you to explore the cosmic wonders beyond our world. Immerse yourself in an awe-inspiring digital experience that blends cutting-edge design with the mysteries of the universe.',
//     image: "/projects/project-3.png",
//     link: "https://example.com",
//   },
// ] as const;

export const PROJECTS = [
  {
    title: "Food Delivery System",
    description:
      "A full-stack food delivery platform with real-time order tracking, secure payments, and an admin dashboard for managing users, restaurants, and analytics.",
    image: "/projects/food.png",
    tech: ["React", "Node.js", "Express", "MongoDB", "Stripe", "WebSockets"],
    link: "https://github.com/Sujan-V/Food-Delivery",
  },
  {
    title: "Age & Gender Detection",
    description:
      "Developed a deep learning-based computer vision system to predict age and gender from images using CNN and OpenCV with real-time detection capability.",
    image: "/projects/age_gender.png",
    tech: ["Python", "OpenCV", "CNN", "Deep Learning"],
    link: "https://github.com/Sujan-V/Age-and-Gender-Detection",
  },
  {
    title: "Stock Forecast Prediction",
    description:
      "Built a machine learning model to predict stock price trends using historical data and time-series analysis techniques.",
    image: "/projects/stock.png",
    tech: ["Python", "Machine Learning", "Pandas", "NumPy"],
    link: "https://github.com/Sujan-V/Stock-Forecast-Project",
  },
  {
    title: "Resume Analyzer",
    description:
      "AI-powered system that analyzes resumes, extracts skills, and provides insights to improve job matching and ATS optimization.",
    image: "/projects/resume.png",
    tech: ["Python", "NLP", "Machine Learning"],
    link: "https://github.com/Sujan-V/Resume-Analyser",
  },
  {
    title: "Employee Management System",
    description:
      "Backend system built using Spring Boot to manage employee data with REST APIs, authentication, and PostgreSQL integration.",
    image: "/projects/ems.png",
    tech: ["Spring Boot", "Java", "PostgreSQL", "Hibernate"],
    link: "https://github.com/Sujan-V/Employee-Management-System-Backend",
  },
  {
    title: "3D Portfolio Website",
    description:
      "Interactive developer portfolio with 3D animations, smooth transitions, and modern UI built using Next.js and Three.js.",
    image: "/projects/portfolio.png",
    tech: ["Next.js", "Three.js", "Framer Motion", "Tailwind"],
    link: "https://github.com/Sujan-V/3D-Portfolio",
  },
  {
    title: "Weather App",
    description:
      "Responsive React application that fetches real-time weather data using APIs and displays dynamic forecasts with a clean UI.",
    image: "/projects/weather.png",
    tech: ["React", "API", "CSS"],
    link: "https://github.com/Sujan-V/weather-app-react",
  },
  {
    title: "Digit Prediction",
    description:
      "Machine learning model that recognizes handwritten digits using classification algorithms and image processing techniques.",
    image: "/projects/digit.png",
    tech: ["Python", "Machine Learning", "NumPy"],
    link: "https://github.com/Sujan-V/Digit-Prediction-Project",
  },
  {
    title: "QR Code Generator",
    description:
      "Web-based tool that generates QR codes instantly from user input with customizable size and format options.",
    image: "/projects/qr.png",
    tech: ["JavaScript", "HTML", "CSS"],
    link: "https://github.com/Sujan-V/QR-Code-Generator",
  },
  {
    title: "IBM Qiskit Foundations",
    description:
      "Explored quantum computing concepts by implementing quantum circuits and algorithms using IBM Qiskit.",
    image: "/projects/quantum.png",
    tech: ["Python", "Qiskit", "Quantum Computing"],
    link: "https://github.com/Sujan-V/IBM-Qiskit-Foundations",
  },
] as const;
// export const FOOTER_DATA = [
//   {
//     title: "Community",
//     data: [
//       {
//         name: "YouTube",
//         icon: FaYoutube,
//         link: "https://youtube.com",
//       },
//       {
//         name: "GitHub",
//         icon: RxGithubLogo,
//         link: "https://github.com",
//       },
//       {
//         name: "Discord",
//         icon: RxDiscordLogo,
//         link: "https://discord.com",
//       },
//     ],
//   },
//   {
//     title: "Social Media",
//     data: [
//       {
//         name: "Instagram",
//         icon: RxInstagramLogo,
//         link: "https://instagram.com",
//       },
//       {
//         name: "Twitter",
//         icon: RxTwitterLogo,
//         link: "https://x.com/_sanidhyy",
//       },
//       {
//         name: "Linkedin",
//         icon: RxLinkedinLogo,
//         link: "https://linkedin.com",
//       },
//     ],
//   },
//   {
//     title: "About",
//     data: [
//       {
//         name: "Become Sponsor",
//         icon: null,
//         link: "https://youtube.com",
//       },
//       {
//         name: "Learning about me",
//         icon: null,
//         link: "https://example.com",
//       },
//       {
//         name: "Contact Me",
//         icon: null,
//         link: "mailto:contact@example.com",
//       },
//     ],
//   },
// ] as const;

export const FOOTER_DATA = [
  {
    title: "Social Media",
    data: [
      {
        name: "Sujan V",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/sujan-v/",
      },
      {
        name: "Sujan-V",
        icon: RxGithubLogo,
        link: "https://github.com/Sujan-V",
      },
      {
        name: "Sujan",
        icon: FaFacebook,
        link: "https://www.facebook.com/profile.php?id=100087207224187",
      },
      {
        name: "sujanv05@gmail.com",
        icon: MdEmail,
        link: "mailto:sujanv05@gmail.com",
      },


    ],
  },
  {
    title: "Quick Links",
    data: [
      {
        name: "About Me",
        icon: null,
        link: "#about-me",
      },
      {
        name: "Skills",
        icon: null,
        link: "#skills",
      },
      {
        name: "Projects",
        icon: null,
        link: "#projects",
      },
      {
        name: "Experience",
        icon: null,
        link: "#experience",
      },
    ],
  }
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Projects",
    link: "#projects",
  },
  {
    title: "Experience",
    link: "#experience"
  },
  {
    title: "Certifications",
    link: "#certifications"
  },
  {
    title: "Contact",
    link: "#contact"
  },
] as const;

// export const LINKS = {
//   sourceCode: "https://github.com/sanidhyy/space-portfolio",
// };
