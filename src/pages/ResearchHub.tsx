import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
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
  if (!dateStr) return 'Draft';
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
            <p className="text-sm font-medium text-slate-500 mb-2">
              Research &amp; lab notes
            </p>
            <h1 className="text-3xl sm:text-[2.6rem] font-extrabold text-slate-900 tracking-tight leading-[1.12] mb-3.5">
              Engineering <span className="text-sky-600">Notes</span>
            </h1>
            <p className="text-base sm:text-[17px] text-slate-600 max-w-[620px] leading-[1.68]">
              Benchtop findings, circuit analyses, and short technical monographs from ongoing hardware and embedded systems work.
            </p>

            {/* Minimalist Underline Filter Bar (Matches ProjectTabs) */}
            {!loading && domainCounts.length > 1 && (
              <div className="mt-8 border-b border-slate-300/80 overflow-x-auto">
                <div
                  role="tablist"
                  aria-label="Research domains"
                  className="inline-flex items-center gap-6 sm:gap-8"
                >
                  {domainCounts.map(({ label, count }) => {
                    const isActive = selectedDomain === label;
                    return (
                      <button
                        key={label}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedDomain(label)}
                        className={`relative pb-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'text-slate-900 font-semibold'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <span className="inline-flex items-baseline gap-1.5">
                          <span>{label}</span>
                          <span
                            className={`text-xs tabular-nums transition-colors ${
                              isActive ? 'text-sky-600' : 'text-slate-400'
                            }`}
                          >
                            {count}
                          </span>
                        </span>

                        {isActive && (
                          <motion.span
                            layoutId="researchDomainTab"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            className="absolute left-0 right-0 -bottom-px h-[2px] bg-sky-600 rounded-full"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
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
                  <div className="h-3.5 w-36 bg-slate-200 rounded mb-4" />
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
                        ? 'grid grid-cols-1 sm:grid-cols-[1fr_112px] gap-6 sm:gap-8 items-center'
                        : ''
                    }`}
                  >
                    <div className="min-w-0">
                      {/* Quiet Meta Row */}
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 mb-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium border border-slate-200/80">
                          {note.domain || 'Research'}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span>{formatMonthYear(note.publishedAt)}</span>
                        {note.pdfUrl && (
                          <>
                            <span className="text-slate-300">·</span>
                            <span className="inline-flex items-center gap-1 text-sky-700 font-medium">
                              <FileText className="w-3.5 h-3.5" />
                              PDF included
                            </span>
                          </>
                        )}
                      </div>

                      {/* Title */}
                      <h2 className="text-xl sm:text-[1.4rem] font-bold text-slate-900 tracking-tight leading-snug group-hover:text-sky-700 transition-colors">
                        {note.title}
                      </h2>

                      {/* Summary */}
                      {note.summary && (
                        <p className="text-sm sm:text-[15.5px] text-slate-600 mt-2.5 leading-[1.7] max-w-[640px] line-clamp-3">
                          {note.summary}
                        </p>
                      )}

                      {/* Footer Meta & CTA */}
                      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                        <div className="text-xs text-slate-400 truncate max-w-[72%]">
                          {note.tags && note.tags.length > 0
                            ? note.tags.join(' · ')
                            : note.role || note.supervision || 'Technical Monograph'}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                          <span>Read note</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>

                    {/* Natural Vertical A4 Cover Silhouette */}
                    {note.coverImageUrl && (
                      <div className="hidden sm:block w-[112px] aspect-[1/1.414] rounded-md border border-slate-200 bg-white shadow-xs overflow-hidden shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:border-sky-300">
                        <img
                          src={note.coverImageUrl}
                          alt={`${note.title} cover`}
                          className="w-full h-full object-cover object-top bg-white"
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
