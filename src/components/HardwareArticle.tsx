import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import MathBlock from './MathBlock';
import ImageLightbox, { type LightboxImage } from './ImageLightbox';
import type { HardwareArticleData, HardwareFigure } from '../mockData';

interface HardwareArticleProps {
  project: {
    id: string | number;
    title: string;
    shortDesc: string;
    techStack: string[];
    briefDocUrl?: string;
    githubUrl?: string;
    article: HardwareArticleData;
  };
  backHref: string;
}

function FormattedCaption({ text }: { text: string }) {
  const match = text.match(/^(Fig\.?\s*\d+\.?)\s*(.*)$/i);
  if (!match) {
    return <span className="italic">{text}</span>;
  }
  return (
    <>
      <span className="font-semibold not-italic text-slate-700 mr-1.5">
        {match[1]}
      </span>
      <span className="italic">{match[2]}</span>
    </>
  );
}

function SectionKicker({ kicker }: { kicker: string }) {
  const parts = kicker.split('·').map((p) => p.trim());
  if (parts.length >= 2) {
    return (
      <p className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-2">
        <span className="font-semibold text-sky-600 tabular-nums">{parts[0]}</span>
        <span className="text-slate-300">·</span>
        <span>{parts.slice(1).join(' · ')}</span>
      </p>
    );
  }
  return <p className="text-xs font-medium text-slate-500 mb-2">{kicker}</p>;
}

