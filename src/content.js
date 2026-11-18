export const profile = {
  name: "Het Patel",
  email: "hetjpatel25@gmail.com",
  github: "https://github.com/TITANXHET",
  location: "Hamilton, Ontario",
};

export const pages = {
  home: {
    path: "/",
    title: "Het Patel | ECE Student & Technology Enthusiast",
    description:
      "Meet Het Patel, an Early Childhood Education student at Mohawk College in Hamilton, Ontario, with a background in IT and a love of learning, creativity, and technology.",
  },
  about: {
    path: "/about",
    title: "About Het | Education, Experience & Interests",
    description:
      "Get to know Het Patel: Early Childhood Education at Mohawk College, an Information Technology diploma, teaching experience, skills, and training.",
  },
  contact: {
    path: "/contact",
    title: "Contact Het Patel | Let's Connect",
    description:
      "Get in touch with Het Patel in Hamilton, Ontario, about early childhood education, opportunities, technology, or a creative idea.",
  },
  "not-found": {
    path: "/404",
    title: "Page not found | Het Patel",
    description: "Find your way back to Het Patel's portfolio.",
  },
};

export function pageFromPath(path) {
  const clean = path.replace(/\/+$/, "").replace(/\.html$/, "") || "/";
  return (
    Object.keys(pages).find((key) => pages[key].path === clean) ||
    (clean === "/index" ? "home" : "not-found")
  );
}

export const education = [
  {
    years: "2026 – Present",
    school: "Mohawk College",
    title: "Early Childhood Education",
    detail: "Diploma · In progress",
    description:
      "Learning to support children's social, emotional, and cognitive development through caring relationships and engaging learning environments.",
  },
  {
    years: "2020 – 2023",
    school: "Ganpat University",
    title: "Information Technology",
    detail: "Diploma",
    description:
      "A foundation in technology that continues to shape my interest in web development, problem-solving, and creative digital tools.",
  },
];

export const experience = [
  {
    years: "2024 – Present",
    place: "Pioneer Gas Station",
    title: "Night Shift Cashier",
    description:
      "Providing friendly customer service, handling cash and POS transactions, and keeping the store clean and organized. Working independently has strengthened my reliability and ability to resolve concerns calmly.",
    tags: ["Communication", "Responsibility", "Problem-solving"],
  },
  {
    years: "2023 – 2024",
    place: "Shree Hari Education · India",
    title: "English Teacher (IELTS)",
    description:
      "Supported language development through interactive activities and speaking and listening practice. Adapted teaching to different learning needs while encouraging confidence, participation, and respectful interactions.",
    tags: ["Teaching", "Adaptability", "Relationship-building"],
  },
];

export const strengths = [
  "Communication & interpersonal skills",
  "Teamwork & collaboration",
  "Classroom organization",
  "Time management & reliability",
  "Observation & attention to detail",
  "Problem-solving & adaptability",
];
export const certificates = [
  "First Aid & CPR",
  "Fire Safety Awareness",
  "WHMIS",
  "AODA",
  "Workplace Violence & Harassment Prevention",
  "Smart Serve",
];
