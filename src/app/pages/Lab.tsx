import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { RelatedLinks } from "../components/RelatedLinks";
import { Seo } from "../components/Seo";
import { labThreads } from "../data/labThreads";

// PROJECT BEACON
// Route: "/lab" is the public thinking bench between Journal and Work.
// Journal tells the story, Lab shows the logic, and Work shows the tool in action.

const loopSteps = [
  {
    label: "Problem",
    detail:
      "Something keeps repeating, breaking, hiding, or taking too much memory.",
  },
  {
    label: "Algorithm",
    detail: "Turn the messy situation into repeatable steps and decisions.",
  },
  {
    label: "Pseudocode",
    detail: "Write the logic in plain words before polishing the interface.",
  },
  {
    label: "Flowchart",
    detail: "Show where the work starts, where it branches, and where it lands.",
  },
  {
    label: "Code",
    detail: "Build the smallest useful version and let it expose the next problem.",
  },
  {
    label: "Work",
    detail: "When the tool can explain itself visually, it becomes a case study.",
  },
];

const relatedLinks = [
  {
    label: "Work",
    title: "TechSync Ops case study",
    href: "/work/techsync-ops",
  },
  {
    label: "Journal",
    title: "Don't Hire Another Laptop. Fix the Lockfile.",
    href: "/journal/dont-hire-another-laptop-fix-the-lockfile",
  },
  {
    label: "Journal",
    title: "The Silent Killer of Property Management Operations",
    href: "/journal/the-silent-killer-of-property-management-operations",
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="section-label">
      {children}
    </p>
  );
}

export function Lab() {
  const { hash } = useLocation();

  useEffect(() => {
    const thread = document.getElementById(hash.slice(1));
    if (thread instanceof HTMLDetailsElement) {
      thread.open = true;
      thread.scrollIntoView({ block: "start" });
    }
  }, [hash]);

  return (
    <main className="relative z-10 min-h-screen px-6 py-28 text-foreground sm:px-8 sm:py-32">
      <Seo
        title="Systems Lab | h777 Algorithms and Build Thinking"
        description="The h777 Systems Lab explains how product ideas move from problem to algorithm, pseudocode, flowchart, code, and Work case study."
        path="/lab"
        breadcrumbs={[
          { name: "h777", path: "/" },
          { name: "Systems Lab", path: "/lab" },
        ]}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeIn" }}
        className="mx-auto flex w-full max-w-7xl flex-col gap-12 sm:gap-16"
      >
        <section className="grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeIn" }}
            className="space-y-7"
          >
            <SectionLabel>Systems Lab</SectionLabel>

            <h1 className="text-4xl font-bold leading-tight tracking-wide md:text-6xl">
              How the idea becomes a system.
            </h1>

            <div className="h-px w-28 bg-foreground/10" />

            <p className="max-w-3xl text-lg leading-loose text-foreground/70 md:text-xl">
              This page is where I slow the work down and make the build
              logic inspectable. Before an idea becomes a polished tool, I want to
              know the problem, the algorithm, the pseudocode, the flowchart,
              and the first piece of code that proves the shape makes sense.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: "easeIn" }}
            className="grid gap-3 sm:grid-cols-2"
          >
            {loopSteps.map((step) => (
              <article
                key={step.label}
                className="border border-foreground/10 bg-background/25 p-4"
              >
                <h2 className="text-xl font-bold tracking-wide">
                  {step.label}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground/56">
                  {step.detail}
                </p>
              </article>
            ))}
          </motion.div>
        </section>

        <section className="border-t border-foreground/10 pt-12">
          <div className="grid gap-8 lg:grid-cols-[0.58fr_1.42fr] lg:items-start">
            <div className="space-y-5">
              <SectionLabel>On the bench</SectionLabel>
              <h2 className="text-3xl font-bold leading-tight tracking-wide md:text-4xl">
                What is being tested right now.
              </h2>
              <p className="text-lg leading-loose text-foreground/64">
                The Systems Lab is a workbench for product logic before it becomes a
                polished case study. Each thread below has a different job:
                prove the workflow, sharpen the model, or turn field pressure
                into something another operator can understand.
              </p>
            </div>

            <div className="grid min-w-0 gap-3">
              {labThreads.map((item) => (
                <details
                  key={item.slug}
                  id={item.slug}
                  className="group min-w-0 scroll-mt-24 border border-foreground/15 bg-background/35"
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-4 px-4 py-4 hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-brand sm:px-6">
                    <span className="min-w-0 space-y-2">
                      <span className="section-label block">{item.eyebrow}</span>
                      <span className="block font-display text-xl font-bold leading-snug text-foreground sm:text-2xl">
                        {item.title}
                      </span>
                      <span className="block text-sm leading-relaxed text-foreground/75">{item.fit}</span>
                    </span>
                    <span aria-hidden="true" className="text-xl text-brand">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <div className="space-y-3 border-t border-foreground/10 px-4 py-4 sm:px-6">
                    <p className="text-base leading-relaxed text-foreground/80">{item.plainProblem}</p>
                    <Link
                      to={`/lab/${item.slug}`}
                      aria-label={`Read full thread: ${item.title}`}
                      className="inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4"
                    >
                      Read full thread
                    </Link>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <RelatedLinks
          eyebrow="Related paths"
          title="Where this thinking connects"
          links={relatedLinks}
        />
      </motion.div>
    </main>
  );
}
