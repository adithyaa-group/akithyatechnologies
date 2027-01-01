import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ItemCard from "@/components/ItemCard";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";
import ProjectGrid from "@/components/ProjectGrid";
import ServiceEnquiryForm from "@/components/ServiceEnquiryForm";
import { courses, type Course } from "@/lib/courses";
import { DOMAINS, domainOf } from "@/lib/domains";
import { CAREER_EXTRAS, COMMUNICATION_APTITUDE, EDUCATION_AREAS, getArea, type Extra } from "@/lib/education";
import { areaPhoto, courseListPhoto, extraPhoto } from "@/lib/photos";
import { projectsByLevel, SPECIALIZATIONS } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => EDUCATION_AREAS.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = getArea((await params).slug);
  if (!area) return {};
  return {
    title: area.title,
    description: area.text,
    alternates: { canonical: `/education/${area.slug}` },
    openGraph: { title: area.title, description: area.text, url: `/education/${area.slug}` },
  };
}

const byLength = (a: Course, b: Course) => b.durationDays - a.durationDays || a.title.localeCompare(b.title);
const courseLabel = (c: Course) => (c.code ? `${c.code} – ${c.title}` : c.title);

const courseCard = (c: Course) => (
  <ItemCard
    key={c.slug}
    image={courseListPhoto(domainOf(c.domain).slug, c.slug)}
    tags={[`${c.durationDays} days`]}
    title={c.title}
    text={c.description ?? c.specialization ?? ""}
    href={`/courses/${c.slug}`}
  />
);

const extraCard = (e: Extra) => (
  <ItemCard key={e.slug} image={extraPhoto(e.slug)} title={e.title} text={e.text} topics={e.topics} />
);

const group = (title: string, note: string, body: React.ReactNode) => (
  <div className="area-group" key={title}>
    <div className="group-head">
      <h2>{title}</h2>
      <p>{note}</p>
    </div>
    {body}
  </div>
);

export default async function EducationAreaPage({ params }: Props) {
  const area = getArea((await params).slug);
  if (!area) notFound();
  const photo = areaPhoto(area.slug);

  let content: React.ReactNode = null;
  let options: { group: string; items: string[] }[] = [];

  if (area.slug === "crt-placement-preparation") {
    const list = courses.filter((c) => c.durationDays === 30 || ["java", "python"].includes(domainOf(c.domain).slug)).sort(byLength);
    options = [
      { group: "Courses", items: list.map(courseLabel) },
      { group: "Communication and aptitude", items: COMMUNICATION_APTITUDE.map((e) => e.title) },
    ];
    content = (
      <>
        {group("Communication and aptitude training", `${COMMUNICATION_APTITUDE.length} programs`, <div className="grid-cards">{COMMUNICATION_APTITUDE.map(extraCard)}</div>)}
        {group("30-day courses and Java and Python programs", `${list.length} courses`, <div className="grid-cards">{list.map(courseCard)}</div>)}
      </>
    );
  } else if (area.slug === "technical-training") {
    const groups = DOMAINS.map((d) => ({ domain: d, list: courses.filter((c) => domainOf(c.domain) === d).sort(byLength) })).filter((g) => g.list.length);
    options = [
      ...groups.map((g) => ({ group: g.domain.name, items: g.list.map(courseLabel) })),
      { group: "Communication and aptitude", items: COMMUNICATION_APTITUDE.map((e) => e.title) },
    ];
    content = (
      <>
        {group("Communication and aptitude training", `${COMMUNICATION_APTITUDE.length} programs`, <div className="grid-cards">{COMMUNICATION_APTITUDE.map(extraCard)}</div>)}
        {groups.map((g) => group(g.domain.name, `${g.list.length} ${g.list.length === 1 ? "course" : "courses"}`, <div className="grid-cards">{g.list.map(courseCard)}</div>))}
      </>
    );
  } else if (area.slug === "mini-project-mentorship" || area.slug === "major-project-mentorship") {
    const list = projectsByLevel(area.slug === "mini-project-mentorship" ? "mini" : "major");
    options = SPECIALIZATIONS.map((s) => ({ group: s, items: list.filter((p) => p.specialization === s).map((p) => p.title) }));
    content = group(`${list.length} project topics`, "50 for each specialization", <ProjectGrid projects={list} />);
  } else {
    const list = courses.filter((c) => domainOf(c.domain).slug === "freelancing-digital-skills").sort(byLength);
    options = [
      { group: "Freelancing and digital skills courses", items: list.map(courseLabel) },
      { group: "Career support", items: CAREER_EXTRAS.map((e) => e.title) },
    ];
    content = (
      <>
        {group("Resume, portfolio and interview training", `${CAREER_EXTRAS.length} programs`, <div className="grid-cards">{CAREER_EXTRAS.map(extraCard)}</div>)}
        {group("Freelancing and digital skills courses", `${list.length} courses`, <div className="grid-cards">{list.map(courseCard)}</div>)}
      </>
    );
  }

  return (
    <>
      <PageHead title={area.title} crumbs={[{ label: "Education", href: "/education" }, { label: area.title }]}>
        <p>{area.text}</p>
        <p className="head-action"><a href="#enquire" className="button">Enquire Now</a></p>
      </PageHead>
      <section className="section">
        <div className="container detail">
          <div className="course-body area-body">
            {photo && (
              <div className="detail-media">
                <Photo src={photo.src} alt={photo.alt} />
              </div>
            )}
            <h2>What we deal in</h2>
            {area.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <ul className="ticks">{area.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <aside className="factbox enquire-box" id="enquire">
            <h2>Enquire Now</h2>
            <p>Tell us what you need for {area.title}. We reply to every enquiry.</p>
            <ServiceEnquiryForm
              title={area.title}
              slug={area.slug}
              kind="Education"
              type={area.type}
              options={options}
              optionLabel={area.slug.includes("project") ? "Project you are interested in" : "Course or program you are interested in"}
            />
          </aside>
        </div>
      </section>
      <section className="section section-tint area-list">
        <div className="container">{content}</div>
      </section>
    </>
  );
}
