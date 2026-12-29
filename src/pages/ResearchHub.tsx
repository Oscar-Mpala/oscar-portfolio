import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  sanityClient,
  isSanityConfigured,
  RESEARCH_LIST_QUERY,
  type ResearchNote,
} from '../lib/sanity';

interface ResearchHubProps {
  siteInfo: any;
}

function formatMonthYear(dateStr?: string): string {
  if (!dateStr) return 'Unpublished';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export default function ResearchHub({ siteInfo }: ResearchHubProps) {
  const [notes, setNotes] = useState<ResearchNote[]>([]);
  const [loading, setLoading] = useState(isSanityConfigured);
  const [selectedDomain, setSelectedDomain] = useState<string>('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!sanityClient) {
      setLoading(false);
      return;
    }

    let active = true;
    sanityClient
      .fetch<ResearchNote[]>(RESEARCH_LIST_QUERY)
      .then((data) => {
        if (active) setNotes(data || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const domainCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const note of notes) {
      if (note.domain) {
        map.set(note.domain, (map.get(note.domain) ?? 0) + 1);
      }
    }
    return [
      { label: 'All', count: notes.length },
      ...Array.from(map.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, [notes]);

  const visibleNotes = useMemo(
    () =>
      selectedDomain === 'All'
        ? notes
        : notes.filter((n) => n.domain === selectedDomain),
    [notes, selectedDomain]
  );

  return (
    <>
      <Navbar siteInfo={siteInfo} />

      <main className="flex-1 relative z-10 pt-28 sm:pt-32 pb-24 px-5 sm:px-6">
        <div className="max-w-[880px] mx-auto">
          {/* Editorial Header */}
          <motion.header
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="mb-10"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 mb-3">
              Research &amp; Lab Notes
            </p>
            <h1 className="text-3xl sm:text-[2.6rem] font-bold text-slate-900 tracking-tight leading-[1.12] mb-3.5">
              Engineering <span className="text-sky-600">Notes</span>
            </h1>
            <p className="text-base sm:text-[17px] text-slate-600 max-w-[640px] leading-[1.68]">
              Benchtop findings, circuit analyses, and short technical monographs from ongoing hardware and embedded systems work.
            </p>

            {/* Segmented Filter Bar (Matches /projects pill bar) */}
            {!loading && domainCounts.length > 1 && (
              <div className="mt-7 inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white/90 backdrop-blur-sm rounded-full border border-slate-200/90 shadow-xs">
                {domainCounts.map(({ label, count }) => {
                  const isActive = selectedDomain === label;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setSelectedDomain(label)}
                      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                      }`}
                    >
                      <span>{label}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </motion.header>

          {/* Content Area */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 animate-pulse"
                >
                  <div className="h-3 w-40 bg-slate-200 rounded mb-4" />
                  <div className="h-6 w-2/3 bg-slate-200 rounded mb-3" />
                  <div className="h-4 w-full bg-slate-100 rounded mb-2" />
                  <div className="h-4 w-4/5 bg-slate-100 rounded" />
                </div>
              ))}
            </div>
          ) : !isSanityConfigured ? (
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8">
              <div className="border-l-2 border-sky-600/70 pl-5 py-0.5 max-w-[680px]">
                <h2 className="text-base font-semibold text-slate-900">
                  Sanity CMS not connected yet
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Add <code className="font-mono text-xs">VITE_SANITY_PROJECT_ID</code> and{' '}
                  <code className="font-mono text-xs">VITE_SANITY_DATASET</code> to{' '}
                  <code className="font-mono text-xs">.env.local</code> and restart Vite.
                </p>
              </div>
            </div>
          ) : visibleNotes.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/90 p-8 text-center">
              <p className="text-sm text-slate-500">
                No published research notes in this domain yet.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {visibleNotes.map((note, idx) => (
                <motion.article
                  key={note._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: idx * 0.04 }}
                >
                  <Link
                    to={`/research/${note.slug}`}
                    className={`group block bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-sky-300 hover:shadow-md transition-all duration-200 p-6 sm:p-8 ${
                      note.coverImageUrl
                        ? 'grid grid-cols-1 md:grid-cols-[1fr_210px] gap-6 items-center'
                        : ''
                    }`}
                  >
                    <div className="min-w-0">
                      {/* Meta Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                          <span className="text-slate-600">{note.domain || 'Research'}</span>
                          {' · '}
                          {formatMonthYear(note.publishedAt)}
                        </p>

                        {note.pdfUrl && (
                          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-sky-700">
                            PDF Attached
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h2 className="text-xl sm:text-[1.4rem] font-bold text-slate-900 tracking-tight leading-snug group-hover:text-sky-700 transition-colors">
                        {note.title}
                      </h2>

                      {/* Summary */}
                      {note.summary && (
                        <p className="text-sm sm:text-[15.5px] text-slate-600 mt-2.5 leading-[1.7] max-w-[660px] line-clamp-3">
                          {note.summary}
                        </p>
                      )}

                      {/* Footer Meta & CTA */}
                      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                        <div className="text-xs text-slate-400 truncate max-w-[70%]">
                          {note.tags && note.tags.length > 0
                            ? note.tags.join(' · ')
                            : note.role || note.supervision || 'Technical Monograph'}
                        </div>
                        <span className="text-xs font-semibold text-sky-700 group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                          Read note →
                        </span>
                      </div>
                    </div>

                    {/* Optional Cover Thumbnail */}
                    {note.coverImageUrl && (
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-2 overflow-hidden">
                        <img
                          src={note.coverImageUrl}
                          alt={note.title}
                          className="w-full aspect-[16/10] object-cover rounded bg-white"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
