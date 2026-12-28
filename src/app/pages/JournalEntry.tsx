import { motion } from "motion/react";
import { journalImageCaptions } from "../data/journalImageCaptions";
import { Link, useParams } from "react-router-dom";
import { ArticleListenControls } from "../components/ArticleListenControls";
import { JournalBody } from "../components/JournalBody";
import { RelatedLinks } from "../components/RelatedLinks";
import { Seo } from "../components/Seo";
import { NotFound } from "./NotFound";
import { journalEntries, journalStrongLines, journalSubheads } from "./Journal";

// PROJECT BEACON
// Route: "/journal/:slug" reuses data exported by Journal.tsx.
// Previous/next links keep readers moving through the field-note sequence.
// RelatedLinks sends article context toward Lab experiments or Work case studies.
function getPreviousAndNext(slug: string) {
  const publishedEntries = journalEntries.filter((entry) => !entry.comingSoon);
  const currentIndex = publishedEntries.findIndex((entry) => entry.slug === slug);

  return {
    previous: currentIndex > 0 ? publishedEntries[currentIndex - 1] : null,
    next:
      currentIndex >= 0 && currentIndex < publishedEntries.length - 1
        ? publishedEntries[currentIndex + 1]
        : null,
  };
}

export function JournalEntry() {
  const { slug } = useParams();
  const entry = journalEntries.find(
    (candidate) => candidate.slug === slug && !candidate.comingSoon
  );

  if (!entry) {
    return <NotFound />;
  }

  const { previous, next } = getPreviousAndNext(entry.slug);
  const articleUrl = `https://h777.dev/journal/${entry.slug}`;
  // Related links are useful for readers, and the same relationships are also
  // emitted as structured data so crawlers can see the content graph.
  const relatedSchema = entry.relatedLinks?.map((link) => ({
    "@type": "WebPage",
    name: link.title,
    url: `https://h777.dev${link.href}`,
  }));

  return (
    <main className="min-h-screen text-foreground px-5 pt-20 pb-16 sm:px-10 sm:pt-28 lg:px-16 relative z-10">
      <Seo
        title={`${entry.label}: ${entry.title} | h777 Journal`}
        description={entry.excerpt}
        path={`/journal/${entry.slug}`}
        type="article"
        publishedTime={entry.dateISO}
        modifiedTime={entry.dateISO}
        section={entry.type}
        author="Carlos Sanchez"
        breadcrumbs={[
          { name: "h777", path: "/" },
          { name: "Journal", path: "/journal" },
          { name: entry.title, path: `/journal/${entry.slug}` },
        ]}
        schema={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: entry.title,
          description: entry.excerpt,
          url: articleUrl,
          datePublished: entry.dateISO,
          dateModified: entry.dateISO,
          articleSection: entry.type,
          author: {
            "@type": "Person",
            name: "Carlos Sanchez",
            url: "https://h777.dev/about",
          },
          publisher: {
            "@type": "Organization",
            name: "h777",
            url: "https://h777.dev",
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": articleUrl,
          },
          ...(relatedSchema ? { isRelatedTo: relatedSchema } : {}),
        }}
      />

      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeIn" }}
        className="w-full max-w-4xl space-y-8 text-left sm:space-y-12"
      >
        <header className="space-y-3 border-b border-foreground/10 pb-6 sm:space-y-5 sm:pb-8">
          <Link
            to="/journal"
            className="inline-block font-display text-sm tracking-wide text-brand/70 transition-colors hover:text-brand"
          >
            Back to Journal
          </Link>

          <div className="space-y-1">
            <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="section-label">{entry.label}</span>
              <time dateTime={entry.dateISO} className="text-sm font-semibold text-foreground/80">
                {entry.date}
              </time>
            </p>
            <p className="text-sm leading-snug text-foreground/75">
              {entry.type}
            </p>
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {entry.title}
          </h1>

          <p className="max-w-3xl text-lg font-semibold leading-snug text-foreground/85 sm:text-2xl">
            {entry.excerpt}
          </p>

          <p className="text-base font-bold text-foreground sm:text-lg">
            {entry.readTime}
            {entry.approximateWordCount
              ? ` · ~${entry.approximateWordCount.toLocaleString("en-US")} words`
              : ""}
          </p>

          <ArticleListenControls
            title={entry.title}
            readTime={entry.readTime}
            sections={entry.sections}
          />
        </header>

        <JournalBody
          sections={entry.sections}
          imageCaptions={journalImageCaptions}
          compactImages={["why-automated-fixes-break-production-systems", "caffeine-context-and-ci-cd", "the-economics-of-everyday-decisions", "stop-coasting-through-work-and-code"].includes(entry.slug)}
          prominentEmphasis={entry.slug === "the-economics-of-everyday-decisions"}
          subheads={journalSubheads}
          strongLines={journalStrongLines}
        />

        {entry.relatedLinks && (
          <RelatedLinks
            eyebrow="Keep following the thread"
            title="Related notes and tools"
            links={entry.relatedLinks}
          />
        )}

        <footer className="grid gap-4 border-t border-foreground/10 pt-8 sm:grid-cols-2">
          {previous ? (
            <Link
              to={`/journal/${previous.slug}`}
              className="border border-foreground/10 px-5 py-4 transition-colors hover:border-brand/35 hover:bg-brand/5"
            >
              <span className="block text-xs uppercase tracking-[0.24em] text-foreground/35">
                Previous
              </span>
              <span className="mt-2 block font-display text-lg leading-snug text-foreground/75">
                {previous.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              to={`/journal/${next.slug}`}
              className="border border-foreground/10 px-5 py-4 transition-colors hover:border-brand/35 hover:bg-brand/5 sm:text-right"
            >
              <span className="block text-xs uppercase tracking-[0.24em] text-foreground/35">
                Next
              </span>
              <span className="mt-2 block font-display text-lg leading-snug text-foreground/75">
                {next.title}
              </span>
            </Link>
          )}
        </footer>
      </motion.article>
    </main>
  );
}
