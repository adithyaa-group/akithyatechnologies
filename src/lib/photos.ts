const BASE = "https://images.unsplash.com";

const url = (id: string, width = 800) => `${BASE}/photo-${id}?auto=format&fit=crop&w=${width}&q=70`;

type Photo = { id: string; alt: string };

const SERVICE_PHOTOS: Record<string, Photo> = {
  "website-development": { id: "1547658719-da2b51169166", alt: "Website design shown on a desktop monitor" },
  "web-application-development": { id: "1484417894907-623942c8ee29", alt: "Application code open on a laptop" },
  "custom-software-solutions": { id: "1498050108023-c5249f4df085", alt: "Laptop with code on a busy developer desk" },
  "technical-project-development": { id: "1522071820081-009f0129c71c", alt: "A team working together around laptops" },
  "portfolio-development": { id: "1618477388954-7852f32655ec", alt: "Person typing code on a laptop beside a plant and mug" },
  "technical-freelancing-solutions": { id: "1575089976121-8ed7b2a54265", alt: "Freelancer working on a laptop" },
};

const COURSE_PHOTOS: Record<string, Photo> = {
  "mern-stack": { id: "1619410283995-43d9134e7656", alt: "React source code in an editor" },
  "python-full-stack": { id: "1555066931-4365d14bab8c", alt: "Programming code on a laptop screen" },
  "combined-ai-ml": { id: "1518770660439-4636190af475", alt: "Close-up of a circuit board" },
  "artificial-intelligence": { id: "1620712943543-bcc4688e7485", alt: "Small robot on a table" },
  "machine-learning": { id: "1557562645-4eee56b29bc1", alt: "Source code on a screen" },
  "java-full-stack": { id: "1461749280684-dccba630e2f6", alt: "Monitor showing Java code" },
  "devops-engineering": { id: "1584169417032-d34e8d805e8b", alt: "Server room aisle with equipment racks" },
  "data-analytics": { id: "1551288049-bebda4e38f71", alt: "Performance analytics graphs on a laptop" },
};

const DOMAIN_PHOTOS: Record<string, Photo> = {
  "web-development": { id: "1542831371-29b0f74f9713", alt: "Lines of HTML code" },
  programming: { id: "1607799279861-4dd421887fb3", alt: "Colourful code on a laptop screen" },
  java: { id: "1629904853893-c2c8981a1dc5", alt: "Two people working on code at monitors" },
  python: { id: "1549692520-acc6669e2f0c", alt: "Person coding at a workspace" },
  database: { id: "1695668548342-c0c1ad479aee", alt: "Rack of servers in a server room" },
  systems: { id: "1515630278258-407f66498911", alt: "Computer motherboard close-up" },
  "devops-cloud": { id: "1558494949-ef010cbdcc31", alt: "Network cables in a data centre" },
  "data-analytics": { id: "1591696205602-2f950c417cb9", alt: "Chart displayed on a laptop screen" },
  "ai-ml": { id: "1737644467636-6b0053476bb2", alt: "White robot against a dark background" },
  "freelancing-digital-skills": { id: "1523800503107-5bc3ba2a6f81", alt: "Laptop on a desk" },
};

const pick = (map: Record<string, Photo>, key: string, width?: number) => {
  const photo = map[key];
  return photo ? { src: url(photo.id, width), alt: photo.alt } : null;
};

export const servicePhoto = (slug: string, width?: number) => pick(SERVICE_PHOTOS, slug, width);
export const coursePhoto = (slug: string) => pick(COURSE_PHOTOS, slug);
export const domainPhoto = (slug: string) => pick(DOMAIN_PHOTOS, slug, 600);