function FigureBlock({
  figure,
  onZoom,
  isPaired = false,
}: {
  figure: HardwareFigure;
  onZoom: () => void;
  isPaired?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <figure className="flex flex-col">
      <div
        className={`relative rounded-lg border border-slate-200 bg-slate-50 p-2.5 sm:p-4 overflow-hidden ${
          !imgError ? 'cursor-zoom-in group' : ''
        }`}
        onClick={() => {
          if (!imgError) onZoom();
        }}
      >
        {!imgError ? (
          <img
            src={figure.src}
            alt={figure.alt}
            onError={() => setImgError(true)}
            className={`w-full object-contain bg-white rounded border border-slate-200/60 mx-auto transition-opacity duration-200 group-hover:opacity-95 ${
              isPaired ? 'h-auto md:h-[290px]' : 'h-auto max-h-[520px]'
            }`}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="aspect-video w-full flex flex-col items-center justify-center p-6 text-center bg-white/80 rounded border border-dashed border-slate-200">
            <span className="text-xs font-medium text-slate-400">
              Figure pending
            </span>
            <code className="mt-1.5 text-xs font-mono text-slate-500 break-all">
              public{figure.src}
            </code>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 text-xs text-slate-500 leading-relaxed">
        <FormattedCaption text={figure.caption} />
      </figcaption>
    </figure>
  );
}

function ReportPreviewCard({
  pdfUrl,
  coverUrl,
  title,
  date,
}: {
  pdfUrl: string;
  coverUrl?: string;
  title: string;
  date: string;
}) {
  const [coverError, setCoverError] = useState(false);
  const showCover = Boolean(coverUrl && !coverError);

  return (
    <a
      href={pdfUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open full PDF report for ${title}`}
      className="hidden md:flex flex-col items-center group w-[164px] shrink-0"
    >
      <div className="relative w-[164px] aspect-[1/1.414] rounded-md border border-slate-200 bg-white shadow-sm overflow-hidden transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-md group-hover:border-sky-300">
        {showCover ? (
          <img
            src={coverUrl}
            alt={`${title} report cover page`}
            onError={() => setCoverError(true)}
            className="w-full h-full object-cover object-top bg-white"
          />
        ) : (
          <div className="w-full h-full p-4 flex flex-col justify-between bg-white text-left">
            <div className="space-y-1.5">
              <div className="h-1 w-8 bg-sky-600/80 rounded-full" />
              <p className="text-[10px] font-medium text-slate-400 pt-1">
                Technical report
              </p>
              <p className="text-[11px] font-bold text-slate-800 leading-snug line-clamp-4">
                {title}
              </p>
            </div>
            <div className="space-y-1 border-t border-slate-100 pt-2">
              <p className="text-[10px] text-slate-400">{date}</p>
              <p className="text-[10px] font-semibold text-sky-700">
                PDF document
              </p>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors pointer-events-none" />
      </div>

      <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 group-hover:text-sky-900 underline decoration-sky-300 underline-offset-4 transition-colors">
        <span>Full report (PDF)</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </span>
    </a>
  );
}

export default function HardwareArticle({ project, backHref }: HardwareArticleProps) {
  const { article } = project;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const hasReport = Boolean(project.briefDocUrl?.trim());
  const hasGithub = Boolean(project.githubUrl?.trim());

  const allFigures = useMemo<LightboxImage[]>(
    () =>
      article.sections.flatMap((section) =>
        (section.figures ?? []).map((fig) => ({
          src: fig.src,
          alt: fig.alt,
          caption: fig.caption,
        }))
      ),
    [article.sections]
  );

  const openFigure = (fig: HardwareFigure) => {
    const idx = allFigures.findIndex(
      (item) => item.src === fig.src && item.caption === fig.caption
    );
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <main className="flex-1 relative z-10">
      {/* Blueprint Header Band */}
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="pt-28 sm:pt-32 pb-10 sm:pb-12 px-5 sm:px-6 bg-gradient-to-b from-white/55 via-transparent to-transparent"
      >
        <div className="max-w-[880px] mx-auto">
          <Link
            to={backHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 mb-6 sm:mb-7 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Engineering</span>
          </Link>

          <div
            className={
              hasReport
                ? 'grid grid-cols-1 md:grid-cols-[1fr_164px] gap-8 lg:gap-12 items-start'
                : 'block'
            }
          >
            {/* Left Column: Domain Badge, Title, Abstract & Role/Oversight */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-white/90 text-slate-700 font-medium border border-slate-200/90">
                  {article.domain || 'Hardware & Systems'}
                </span>
                <span className="text-slate-300">·</span>
                <span>{article.date}</span>
              </div>

              <h1 className="text-3xl sm:text-[2.45rem] font-bold text-slate-900 tracking-tight leading-[1.15] mb-4">
                {project.title}
              </h1>

              <p className="text-base sm:text-[17px] text-slate-600 leading-[1.68] mb-6 max-w-[660px]">
                {article.subtitle}
              </p>

              <div className="text-sm text-slate-500 space-y-0.5">
                {(article.role || article.author) && (
                  <p className="text-slate-800 font-medium">
                    {article.role || article.author}
                  </p>
                )}
                {(article.supervision || article.context) && (
                  <p className="text-xs text-slate-500">
                    {article.supervision || article.context}
                  </p>
                )}
              </div>

              {(hasReport || hasGithub) && (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4">
                  {hasReport && (
                    <a
                      href={project.briefDocUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="md:hidden inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-900 underline decoration-sky-300 underline-offset-4 transition-colors"
                    >
                      <span>Open full report (PDF)</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  {hasGithub && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-slate-950 underline decoration-slate-300 underline-offset-4 transition-colors"
                    >
                      <span>Firmware &amp; schematics</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Right Column: Borderless A4 Report Cover Preview (Desktop Only) */}
            {hasReport && project.briefDocUrl && (
              <ReportPreviewCard
                pdfUrl={project.briefDocUrl}
                coverUrl={article.reportCoverUrl}
                title={project.title}
                date={article.date}
              />
            )}
          </div>
        </div>
      </motion.header>

      {/* Full-Bleed White Reading Canvas */}
      <article className="w-full bg-white border-t border-slate-200 px-5 sm:px-6 pt-8 pb-20 sm:pt-10 sm:pb-24">
        <div className="max-w-[880px] mx-auto">
          {/* Quiet Specs Metadata Strip */}
          {article.specs.length > 0 && (
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 pb-8 border-b border-slate-200">
              {article.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-xs font-medium text-slate-400">
                    {spec.label}
                  </dt>
                  <dd className="text-[14px] font-semibold text-slate-900 mt-0.5 leading-snug tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/* Monograph Body */}
          <div className="mt-10 sm:mt-12 space-y-14">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                {/* Left-Aligned Prose Column (740px on Shared 880px Left Edge) */}
                <div className="max-w-[740px]">
                  {section.kicker && <SectionKicker kicker={section.kicker} />}

                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
                    {section.title}
                  </h2>

                  <div className="space-y-4 text-[15.5px] sm:text-base text-slate-700 leading-[1.8]">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2 list-disc pl-5 text-[15px] sm:text-base text-slate-700 leading-[1.75] marker:text-slate-400">
                      {section.bullets.map((item, bIdx) => (
                        <li key={bIdx}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {section.equations && section.equations.length > 0 && (
                    <div className="mt-6">
                      {section.equations.map((eq) => (
                        <MathBlock
                          key={eq.label}
                          label={eq.label}
                          latex={eq.latex}
                          note={eq.note}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Full-Width Figures (880px) */}
                {section.figures && section.figures.length > 0 && (
                  <div
                    className={`mt-8 grid gap-6 ${
                      section.figures.length === 2
                        ? 'grid-cols-1 md:grid-cols-2 items-start'
                        : 'grid-cols-1'
                    }`}
                  >
                    {section.figures.map((fig) => (
                      <FigureBlock
                        key={fig.src + fig.caption}
                        figure={fig}
                        isPaired={section.figures?.length === 2}
                        onZoom={() => openFigure(fig)}
                      />
                    ))}
                  </div>
                )}

                {/* Full-Width Academic Booktabs Tables (880px, Swipeable on Mobile) */}
                {section.tables &&
                  section.tables.map((table) => (
                    <div key={table.title} className="mt-9">
                      <div className="flex items-baseline justify-between gap-4 mb-3">
                        <p className="text-sm font-semibold text-slate-900">
                          {table.title}
                        </p>
                        <span className="sm:hidden text-xs font-medium text-slate-400 shrink-0">
                          Swipe →
                        </span>
                      </div>
                      <div className="w-full overflow-x-auto pb-1">
                        <table className="w-full min-w-[520px] text-left text-[13.5px] border-collapse border-t-[1.5px] border-b-[1.5px] border-slate-800 tabular-nums">
                          <thead>
                            <tr className="border-b border-slate-300">
                              {table.headers.map((header) => (
                                <th
                                  key={header}
                                  className="py-2.5 pr-4 first:pl-0 last:pr-0 text-xs font-semibold text-slate-500 whitespace-nowrap"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/70">
                            {table.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`py-2.5 pr-4 first:pl-0 last:pr-0 align-top leading-relaxed ${
                                      cIdx === 0
                                        ? 'font-medium text-slate-900 whitespace-nowrap'
                                        : 'text-slate-600'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}

                {/* Left-Aligned Minimal Callout Notes */}
                {section.callouts && section.callouts.length > 0 && (
                  <div className="max-w-[740px] mt-8 space-y-6">
                    {section.callouts.map((callout) => {
                      const borderClass =
                        callout.tone === 'warning'
                          ? 'border-amber-600/60'
                          : callout.tone === 'success'
                            ? 'border-sky-600/60'
                            : 'border-slate-300';

                      return (
                        <aside
                          key={callout.title}
                          className={`bg-transparent border-l-2 pl-5 py-0.5 ${borderClass}`}
                        >
                          <h3 className="text-sm font-semibold text-slate-900 mb-1">
                            {callout.title}
                          </h3>
                          <p className="text-sm text-slate-600 leading-[1.72]">
                            {callout.body}
                          </p>
                        </aside>
                      );
                    })}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Quiet Document Colophon */}
          <footer className="mt-14 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-xs text-slate-500">
            <div className="space-y-1.5 leading-relaxed">
              <p>
                <span className="font-semibold text-slate-700">Hardware &amp; tools: </span>
                {project.techStack.join(' · ')}
              </p>
              {article.credits && (
                <p>
                  <span className="font-semibold text-slate-700">Attribution: </span>
                  {article.credits}
                </p>
              )}
            </div>

            {hasReport && (
              <a
                href={project.briefDocUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-sky-900 underline decoration-sky-300 underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Full Report (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </footer>
        </div>
      </article>

      {/* Portal Lightbox */}
      <ImageLightbox
        images={allFigures}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
}
