import { motion } from "motion/react"
import { Link, useParams } from "react-router-dom"
import { Seo } from "../components/Seo"
import { labProcessSteps } from "../data/labProcess"
import { NotFound } from "./NotFound"

export function LabProcess() {
  const { slug } = useParams()
  const step = labProcessSteps.find((candidate) => candidate.slug === slug)

  if (!step) {
    return <NotFound />
  }

  const currentIndex = labProcessSteps.findIndex(
    (candidate) => candidate.slug === step.slug,
  )
  const previous = currentIndex > 0 ? labProcessSteps[currentIndex - 1] : null
  const next =
    currentIndex < labProcessSteps.length - 1
      ? labProcessSteps[currentIndex + 1]
      : null
  const canonicalPath = `/lab/process/${step.slug}`

  return (
    <main className="relative z-10 min-h-screen px-6 py-28 text-foreground sm:px-8 sm:py-32">
      <Seo
        title={`${step.label} | h777 Systems Lab`}
        description={step.intro}
        path={canonicalPath}
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: step.label,
          description: step.intro,
          url: `https://h777.dev${canonicalPath}`,
        }}
        breadcrumbs={[
          { name: "h777", path: "/" },
          { name: "Systems Lab", path: "/lab" },
          { name: step.label, path: canonicalPath },
        ]}
      />

      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeIn" }}
        className="mx-auto flex w-full max-w-6xl flex-col gap-16"
      >
        <header className="max-w-4xl space-y-7 border-b border-foreground/10 pb-12">
          <Link
            to="/lab"
            className="inline-flex font-display text-sm tracking-wide text-brand/70 transition-colors hover:text-brand"
          >
            Back to Systems Lab
          </Link>
          <p className="section-label">
            Process / {String(currentIndex + 1).padStart(2, "0")}
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-wide md:text-6xl">
            {step.title}
          </h1>
          <p className="max-w-3xl text-lg leading-loose text-foreground/70 md:text-xl">
            {step.intro}
          </p>
          <div className="border-l border-brand/40 pl-5">
            <p className="section-label">
              Promise to the reader
            </p>
            <p className="mt-3 text-lg leading-loose text-foreground/78">
              {step.audiencePromise}
            </p>
          </div>
        </header>

        <section className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="section-label">Examples</p>
            <h2 className="text-3xl font-bold leading-tight tracking-wide md:text-4xl">
              Show the idea in motion.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {step.examples.map((example) => (
              <article
                key={example.title}
                className="border border-foreground/10 bg-background/35 p-6"
              >
                <h3 className="text-2xl font-bold leading-snug tracking-wide">
                  {example.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-foreground/64">
                  {example.situation}
                </p>
                <p className="mt-5 border-l border-brand/35 pl-4 text-base leading-relaxed text-foreground/78">
                  {example.takeaway}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border-t border-foreground/10 pt-12 lg:grid-cols-2">
          <div>
            <p className="section-label">Questions for mastery</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-wide">
              Pressure-test the thinking.
            </h2>
            <ol className="mt-7 space-y-4">
              {step.masteryPrompts.map((prompt, index) => (
                <li
                  key={prompt}
                  className="grid grid-cols-[2rem_1fr] gap-3 text-lg leading-relaxed text-foreground/70"
                >
                  <span className="font-display text-brand/55">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{prompt}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="border border-foreground/10 bg-brand/5 p-6">
            <p className="section-label">Evidence to add over time</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-wide">
              Make the lesson inspectable.
            </h2>
            <ul className="mt-7 space-y-4">
              {step.proofToCollect.map((proof) => (
                <li
                  key={proof}
                  className="border-b border-foreground/10 pb-4 text-lg leading-relaxed text-foreground/70 last:border-b-0"
                >
                  {proof}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="grid gap-4 border-t border-foreground/10 pt-8 sm:grid-cols-2">
          {previous ? (
            <Link
              to={`/lab/process/${previous.slug}`}
              className="border border-foreground/10 px-5 py-4 transition-colors hover:border-brand/35 hover:bg-brand/5"
            >
              <span className="block text-xs uppercase tracking-[0.24em] text-foreground/35">
                Previous step
              </span>
              <span className="mt-2 block font-display text-lg font-bold text-foreground/78">
                {previous.label}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link
              to={`/lab/process/${next.slug}`}
              className="border border-foreground/10 px-5 py-4 transition-colors hover:border-brand/35 hover:bg-brand/5 sm:text-right"
            >
              <span className="block text-xs uppercase tracking-[0.24em] text-foreground/35">
                Next step
              </span>
              <span className="mt-2 block font-display text-lg font-bold text-foreground/78">
                {next.label}
              </span>
            </Link>
          )}
        </footer>
      </motion.article>
    </main>
  )
}
