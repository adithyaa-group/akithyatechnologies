export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  details: string[];
  audience: string[];
  features: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    summary: "Responsive, fast websites for businesses, institutions and individuals.",
    description:
      "We design and build websites that load quickly, work on phones and desktops, and are easy to keep up to date. Tell us about your audience and what the site must do, and we will propose a clear scope before any work begins.",
    details: ["A good website answers three questions quickly: who you are, what you offer and how to reach you. We plan the pages and content with you, design a clean layout that works on any screen, and build it so pages load quickly.", "Before launch we test the site on phones, tablets and desktops, set up the contact form so enquiries reach you, and deploy it. We then hand it over with notes on how to keep it up to date."],
    audience: ["Small businesses and start-ups that need an online presence", "Colleges, institutions and training centres", "Professionals and individuals who want a personal site"],
    features: ["Responsive layouts for phones, tablets and desktops", "Search-engine friendly structure", "Contact and enquiry forms", "Deployment and hand-over"],
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    summary: "Custom web applications with secure sign-in, dashboards and databases.",
    description:
      "For products and internal tools that need more than a brochure site: user accounts, roles, dashboards, reports and integrations. We build on modern stacks such as React, Node.js and MongoDB, and agree the scope with you first.",
    details: ["A web application lets people sign in, work with their own data and see results in dashboards or reports. We design the screens, the database and the server side together so they fit one another.", "We build with modern tools such as React, Node.js and MongoDB, test the important journeys, and deploy the finished application. Scope is agreed in writing before work starts."],
    audience: ["Businesses that need an internal tool or customer portal", "Start-ups building a first product", "Institutions that need to manage records, applications or reports online"],
    features: ["User accounts and role-based access", "Dashboards and reporting", "Database design", "API design and integrations", "Testing and deployment"],
  },
  {
    slug: "custom-software-solutions",
    title: "Custom Software Solutions",
    summary: "Software built around how your organisation actually works.",
    description:
      "When off-the-shelf tools do not fit, we build software around your process. We start by understanding the workflow, then agree what to build, in what order, and how it will be handed over.",
    details: ["Some work does not fit off-the-shelf software. We begin by understanding how your team actually works today, then agree what to build first and what can wait.", "Delivery is in stages so you can see progress and give feedback. We document what we build and hand it over so you are not dependent on us to use it."],
    audience: ["Organisations with a repeated manual process", "Teams moving from spreadsheets to a proper system", "Businesses with data that needs to be imported, cleaned or reported"],
    features: ["Requirement discussion and scoping", "Workflow and process automation", "Data import and export", "Documentation and hand-over"],
  },
  {
    slug: "technical-project-development",
    title: "Technical Project Development",
    summary: "Help building technical projects from idea to working result.",
    description:
      "Support for technical projects that need an experienced hand: planning, architecture, implementation and documentation. Share your idea and constraints and we will tell you honestly what is feasible.",
    details: ["If you have a technical idea and are not sure how to turn it into a working result, we help with each step: checking feasibility, choosing the architecture, building it and documenting it.", "We tell you plainly what is realistic within your constraints, so you can decide before committing time and effort."],
    audience: ["Students and teams with a project to complete", "Founders testing a technical idea", "Organisations that need a prototype or proof of concept"],
    features: ["Idea and feasibility discussion", "Architecture and planning", "Implementation", "Documentation"],
  },
  {
    slug: "portfolio-development",
    title: "Portfolio Development",
    summary: "Professional portfolio websites for students, freelancers and professionals.",
    description:
      "A portfolio shows your work better than a CV can. We build clean, fast portfolio sites that present your projects, skills and contact details clearly.",
    details: ["A portfolio lets employers and clients see what you have actually built. We create a clear, fast site that presents your projects, skills and contact details in a way that is easy to scan.", "We also guide you on how to describe your work so that a visitor understands it within a few seconds."],
    audience: ["Students and fresh graduates preparing for placements", "Freelancers who want to show their work", "Professionals changing roles or starting to freelance"],
    features: ["Personal portfolio websites", "Project showcase pages", "Responsive design", "Guidance on presenting your work"],
  },
  {
    slug: "technical-freelancing-solutions",
    title: "Technical Freelancing Solutions",
    summary: "Flexible technical help for short tasks and defined pieces of work.",
    description:
      "Need a feature added, a bug fixed, or a defined piece of technical work done? Describe the task and we will confirm scope and timelines before starting.",
    details: ["Not every need is a full project. If you need a feature added, a bug fixed or a defined task finished, describe it and we will confirm the scope and timeline before we start.", "Because the work is limited and clearly defined, you always know what is included and when to expect it."],
    audience: ["Businesses with a short technical task", "Teams that need extra hands for a defined piece of work", "Individuals who need a fix or an improvement to an existing site or app"],
    features: ["Defined, scoped tasks", "Bug fixing and improvements", "Feature development", "Clear communication on scope and timelines"],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
