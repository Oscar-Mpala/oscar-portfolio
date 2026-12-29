import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  ExternalLink,
  FileText,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Maximize2,
  MessageCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HardwareArticle from '../components/HardwareArticle';
import ImageLightbox, { type LightboxImage } from '../components/ImageLightbox';
import type { PackageTier, ProjectCaseStudy } from '../mockData';

const TIER_STYLES: Record<PackageTier, { label: string; className: string }> = {
  starter: {
    label: 'Starter',
    className:
      'bg-slate-100 text-slate-700 border-slate-200/90 hover:bg-slate-200/70',
  },
  professional: {
    label: 'Professional',
    className:
      'bg-sky-50 text-sky-700 border-sky-200/80 hover:bg-sky-100/80',
  },
  premium: {
    label: 'Premium',
    className:
      'bg-slate-900 text-white border-slate-900 hover:bg-slate-800',
  },
};

interface ProjectDetailProps {
  projectsData: any[];
  siteInfo: any;
}

export default function ProjectDetail({ projectsData, siteInfo }: ProjectDetailProps) {
  const { id } = useParams<{ id: string }>();
  const project = projectsData?.find((p) => String(p.id) === id) || projectsData?.[0];

  const backHref =
    project?.category && project.category !== 'website'
      ? `/projects?tab=${project.category}`
      : '/projects';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const gallery: string[] = project?.gallery?.length
    ? project.gallery
    : [
        project?.thumbnailUrl ||
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      ];

  const lightboxImages = useMemo<LightboxImage[]>(
    () =>
      gallery.map((src, idx) => ({
        src,
        alt: `${project?.title ?? 'Project'} screenshot ${idx + 1}`,
        caption: `${project?.title ?? 'Project'} — Screen ${idx + 1} of ${gallery.length}`,
      })),
    [gallery, project?.title]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    setDisplayedIndex(0);
    setIsLoading(false);
    setLightboxIndex(null);
  }, [id]);

  const handleImageChange = (newIndex: number) => {
    if (newIndex === activeIndex) return;
    setActiveIndex(newIndex);
    setIsLoading(true);
  };

  const prevImage = () => {
    handleImageChange(activeIndex === 0 ? gallery.length - 1 : activeIndex - 1);
  };

  const nextImage = () => {
    handleImageChange(activeIndex === gallery.length - 1 ? 0 : activeIndex + 1);
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-900">
        <p>Project not found.</p>
      </div>
    );
  }

  // Render the unified Engineering Monograph layout for hardware builds
  if (project.category === 'hardware' && project.article) {
    return (
      <>
        <Navbar siteInfo={siteInfo} />
        <HardwareArticle project={project} backHref={backHref} />
        <Footer />
      </>
    );
  }

  const tierBadge = project.packageTier
    ? TIER_STYLES[project.packageTier as PackageTier]
    : null;

  const caseStudy: ProjectCaseStudy | undefined = project.caseStudy;

  const whatsappBase =
    siteInfo?.whatsapp?.split('?')[0] || 'https://wa.me/263790912255';
  const whatsappText =
    caseStudy?.whatsappPrompt ||
    `Hi Oscar, I saw ${project.title} on oscarmpala.co.zw and would like to discuss a similar build.`;
  const whatsappInquiryUrl = `${whatsappBase}?text=${encodeURIComponent(whatsappText)}`;

  const hasLiveUrl = Boolean(project.liveUrl?.trim());
  const hasBriefDoc = Boolean(project.briefDocUrl?.trim());
  const hasGithub = Boolean(project.githubUrl?.trim());

  return (
    <>
      <Navbar siteInfo={siteInfo} />

      <main className="flex-1 pt-32 pb-24 relative z-10">
        <div className="container mx-auto px-6 max-w-4xl">
          <Link
            to={backHref}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-sky-600 mb-10 transition-colors font-semibold"
          >
            <ArrowLeft size={20} /> Back to Projects
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-9"
          >
            {/* Title, Tier Pill & Tech Stack */}
            <div className="text-center">
              {tierBadge && (
                <div className="mb-4 flex items-center justify-center gap-2.5">
                  <Link
                    to="/#pricing"
                    className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-medium border transition-colors ${tierBadge.className}`}
                  >
                    {tierBadge.label}
                  </Link>
                  {project.buildType === 'Client Build' && (
                    <span className="text-xs font-medium text-slate-500">
                      Client Build
                    </span>
                  )}
                </div>
              )}

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                {project.title}
              </h1>

              <div className="flex flex-wrap justify-center gap-2">
                {project.techStack.map((tag: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-4 py-1.5 text-xs font-bold text-sky-700 bg-sky-50 rounded-full border border-sky-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Image Carousel (Tap/Click to open Full-Screen Lightbox) */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm group w-full">
              <div
                onClick={() => setLightboxIndex(activeIndex)}
                className="aspect-video w-full relative flex items-center justify-center bg-slate-100 overflow-hidden cursor-zoom-in"
              >
                <img
                  src={gallery[displayedIndex]}
                  alt="Previous preview"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-300 ease-in-out ${
                    isLoading
                      ? 'blur-md scale-105 brightness-75'
                      : 'blur-0 scale-100 brightness-100'
                  }`}
                />
                <img
                  src={gallery[activeIndex]}
                  alt={`${project.title} preview ${activeIndex + 1}`}
                  onLoad={() => {
                    setIsLoading(false);
                    setDisplayedIndex(activeIndex);
                  }}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out z-10 ${
                    isLoading ? 'opacity-0' : 'opacity-100'
                  }`}
                  referrerPolicy="no-referrer"
                />
                {isLoading && (
                  <div className="absolute inset-0 flex items-center justify-center z-20 text-white drop-shadow-md">
                    <Loader2 className="w-10 h-10 animate-spin" />
                  </div>
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(activeIndex);
                  }}
                  aria-label="Inspect full screen"
                  className="absolute top-3 right-3 z-30 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-900/65 hover:bg-slate-900/85 text-white text-[11px] font-semibold backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Expand</span>
                </button>
              </div>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous slide"
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white text-slate-900 shadow-lg border border-slate-200 hover:scale-110 hover:bg-slate-50 transition-all z-30 cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next slide"
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white text-slate-900 shadow-lg border border-slate-200 hover:scale-110 hover:bg-slate-50 transition-all z-30 cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/40 backdrop-blur-sm z-30">
                    {gallery.map((_: any, idx: number) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => handleImageChange(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                          idx === activeIndex ? 'bg-white w-5' : 'bg-white/50 hover:bg-white'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Lead Summary */}
            <p className="text-lg sm:text-xl leading-relaxed text-slate-600 text-center max-w-3xl mx-auto px-2">
              {project.shortDesc}
            </p>

            {/* Single Calm Editorial Breakdown (No Duplicate Prose Block) */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7 sm:p-10">
              {caseStudy ? (
                <div className="space-y-7">
                  <p className="text-base sm:text-[17px] text-slate-800 leading-relaxed">
                    {caseStudy.bottleneck}
                  </p>

                  <div>
                    <h2 className="text-sm font-semibold text-slate-900 mb-3.5">
                      What was built
                    </h2>
                    <ul className="space-y-2.5 text-[15px] text-slate-600 leading-relaxed">
                      {caseStudy.solution.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-slate-100 text-[15px] text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-900">Local fit: </span>
                    {caseStudy.localIntegration}
                  </div>
                </div>
              ) : (
                <p className="whitespace-pre-line leading-relaxed text-slate-600 text-[15.5px] sm:text-base">
                  {project.longDesc ||
                    'Detailed project documentation and architecture overview goes here.'}
                </p>
              )}
            </section>

            {/* Clean Conversion Banner */}
            <section className="bg-slate-900 text-white rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
              <div className="max-w-md">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                  Want a similar site for your business?
                </h2>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  {tierBadge ? (
                    <>
                      Built under the{' '}
                      <Link
                        to="/#pricing"
                        className="text-white font-medium underline decoration-slate-500 underline-offset-4 hover:decoration-sky-400 transition-colors"
                      >
                        {tierBadge.label} tier
                      </Link>{' '}
                      — message on WhatsApp to discuss your scope and timeline.
                    </>
                  ) : (
                    'Message on WhatsApp to discuss your scope, features, and timeline.'
                  )}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                {hasLiveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 text-sm font-bold transition-colors whitespace-nowrap"
                  >
                    <span>{caseStudy?.ctaLabel || 'Open Live Site'}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                )}

                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Request Similar Build</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </section>

            {/* Quiet Supporting Links */}
            {(hasBriefDoc || hasGithub) && (
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
                {hasBriefDoc && (
                  <a
                    href={project.briefDocUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium hover:text-slate-900 underline-offset-4 hover:underline transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Project Brief (PDF)</span>
                  </a>
                )}

                {hasGithub && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium hover:text-slate-900 underline-offset-4 hover:underline transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Source on GitHub</span>
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <ImageLightbox
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => {
          setLightboxIndex(nextIdx);
          handleImageChange(nextIdx);
        }}
      />

      <Footer />
    </>
  );
}
