import type { EnquiryType } from "./enquiry-types";

export type AreaSlug = "crt-placement-preparation" | "technical-training" | "mini-project-mentorship" | "major-project-mentorship" | "career-readiness";

export type EducationArea = {
  slug: AreaSlug;
  title: string;
  type: EnquiryType;
  text: string;
  intro: string[];
  points: string[];
};

export const EDUCATION_AREAS: EducationArea[] = [
  {
    slug: "crt-placement-preparation",
    title: "CRT and Placement Preparation",
    type: "CRT and Placement Preparation",
    text: "Campus recruitment training that builds what hiring processes test: Java and Python programming, aptitude, communication and interview readiness.",
    intro: [
      "Campus Recruitment Training (CRT) prepares students for the written tests, technical rounds and interviews used in campus and entry-level hiring. We combine short, focused 30-day courses with Java and Python training, and add communication and aptitude training so candidates are ready for every round.",
      "Below are the short technical courses, the Java and Python programs, and our communication and aptitude training. Use the form to tell us your college, batch size or goals and we will reply with the right combination.",
    ],
    points: ["30-day focused technical courses", "Java and Python programs", "Communication and aptitude training"],
  },
  {
    slug: "technical-training",
    title: "Technical Training",
    type: "Programming and Technical Training",
    text: "Structured courses from beginner to advanced across web development, Java, Python, databases, DevOps and cloud, data analytics and AI and machine learning.",
    intro: [
      "Our technical training covers the full course catalogue: 365-day flagship programs for job-ready depth, and 30 and 45-day short courses for a specific skill. Every course has its own page with curriculum, tools and outcomes.",
      "Communication and aptitude training is offered alongside the technical courses. Choose a course below, or use the form to ask us which path suits you.",
    ],
    points: ["Full course catalogue", "365-day flagship and short courses", "Communication and aptitude training"],
  },
  {
    slug: "mini-project-mentorship",
    title: "Mini Project Mentorship",
    type: "Mini Project Mentorship",
    text: "50 guided mini projects for each of CSE and its specializations, each with a complete pipeline.",
    intro: [
      "A mini project is a smaller academic project that shows you can plan, build and explain a working application. We mentor you through choosing a topic, planning, building, testing and documenting it.",
      "The topics below give you 50 mini projects for each specialization: CSE, AI and ML, AI and DS, Data Science, IT, Cyber Security, IoT and Cloud Computing. Each lists its full pipeline and uses technologies widely used in industry. Pick one or bring your own idea.",
    ],
    points: ["50 mini projects for each specialization", "End-to-end pipelines", "Planning, build and documentation guidance"],
  },
  {
    slug: "major-project-mentorship",
    title: "Major Project Mentorship",
    type: "Major Project Mentorship",
    text: "50 guided major projects for each of CSE and its specializations, with production-style architecture and a complete pipeline.",
    intro: [
      "A major project is a larger, final-year project that goes deeper in design, implementation and evaluation. We mentor you through architecture, implementation, testing, documentation and presentation.",
      "The topics below give you 50 major projects for each specialization: CSE, AI and ML, AI and DS, Data Science, IT, Cyber Security, IoT and Cloud Computing. Each lists its full pipeline and uses technologies widely used in industry. Pick one or bring your own idea.",
    ],
    points: ["50 major projects for each specialization", "Architecture and design review", "Testing, deployment and documentation"],
  },
  {
    slug: "career-readiness",
    title: "Career Readiness",
    type: "Career Readiness",
    text: "Freelancing and digital skills courses, plus resume building, portfolio development and interview training.",
    intro: [
      "Career readiness is about presenting yourself well and having a way to earn from your skills. We offer freelancing and digital skills courses, and support with your resume, your portfolio and interview practice.",
      "Pick from the courses and programs below, or use the form to tell us where you are in your career.",
    ],
    points: ["Freelancing and digital skills courses", "Resume and portfolio", "Interview training"],
  },
];

export const getArea = (slug: string) => EDUCATION_AREAS.find((a) => a.slug === slug);

export type Extra = { slug: string; title: string; text: string; topics: string[] };

export const COMMUNICATION_APTITUDE: Extra[] = [
  {
    slug: "communication-skills-training",
    title: "Communication Skills Training",
    text: "Spoken and written communication for interviews and the workplace.",
    topics: ["Spoken English practice", "Group discussion and presentations", "Professional emails and writing"],
  },
  {
    slug: "aptitude-training",
    title: "Aptitude Training",
    text: "Quantitative, logical and verbal aptitude for placement tests.",
    topics: ["Quantitative aptitude", "Logical reasoning", "Verbal ability and timed practice tests"],
  },
];

export const CAREER_EXTRAS: Extra[] = [
  {
    slug: "resume-building",
    title: "Resume Building",
    text: "A clear, honest resume that shows your skills and projects well.",
    topics: ["Structure and content", "Describing projects and skills", "Tailoring a resume to a role"],
  },
  {
    slug: "portfolio-development",
    title: "Portfolio Development",
    text: "A portfolio website that presents your projects and contact details.",
    topics: ["Choosing what to show", "Project write-ups", "Publishing your site"],
  },
  {
    slug: "interview-training",
    title: "Interview Training",
    text: "Practice for technical and HR interviews with feedback.",
    topics: ["Technical interview practice", "HR and behavioural questions", "Feedback and improvement"],
  },
];
