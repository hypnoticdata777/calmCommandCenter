import { Fragment, useEffect, useRef, useState } from "react";

// Inline formatting supports explicit HTTPS links and asterisk emphasis.
// React escapes all displayed text; raw HTML is never interpreted.
function inlineContent(text: string) {
  return text.split(/(\[[^\]]+\]\(https:\/\/[^\s)]+\)|\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/);
    return link ? (
      <a key={index} href={link[2]} className="text-brand underline underline-offset-4 hover:opacity-80">
        {link[1]}
      </a>
    ) : /^\*\*\*[^*]+\*\*\*$/.test(part) ? (
      <strong key={index}><em>{part.slice(3, -3)}</em></strong>
    ) : /^\*\*[^*]+\*\*$/.test(part) ? (
      <strong key={index}>{part.slice(2, -2)}</strong>
    ) : /^\*[^*]+\*$/.test(part) ? (
      <em key={index}>{part.slice(1, -1)}</em>
    ) : <Fragment key={index}>{part}</Fragment>;
  });
}

type JournalBodyProps = {
  sections: string[];
  compactImages?: boolean;
  prominentEmphasis?: boolean;
  imageCaptions?: Readonly<Record<string, string>>;
  subheads: ReadonlySet<string>;
  strongLines: ReadonlySet<string>;
};

type ArticleImage = { src: string; alt: string };

export function JournalBody({
  sections,
  compactImages = false,
  prominentEmphasis = false,
  imageCaptions = {},
  subheads,
  strongLines,
}: JournalBodyProps) {
  const [expandedImage, setExpandedImage] = useState<ArticleImage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!expandedImage) return;
    // Native modal behavior traps focus, supports Escape, and restores focus on close.
    dialogRef.current?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [expandedImage]);

  useEffect(() => {
    // A browser-history navigation may reuse this component for another article.
    if (dialogRef.current?.open) dialogRef.current.close();
  }, [sections]);

  return (
    <>
      <div className={prominentEmphasis
        ? "max-w-5xl space-y-7 pb-12 [&_strong]:text-[1.15em] [&_strong]:text-foreground"
        : "max-w-5xl space-y-7 pb-12"}>
        {/* Strings support HTTPS links and local article images, never raw HTML. */}
        {sections.map((section, index) => {
          const image = section.match(/^!\[([^\]]+)\]\((\/images\/journal\/[a-z0-9-]+\.(?:svg|png|webp))\)$/);
          if (image) {
            const [, alt, src] = image;
            const caption = imageCaptions[src];
            return (
              <figure
                key={`${index}-${section}`}
                className={compactImages ? "mx-auto w-full max-w-[560px]" : undefined}
              >
                <button
                  type="button"
                  onClick={() => setExpandedImage({ src, alt })}
                  aria-label={`Enlarge image: ${alt}`}
                  aria-haspopup="dialog"
                  className="block w-full cursor-zoom-in rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <img
                    src={src}
                    alt={alt}
                    className="h-auto w-full rounded border border-foreground/10"
                    loading="lazy"
                  />
                </button>
                {(caption || compactImages) && (
                  <figcaption className="mt-2 space-y-2 text-sm leading-relaxed text-foreground/70">
                    {caption && <p className="italic">{inlineContent(caption)}</p>}
                    {compactImages && (
                      <p className="text-center text-xs">
                        Click image to enlarge ·{" "}
                        <a href={src} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-brand">
                          Open original in a new tab
                        </a>
                      </p>
                    )}
                  </figcaption>
                )}
              </figure>
            );
          }
          const listItems = section.split("\n");
          if (listItems.length > 1 && listItems.every((item) => item.startsWith("- "))) {
            return (
              <ul key={index} className="list-disc space-y-2 pl-6 text-xl leading-[1.75] text-foreground/72 md:text-2xl">
                {listItems.map((item, itemIndex) => (
                  <li key={itemIndex}>{inlineContent(item.slice(2))}</li>
                ))}
              </ul>
            );
          }
          const tableRows = section.split("\n");
          if (tableRows.length > 1 && tableRows.every((row) => /^\|[^|]+\|[^|]+\|$/.test(row))) {
            const [headers, ...rows] = tableRows.map((row) =>
              row.slice(1, -1).split("|").map((cell) => cell.trim())
            );
            return (
              <table key={index} className="w-full border-collapse text-left text-base leading-relaxed text-foreground/85 md:text-lg">
                <thead>
                  <tr className="border-b-2 border-foreground/25">
                    <th scope="col" className="py-2 pr-4">{inlineContent(headers[0])}</th>
                    <th scope="col" className="py-2">{inlineContent(headers[1])}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([label, value], rowIndex) => (
                    <tr key={rowIndex} className="border-b border-foreground/15">
                      <th scope="row" className="py-2 pr-4 font-normal">{inlineContent(label)}</th>
                      <td className="py-2">{inlineContent(value)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            );
          }
          if (section.startsWith("### ")) {
            return (
              <h4 key={index} className={prominentEmphasis
                ? "pt-2 text-2xl font-bold leading-tight text-foreground md:text-3xl"
                : "pt-2 text-xl font-bold text-foreground/90 md:text-2xl"}>
                {inlineContent(section.slice(4))}
              </h4>
            );
          }
          if (section.startsWith("## ") || subheads.has(section)) {
            return (
              <h3 key={`${index}-${section}`} className="pt-3 font-display text-3xl font-bold leading-tight tracking-wide text-brand/85 md:text-4xl">
                {inlineContent(section.replace(/^## /, ""))}
              </h3>
            );
          }
          const whyItMatters = "**Why it matters.** ";
          if (prominentEmphasis && section.startsWith(whyItMatters)) {
            return (
              <p key={index} className="text-xl leading-[1.75] text-foreground/72 md:text-2xl">
                <span className="section-label mb-1 block">Why it matters.</span>
                {inlineContent(section.slice(whyItMatters.length))}
              </p>
            );
          }
          return (
            <p
              key={`${index}-${section}`}
              className={strongLines.has(section)
                ? prominentEmphasis
                  ? "text-2xl font-bold leading-snug text-foreground md:text-3xl"
                  : "text-xl font-bold leading-[1.75] text-foreground/90 md:text-2xl"
                : "text-xl leading-[1.75] text-foreground/72 md:text-2xl"}
            >
              {inlineContent(section)}
            </p>
          );
        })}
      </div>
      <dialog
        ref={dialogRef}
        aria-label="Expanded article image"
        onClose={() => setExpandedImage(null)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
            event.currentTarget.close();
          }
        }}
        className="m-auto max-h-[95dvh] w-[95vw] max-w-[1600px] overflow-y-auto rounded-xl border border-foreground/20 bg-background p-4 text-foreground shadow-xl backdrop:bg-black/80"
      >
        {expandedImage && (
          <>
            <div className="mb-4 flex items-center justify-between gap-4">
              <a href={expandedImage.src} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-4 hover:text-brand">
                Open original in a new tab
              </a>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                className="rounded border border-foreground/30 px-4 py-2 text-sm hover:bg-foreground/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
              >
                Close image
              </button>
            </div>
            <img src={expandedImage.src} alt={expandedImage.alt} className="mx-auto max-h-[75dvh] w-auto max-w-full rounded object-contain" />
            {imageCaptions[expandedImage.src] && (
              <p className="mt-3 text-sm italic leading-relaxed text-foreground/70">
                {inlineContent(imageCaptions[expandedImage.src])}
              </p>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
