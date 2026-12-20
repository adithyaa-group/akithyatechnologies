export type Service = { slug: string; title: string; summary: string; description: string; features: string[] };

export const SERVICES: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    summary: "Responsive, fast websites for businesses, institutions and individuals.",
    description:
      "We design and build websites that load quickly, work on phones and desktops, and are easy to keep up to date. Tell us about your audience and what the site must do, and we will propose a clear scope before any work begins.",
    features: ["Responsive layouts for phones, tablets and desktops", "Search-engine friendly structure", "Contact and enquiry forms", "Deployment and hand-over"],
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    summary: "Custom web applications with secure sign-in, dashboards and databases.",
    description:
      "For products and internal tools that need more than a brochure site: user accounts, roles, dashboards, reports and integrations. We build on modern stacks such as React, Node.js and MongoDB, and agree the scope with you first.",
    features: ["User accounts and role-based access", "Dashboards and reporting", "Database design", "API design and integrations", "Testing and deployment"],
  },
  {
    slug: "custom-software-solutions",
    title: "Custom Software Solutions",
    summary: "Software built around how your organisation actually works.",
    description:
      "When off-the-shelf tools do not fit, we build software around your process. We start by understanding the workflow, then agree what to build, in what order, and how it will be handed over.",
    features: ["Requirement discussion and scoping", "Workflow and process automation", "Data import and export", "Documentation and hand-over"],
  },
  {
    slug: "technical-project-development",
    title: "Technical Project Development",
    summary: "Help building technical projects from idea to working result.",
    description:
      "Support for technical projects that need an experienced hand: planning, architecture, implementation and documentation. Share your idea and constraints and we will tell you honestly what is feasible.",
    features: ["Idea and feasibility discussion", "Architecture and planning", "Implementation", "Documentation"],
  },
  {
    slug: "portfolio-development",
    title: "Portfolio Development",
    summary: "Professional portfolio websites for students, freelancers and professionals.",
    description:
      "A portfolio shows your work better than a CV can. We build clean, fast portfolio sites that present your projects, skills and contact details clearly.",
    features: ["Personal portfolio websites", "Project showcase pages", "Responsive design", "Guidance on presenting your work"],
  },
  {
    slug: "technical-freelancing-solutions",
    title: "Technical Freelancing Solutions",
    summary: "Flexible technical help for short tasks and defined pieces of work.",
    description:
      "Need a feature added, a bug fixed, or a defined piece of technical work done? Describe the task and we will confirm scope and timelines before starting.",
    features: ["Defined, scoped tasks", "Bug fixing and improvements", "Feature development", "Clear communication on scope and timelines"],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
