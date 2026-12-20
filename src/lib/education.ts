import type { EnquiryType } from "./enquiry-types";

export type EducationArea = {
  id: string;
  title: string;
  type: EnquiryType;
  text: string;
  points: string[];
  link?: { href: string; label: string };
};

export const EDUCATION_AREAS: EducationArea[] = [
  {
    id: "crt",
    title: "CRT and Placement Preparation",
    type: "CRT and Placement Preparation",
    text: "Campus recruitment training that builds the skills hiring processes test: programming and problem solving, aptitude, communication and interview readiness.",
    points: ["Programming and problem-solving practice", "Aptitude and reasoning", "Communication and interview preparation"],
  },
  {
    id: "training",
    title: "Technical Training",
    type: "Programming and Technical Training",
    text: "Structured courses from beginner to advanced across web development, Java, Python, databases, DevOps and cloud, data analytics and AI and machine learning.",
    points: ["365-day flagship programs and 30 and 45-day short courses", "Curriculum, tools and outcomes on every course page", "Search and filter the full catalogue"],
    link: { href: "/courses", label: "Browse the catalogue" },
  },
  {
    id: "mini-project",
    title: "Mini Project Mentorship",
    type: "Mini Project Mentorship",
    text: "Guidance for smaller academic and learning projects: choosing a topic, planning, building and documenting.",
    points: ["Topic selection and planning", "Build guidance", "Documentation support"],
  },
  {
    id: "major-project",
    title: "Major Project Mentorship",
    type: "Major Project Mentorship",
    text: "Guidance for final-year and larger projects, from architecture and implementation through to testing, documentation and presentation.",
    points: ["Architecture and design review", "Implementation guidance", "Testing, documentation and presentation"],
  },
  {
    id: "career-readiness",
    title: "Career Readiness",
    type: "General Enquiry",
    text: "Support for presenting yourself professionally: building a portfolio, shaping your profile and understanding how to approach freelancing and your first role.",
    points: ["Portfolio guidance", "Profile and project presentation", "Freelancing and digital skills"],
    link: { href: "/services/portfolio-development", label: "See portfolio development" },
  },
];
