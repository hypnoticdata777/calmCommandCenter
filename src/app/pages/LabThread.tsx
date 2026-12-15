import { Link, useParams } from "react-router-dom";
import { Seo } from "../components/Seo";
import { labThreads, type LabThread as LabThreadData } from "../data/labThreads";
import { NotFound } from "./NotFound";

function FlowChart({ steps }: { steps: string[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {steps.map((step, index) => (
        <div key={`${step}-${index}`} className="flex items-stretch gap-3">
          <div className="flex min-h-24 flex-1 items-center border border-brand/25 bg-brand/5 px-5 py-4">
            <p className="font-display text-lg leading-snug text-foreground/82">
              {step}
            </p>
          </div>
          {index < steps.length - 1 && (
            <div className="hidden items-center text-2xl text-brand/50 sm:flex">
              -&gt;
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function PlainList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border border-foreground/10 bg-background/30 p-5">
      <p className="section-label">
        {title}
      </p>
      <ol className="mt-4 space-y-3">
        {items.map((item, index) => (
          <li
            key={item}
            className="grid grid-cols-[2rem_1fr] gap-3 text-base leading-relaxed text-foreground/68"
          >
            <span className="font-display text-brand/55">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function CodeBlock({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="min-w-0 border border-foreground/10 bg-background/35 p-5">
      <p className="section-label">
        {title}
      </p>
      <pre className="mt-4 overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-relaxed text-foreground/72">
        {lines.join("\n")}
      </pre>
    </div>
  );
}

function AlgorithmPanel({ item }: { item: LabThreadData }) {
  return (
    <div className="space-y-10 border-t border-foreground/10 pt-8">
      <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="space-y-6">
          <p className="text-lg leading-loose text-foreground/68">
            {item.plainProblem}
          </p>
        </div>

        <div className="grid content-start gap-5">
          <div className="border-l border-brand/35 pl-5">
            <p className="section-label">
              Analogy
            </p>
            <p className="mt-3 text-xl leading-loose text-foreground/78">
              {item.analogy}
            </p>
          </div>

          <div className="border-l border-foreground/10 pl-5">
            <p className="section-label">
              Why it matters
            </p>
            <p className="mt-3 text-lg leading-loose text-foreground/68">
              {item.outcome}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <PlainList title="Algorithm" items={item.algorithm} />
        <CodeBlock title="Pseudocode" lines={item.pseudocode} />
      </div>

      <div className="space-y-4">
        <p className="section-label">
          Flowchart
        </p>
        <FlowChart steps={item.flow} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <CodeBlock title="Tiny code-shaped example" lines={item.code} />
        {item.workHref && (
          <div className="border border-foreground/10 p-5">
            <p className="section-label">
              Full circle
            </p>
            <p className="mt-4 text-lg leading-loose text-foreground/68">
              Lab shows the logic. Work shows the product surface, screenshots,
              and case-study version of the same idea.
            </p>
            <Link
              to={item.workHref}
              className="mt-5 inline-flex border border-brand/30 px-4 py-2 font-display text-sm tracking-wide text-brand/85 transition-colors hover:bg-brand/10"
            >
              See it in Work
            </Link>
          </div>
        )}
        {item.links && (
          <div className="border border-foreground/10 p-5">
            <p className="section-label">
              Lab proof
            </p>
            <p className="mt-4 text-lg leading-loose text-foreground/68">
              This experiment is still earning its case-study shape. These
              links show the current public source or supporting material
              without promoting it to Work yet.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {item.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-brand/30 px-4 py-2 font-display text-sm tracking-wide text-brand/85 transition-colors hover:bg-brand/10"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function LabThread() {
  const { slug } = useParams();
  const item = labThreads.find((thread) => thread.slug === slug);

  if (!item) {
    return <NotFound />;
  }

  const path = `/lab/${item.slug}`;

  return (
    <main className="relative z-10 min-h-screen px-5 pb-16 pt-20 text-foreground sm:px-10 sm:pt-28">
      <Seo
        title={`${item.title} | h777 Systems Lab`}
        description={item.fit}
        path={path}
        breadcrumbs={[
          { name: "h777", path: "/" },
          { name: "Systems Lab", path: "/lab" },
          { name: item.title, path },
        ]}
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: item.title,
          description: item.fit,
          url: `https://h777.dev${path}`,
        }}
      />
      <article className="mx-auto w-full max-w-6xl space-y-8">
        <header className="max-w-4xl space-y-4">
          <Link
            to={`/lab#${item.slug}`}
            className="inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4"
          >
            Back to Systems Lab
          </Link>
          <p className="section-label">{item.eyebrow}</p>
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">{item.title}</h1>
          <p className="text-lg leading-relaxed text-foreground/80">{item.fit}</p>
        </header>
        <AlgorithmPanel item={item} />
      </article>
    </main>
  );
}
