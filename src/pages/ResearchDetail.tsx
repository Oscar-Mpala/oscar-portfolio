import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MathBlock from '../components/MathBlock';
import ImageLightbox, { type LightboxImage } from '../components/ImageLightbox';
import {
  sanityClient,
  RESEARCH_BY_SLUG_QUERY,
  type ResearchNote,
} from '../lib/sanity';

interface ResearchDetailProps {
  siteInfo: any;
}

function formatFullDate(dateStr?: string): string {
  if (!dateStr) return 'Published';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatMonthYear(dateStr?: string): string {
  if (!dateStr) return 'Published';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function estimateReadTime(body?: any[], summary?: string): string {
  let words = summary ? summary.trim().split(/\s+/).length : 0;
  if (Array.isArray(body)) {
    for (const block of body) {
      if (block?._type === 'block' && Array.isArray(block.children)) {
        const text = block.children.map((c: any) => c.text || '').join(' ').trim();
        if (text) words += text.split(/\s+/).length;
      }
    }
  }
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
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
      className="hidden md:flex flex-col items-center group w-[168px] shrink-0"
    >
      <div className="relative w-[168px] aspect-[1/1.414] rounded-md border border-slate-200 bg-white shadow-sm overflow-hidden transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-md group-hover:border-sky-300">
        {showCover ? (
          <img
            src={coverUrl}
            alt={`${title} report cover`}
            onError={() => setCoverError(true)}
            className="w-full h-full object-cover object-top bg-white"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full p-4 flex flex-col justify-between bg-white text-left">
            <div className="space-y-1.5">
              <div className="h-1 w-8 bg-sky-600/80 rounded-full" />
              <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400 pt-1">
                Technical Note
              </p>
              <p className="text-[11px] font-bold text-slate-800 leading-snug line-clamp-4">
                {title}
              </p>
            </div>
            <div className="space-y-1 border-t border-slate-100 pt-2">
              <p className="text-[9px] text-slate-400">{date}</p>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-sky-700">
                PDF Document
              </p>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors pointer-events-none" />
      </div>

      <span className="mt-2.5 text-xs font-semibold text-sky-700 group-hover:text-sky-900 underline decoration-sky-300 underline-offset-4 transition-colors">
        Full report (PDF) ↗
      </span>
    </a>
  );
}

export default function ResearchDetail({ siteInfo }: ResearchDetailProps) {
  const { slug } = useParams<{ slug: string }>();
  const [note, setNote] = useState<ResearchNote | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!sanityClient || !slug) {
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    sanityClient
      .fetch<ResearchNote | null>(RESEARCH_BY_SLUG_QUERY, { slug })
      .then((data) => {
        if (active) setNote(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const bodyImages = useMemo<LightboxImage[]>(() => {
    if (!Array.isArray(note?.body)) return [];
    return note.body
      .filter((block) => block?._type === 'image' && block?.asset?.url)
      .map((block, idx) => ({
        src: block.asset.url,
        alt: block.caption || `${note?.title ?? 'Research'} figure ${idx + 1}`,
        caption: block.caption,
      }));
  }, [note]);

  const readTime = useMemo(
    () => (note ? estimateReadTime(note.body, note.summary) : ''),
    [note]
  );

  const components: PortableTextComponents = useMemo(
    () => ({
      block: {
        h2: ({ children }) => (
          <h2 className="max-w-[740px] text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-11 mb-4">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="max-w-[740px] text-lg font-bold text-slate-900 tracking-tight mt-8 mb-3">
            {children}
          </h3>
        ),
        h4: ({ children }) => (
          <h4 className="max-w-[740px] text-base font-semibold text-slate-900 mt-6 mb-2">
            {children}
          </h4>
        ),
        normal: ({ children }) => (
          <p className="max-w-[740px] text-[15.5px] sm:text-base text-slate-700 leading-[1.8] mb-4">
            {children}
          </p>
        ),
        blockquote: ({ children }) => (
          <blockquote className="max-w-[740px] border-l-2 border-sky-600/60 pl-5 py-0.5 my-7 text-sm sm:text-[15px] text-slate-600 leading-[1.75]">
            {children}
          </blockquote>
        ),
      },
      list: {
        bullet: ({ children }) => (
          <ul className="max-w-[740px] my-5 space-y-2 list-disc pl-5 text-[15px] sm:text-base text-slate-700 leading-[1.75] marker:text-slate-400">
            {children}
          </ul>
        ),
        number: ({ children }) => (
          <ol className="max-w-[740px] my-5 space-y-2 list-decimal pl-5 text-[15px] sm:text-base text-slate-700 leading-[1.75] marker:text-slate-500">
            {children}
          </ol>
        ),
      },
      marks: {
        strong: ({ children }) => (
          <strong className="font-semibold text-slate-900">{children}</strong>
        ),
        code: ({ children }) => (
          <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 text-[0.875em] font-mono">
            {children}
          </code>
        ),
        link: ({ value, children }) => (
          <a
            href={value?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-700 hover:text-sky-900 underline decoration-sky-300 underline-offset-4 transition-colors"
          >
            {children}
          </a>
        ),
      },
      types: {
        mathBlock: ({ value }) => (
          <div className="max-w-[740px]">
            <MathBlock
              label={value?.label}
              latex={value?.latex || ''}
              note={value?.note}
            />
          </div>
        ),
        image: ({ value }) => {
          const url = value?.asset?.url;
          if (!url) return null;
          const idx = bodyImages.findIndex((img) => img.src === url);
          return (
            <figure className="my-8">
              <div
                onClick={() => setLightboxIndex(idx >= 0 ? idx : 0)}
                className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 sm:p-4 cursor-zoom-in group overflow-hidden"
              >
                <img
                  src={url}
                  alt={value?.caption || note?.title || 'Figure'}
                  className="w-full h-auto max-h-[520px] object-contain bg-white rounded border border-slate-200/60 mx-auto transition-opacity duration-200 group-hover:opacity-95"
                  referrerPolicy="no-referrer"
                />
              </div>
              {value?.caption && (
                <figcaption className="mt-2.5 text-xs italic text-slate-500 leading-relaxed">
                  {value.caption}
                </figcaption>
              )}
            </figure>
          );
        },
      },
    }),
    [bodyImages, note?.title]
  );

  const hasPdf = Boolean(note?.pdfUrl);

  return (
    <>
      <Navbar siteInfo={siteInfo} />

      <main className="flex-1 relative z-10">
        {/* ================= BLUEPRINT HEADER BAND (880px Rail) ================= */}
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="pt-28 sm:pt-32 pb-10 sm:pb-12 px-5 sm:px-6 bg-gradient-to-b from-white/55 via-transparent to-transparent"
        >
          <div className="max-w-[880px] mx-auto">
            <Link
              to="/research"
              className="inline-block text-sm font-medium text-slate-500 hover:text-slate-900 mb-6 sm:mb-7 transition-colors"
            >
              ← Back to Research
            </Link>

            {loading ? (
              <div className="animate-pulse space-y-4 max-w-[660px]">
                <div className="h-3 w-44 bg-slate-300/70 rounded" />
                <div className="h-9 w-5/6 bg-slate-300/70 rounded" />
                <div className="h-4 w-full bg-slate-200 rounded" />
                <div className="h-4 w-3/4 bg-slate-200 rounded" />
              </div>
            ) : !note ? (
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Research note not found
                </h1>
                <p className="text-sm text-slate-600 mt-2">
                  This monograph may have been unpublished or its URL slug changed.
                </p>
              </div>
            ) : (
              <div
                className={
                  hasPdf
                    ? 'grid grid-cols-1 md:grid-cols-[1fr_168px] gap-8 lg:gap-12 items-start'
                    : 'block'
                }
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 mb-3">
                    {note.domain || 'Research Note'} · {formatMonthYear(note.publishedAt)}
                  </p>

                  <h1 className="text-3xl sm:text-[2.45rem] font-bold text-slate-900 tracking-tight leading-[1.15] mb-4">
                    {note.title}
                  </h1>

                  {note.summary && (
                    <p className="text-base sm:text-[17px] text-slate-600 leading-[1.68] mb-6 max-w-[660px]">
                      {note.summary}
                    </p>
                  )}

                  {(note.role || note.supervision) && (
                    <div className="text-sm text-slate-500 space-y-1">
                      {note.role && (
                        <p className="text-slate-800 font-medium">{note.role}</p>
                      )}
                      {note.supervision && (
                        <p className="text-xs text-slate-500">{note.supervision}</p>
                      )}
                    </div>
                  )}

                  {hasPdf && note.pdfUrl && (
                    <div className="pt-4 md:hidden">
                      <a
                        href={note.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-sky-700 hover:text-sky-900 underline decoration-sky-300 underline-offset-4 transition-colors"
                      >
                        Open full report (PDF) ↗
                      </a>
                    </div>
                  )}
                </div>

                {hasPdf && note.pdfUrl && (
                  <ReportPreviewCard
                    pdfUrl={note.pdfUrl}
                    coverUrl={note.coverImageUrl}
                    title={note.title}
                    date={formatMonthYear(note.publishedAt)}
                  />
                )}
              </div>
            )}
          </div>
        </motion.header>

        {/* ================= FULL-BLEED WHITE READING CANVAS ================= */}
        {!loading && note && (
          <article className="w-full bg-white border-t border-slate-200 px-5 sm:px-6 pt-8 pb-20 sm:pt-10 sm:pb-24">
            <div className="max-w-[880px] mx-auto">
              {/* Metadata Strip (Matches HardwareArticle Specs Strip) */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 pb-8 border-b border-slate-200">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                    Domain
                  </dt>
                  <dd className="text-[13.5px] font-semibold text-slate-900 mt-1 leading-snug">
                    {note.domain || 'Engineering'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                    Published
                  </dt>
                  <dd className="text-[13.5px] font-semibold text-slate-900 mt-1 leading-snug tabular-nums">
                    {formatFullDate(note.publishedAt)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                    Length
                  </dt>
                  <dd className="text-[13.5px] font-semibold text-slate-900 mt-1 leading-snug tabular-nums">
                    {readTime}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                    Format
                  </dt>
                  <dd className="text-[13.5px] font-semibold text-slate-900 mt-1 leading-snug">
                    {hasPdf ? 'Web Note + PDF' : 'Web Monograph'}
                  </dd>
                </div>
              </dl>

              {/* Cover Banner (if cover exists without PDF, show it framed here) */}
              {note.coverImageUrl && !hasPdf && (
                <figure className="mt-9">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 sm:p-4 overflow-hidden">
                    <img
                      src={note.coverImageUrl}
                      alt={note.title}
                      className="w-full h-auto max-h-[480px] object-contain bg-white rounded border border-slate-200/60 mx-auto"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </figure>
              )}

              {/* Monograph Body */}
              <div className="mt-10 sm:mt-12">
                {Array.isArray(note.body) && note.body.length > 0 ? (
                  <PortableText value={note.body} components={components} />
                ) : (
                  <p className="max-w-[740px] text-sm text-slate-500 italic">
                    Full write-up pending.
                  </p>
                )}
              </div>

              {/* Quiet Document Colophon */}
              <footer className="mt-14 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
                <div className="leading-relaxed">
                  {note.tags && note.tags.length > 0 ? (
                    <p>
                      <span className="font-semibold text-slate-700">Topics: </span>
                      {note.tags.join(' · ')}
                    </p>
                  ) : (
                    <p>
                      <span className="font-semibold text-slate-700">Archive: </span>
                      Oscar A. Mpala · Research &amp; Lab Notes
                    </p>
                  )}
                </div>

                {hasPdf && note.pdfUrl ? (
                  <a
                    href={note.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-sky-700 hover:text-sky-900 underline decoration-sky-300 underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
                  >
                    Full Report (PDF) ↗
                  </a>
                ) : (
                  <Link
                    to="/research"
                    className="font-semibold text-slate-700 hover:text-slate-950 underline decoration-slate-300 underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
                  >
                    ← All Research Notes
                  </Link>
                )}
              </footer>
            </div>
          </article>
        )}
      </main>

      <ImageLightbox
        images={bodyImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <Footer />
    </>
  );
}
