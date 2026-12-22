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

const SPEC_POOLS: Record<string, string[]> = {
  CSE: ["1498050108023-c5249f4df085", "1515879218367-8466d910aaa4", "1555066931-4365d14bab8c", "1619410283995-43d9134e7656", "1484417894907-623942c8ee29", "1542831371-29b0f74f9713", "1607799279861-4dd421887fb3", "1461749280684-dccba630e2f6"],
  "AI & ML": ["1620712943543-bcc4688e7485", "1737644467636-6b0053476bb2", "1557562645-4eee56b29bc1", "1518770660439-4636190af475", "1555664424-778a1e5e1b48", "1614741118887-7a4ee193a5fa", "1593720213428-28a5b9e94613", "1587620962725-abab7fe55159"],
  "AI & DS": ["1551288049-bebda4e38f71", "1526628953301-3e589a6a8b74", "1504868584819-f8e8b4b6d7e3", "1557562645-4eee56b29bc1", "1591696205602-2f950c417cb9", "1534972195531-d756b9bfa9f2"],
  "Data Science": ["1591696205602-2f950c417cb9", "1551288049-bebda4e38f71", "1460925895917-afdab827c52f", "1542744173-05336fcc7ad4", "1526628953301-3e589a6a8b74", "1669023414162-8b0573b9c6b2"],
  IT: ["1522071820081-009f0129c71c", "1629904853893-c2c8981a1dc5", "1629904853716-f0bc54eea481", "1565350897149-38dfafa81d83", "1534972195531-d756b9bfa9f2", "1547658719-da2b51169166"],
  "Cyber Security": ["1558494949-ef010cbdcc31", "1639066648921-82d4500abf1a", "1584169417032-d34e8d805e8b", "1571171637578-41bc2dd41cd2", "1587620962725-abab7fe55159", "1623479322729-28b25c16b011"],
  IoT: ["1562408590-e32931084e23", "1592659762303-90081d34b277", "1515630278258-407f66498911", "1555664424-778a1e5e1b48", "1580584126903-c17d41830450", "1640955785023-1854685dae05"],
  "Cloud Computing": ["1695668548342-c0c1ad479aee", "1584169417032-d34e8d805e8b", "1561233835-f937539b95b9", "1683322499436-f4383dd59f5a", "1639066648921-82d4500abf1a", "1558494949-ef010cbdcc31"],
};

const DOMAIN_POOLS: Record<string, string[]> = {
  "web-development": SPEC_POOLS.CSE,
  programming: ["1607799279861-4dd421887fb3", "1515879218367-8466d910aaa4", "1555066931-4365d14bab8c", "1587620962725-abab7fe55159"],
  java: ["1461749280684-dccba630e2f6", "1629904853893-c2c8981a1dc5", "1484417894907-623942c8ee29"],
  python: ["1549692520-acc6669e2f0c", "1555066931-4365d14bab8c", "1614741118887-7a4ee193a5fa"],
  database: SPEC_POOLS["Cloud Computing"],
  systems: SPEC_POOLS.IoT,
  "devops-cloud": SPEC_POOLS["Cloud Computing"],
  "data-analytics": SPEC_POOLS["Data Science"],
  "ai-ml": SPEC_POOLS["AI & ML"],
  "freelancing-digital-skills": ["1523800503107-5bc3ba2a6f81", "1618477388954-7852f32655ec", "1575089976121-8ed7b2a54265", "1522252234503-e356532cafd5"],
};

const AREA_PHOTOS: Record<string, Photo> = {
  "crt-placement-preparation": { id: "1565350897149-38dfafa81d83", alt: "Students working together on laptops" },
  "technical-training": { id: "1629904853893-c2c8981a1dc5", alt: "Two people working on code at monitors" },
  "mini-project-mentorship": { id: "1549692520-acc6669e2f0c", alt: "Person coding at a workspace" },
  "major-project-mentorship": { id: "1498050108023-c5249f4df085", alt: "Laptop with code on a developer desk" },
  "career-readiness": { id: "1590402494562-4b788beb429e", alt: "Two professionals talking" },
};

const EXTRA_PHOTOS: Record<string, Photo> = {
  "communication-skills-training": { id: "1557734864-c78b6dfef1b1", alt: "People gathered around a table in discussion" },
  "aptitude-training": { id: "1460925895917-afdab827c52f", alt: "Laptop on a glass table" },
  "resume-building": { id: "1546514714-df0ccc50d7bf", alt: "Person working at a table with a computer" },
  "portfolio-development": { id: "1618477388954-7852f32655ec", alt: "Person typing on a laptop beside a plant and mug" },
  "interview-training": { id: "1623652653308-d49d335c92eb", alt: "Two professionals standing and talking" },
};

const hash = (text: string) => [...text].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);

const fromPool = (pool: string[], index: number, width = 700) => ({ src: url(pool[index % pool.length], width), alt: "" });

export const areaPhoto = (slug: string) => pick(AREA_PHOTOS, slug);
export const extraPhoto = (slug: string) => pick(EXTRA_PHOTOS, slug, 700);
export const projectPhoto = (specialization: string, index: number) => fromPool(SPEC_POOLS[specialization] ?? SPEC_POOLS.CSE, index);
export const courseListPhoto = (domainSlug: string, courseSlug: string) => fromPool(DOMAIN_POOLS[domainSlug] ?? DOMAIN_POOLS.programming, hash(courseSlug));
