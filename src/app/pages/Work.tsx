import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { workCaseStudies, type WorkCaseStudy } from "../data/workCaseStudies";

function ProjectCard({ study }: { study: WorkCaseStudy }) {
  const image = study.images?.[0];
  const caseStudyPath = `/work/${study.slug}`;

  return (
    <article className="grid min-w-0 gap-6 border-t border-foreground/10 py-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-center lg:gap-10">
      <div className="min-w-0 space-y-4">
        <p className="section-label">{study.status}</p>
        <h2 className="text-3xl font-bold leading-tight md:text-5xl">{study.name}</h2>
        <p className="text-lg leading-relaxed text-foreground/75">{study.description}</p>
        <Link
          to={caseStudyPath}
          aria-label={`Read case study: ${study.name}`}
          className="inline-flex min-h-11 items-center border border-brand/40 bg-brand/5 px-5 py-2 font-display text-sm font-semibold text-brand hover:bg-brand/15"
        >
          Read case study
        </Link>
      </div>

      {image && (
        <Link
          to={caseStudyPath}
          aria-label={`Open ${study.name} case study`}
          className="block min-w-0 hover:ring-1 hover:ring-brand/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <figure className="min-w-0 overflow-hidden border border-foreground/15 bg-background/70">
            <figcaption className="border-b border-foreground/10 px-4 py-2 text-sm font-semibold text-foreground/75">
              Product preview · {image.title}
            </figcaption>
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="aspect-[16/10] w-full object-contain"
              decoding="async"
              loading="lazy"
            />
          </figure>
        </Link>
      )}
    </article>
  );
}

export function Work() {
  return (
    <main className="min-h-screen text-foreground px-6 py-28 sm:px-8 sm:py-32 relative z-10">
      <Seo
        title="Work | PM Ops Map, TechSync Ops, and TurnFlow Home"
        description="Case studies for PM Ops Map, TechSync Ops, and TurnFlow Home: property management tools for maintenance records, operations clarity, and better handoffs."
        path="/work"
        breadcrumbs={[
          { name: "h777", path: "/" },
          { name: "Work", path: "/work" },
        ]}
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Work | PM Ops Map, TechSync Ops, and TurnFlow Home",
          description:
            "Case studies for property management tools focused on operations clarity, maintenance records, and better handoffs.",
          url: "https://h777.dev/work",
          isPartOf: {
            "@type": "WebSite",
            name: "h777",
            url: "https://h777.dev",
          },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: workCaseStudies.map((study, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: study.name,
              url: `https://h777.dev/work/${study.slug}`,
            })),
          },
        }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeIn" }}
        className="mx-auto flex w-full max-w-6xl flex-col gap-10 sm:gap-14"
      >
        <section className="max-w-3xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeIn" }}
            className="space-y-7"
          >
            <p className="section-label">Work</p>

            <h1 className="text-4xl md:text-6xl font-bold tracking-wide leading-tight">
              Clear, honest work shouldn’t feel this difficult.
            </h1>

            <div className="h-px bg-foreground/10 w-28" />

            <p className="max-w-3xl text-lg md:text-xl leading-loose text-foreground/70">
              I’ve spent years working around property management, operations,
              owners, vendors, and the small details that make a business either
              move smoothly or quietly fall apart. Now I’m combining that
              experience with software and systems thinking. The Journal holds
              the lessons, the Lab helps me work through the logic, and Work is
              where those ideas become usable tools.
            </p>
          </motion.div>
        </section>

        <section aria-label="Project case studies">
          {workCaseStudies.map((study) => (
            <ProjectCard key={study.slug} study={study} />
          ))}
        </section>
      </motion.div>
    </main>
  );
}
