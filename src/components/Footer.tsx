import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';

type PlatformKey = 'github' | 'linkedin' | 'instagram' | 'facebook';

interface SocialLink {
  platform: PlatformKey;
  label: string;
  handle: string;
  href: string;
  hoverColor: string;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Engineering', to: '/projects?tab=hardware' },
  { label: 'Research', to: '/research' },
];

const WORK_SOCIALS: SocialLink[] = [
  {
    platform: 'github',
    label: 'GitHub',
    handle: 'Oscar-Mpala',
    href: 'https://github.com/Oscar-Mpala',
    hoverColor: 'group-hover:text-[#181717]',
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    handle: 'oscarmpala05',
    href: 'https://www.linkedin.com/in/oscarmpala05/',
    hoverColor: 'group-hover:text-[#0A66C2]',
  },
  {
    platform: 'instagram',
    label: 'Instagram (Work)',
    handle: '@oscarmpala.dev',
    href: 'https://www.instagram.com/oscarmpala.dev/',
    hoverColor: 'group-hover:text-[#E1306C]',
  },
  {
    platform: 'facebook',
    label: 'Facebook (Work)',
    handle: '@oscarmpala.dev',
    href: 'https://www.facebook.com/oscarmpala.dev/',
    hoverColor: 'group-hover:text-[#1877F2]',
  },
];

const PERSONAL_SOCIALS: SocialLink[] = [
  {
    platform: 'instagram',
    label: 'Instagram (Personal)',
    handle: '@oscarmpala05',
    href: 'https://www.instagram.com/oscarmpala05/',
    hoverColor: 'group-hover:text-[#E1306C]',
  },
  {
    platform: 'facebook',
    label: 'Facebook (Personal)',
    handle: '@oscarmpala05',
    href: 'https://www.facebook.com/oscarmpala05/',
    hoverColor: 'group-hover:text-[#1877F2]',
  },
];

function BrandIcon({
  platform,
  className = '',
}: {
  platform: PlatformKey;
  className?: string;
}) {
  switch (platform) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
  }
}

function SocialItem({ item }: { item: SocialLink }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="me noopener noreferrer"
      aria-label={`${item.label} (${item.handle})`}
      className="group inline-flex items-center gap-2 py-0.5 text-[13px] font-medium text-slate-500 hover:text-slate-900 transition-colors duration-200 w-fit"
    >
      <BrandIcon
        platform={item.platform}
        className={`w-3.5 h-3.5 shrink-0 text-slate-400 transition-colors duration-200 ${item.hoverColor}`}
      />
      <span>{item.handle}</span>
    </a>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-white border-t border-slate-200/90 pt-8 sm:pt-10 pb-7 px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Rounded Architectural Card */}
        <div className="relative rounded-[28px] sm:rounded-[36px] bg-[#f4f5f7] border border-slate-200/80 overflow-hidden pt-10 sm:pt-12">
          {/* Top Multi-Column Grid */}
          <div className="px-6 sm:px-10 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-8">
            {/* Bio & Identity */}
            <div className="lg:col-span-3 space-y-3">
              <Link
                to="/"
                onClick={scrollToTop}
                className="inline-block text-lg font-extrabold tracking-tight text-sky-600"
              >
                &lt;OM&gt;
              </Link>
              <p className="text-[15px] font-medium text-slate-800 leading-snug max-w-[260px]">
                Oscar A. Mpala is a full-stack web developer &amp; Electronic Engineering student at NUST.
              </p>
            </div>

            {/* Site Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold text-slate-900 mb-3.5">
                Explore
              </h3>
              <ul className="space-y-2 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-slate-500 hover:text-slate-900 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bare Icon + Handle Grid (Work & Personal) */}
            <div className="lg:col-span-4 space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-slate-900 mb-3">
                  Work &amp; Dev
                </h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {WORK_SOCIALS.map((item) => (
                    <SocialItem key={item.href} item={item} />
                  ))}
                </div>
              </div>

              <div className="pt-1">
                <h3 className="text-xs font-semibold text-slate-900 mb-2.5">
                  Personal
                </h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {PERSONAL_SOCIALS.map((item) => (
                    <SocialItem key={item.href} item={item} />
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Contact Actions */}
            <div className="lg:col-span-3 space-y-5 lg:justify-self-end">
              <a
                href="https://wa.me/263790912255?text=Hi%20Oscar%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20get%20in%20touch."
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="inline-flex items-center gap-2.5">
                  <span className="text-lg font-bold tracking-tight text-sky-600 group-hover:text-sky-700 transition-colors">
                    WhatsApp Me
                  </span>
                  <span className="w-6 h-6 rounded-full bg-sky-600 text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Business · +263 79 091 2255
                </p>
              </a>

              <a
                href="mailto:oscaranashempala@gmail.com"
                className="group block"
              >
                <div className="inline-flex items-center gap-2.5">
                  <span className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-sky-700 transition-colors">
                    Email Oscar
                  </span>
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center transition-all duration-200 group-hover:bg-sky-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5 break-all">
                  oscaranashempala@gmail.com
                </p>
              </a>
            </div>
          </div>

          {/* Edge-to-Edge Cropped Wordmark */}
          <div
            aria-hidden="true"
            style={{ containerType: 'inline-size' }}
            className="mt-10 sm:mt-14 w-full select-none pointer-events-none leading-none"
          >
            <div className="font-extrabold tracking-[-0.055em] text-slate-900 text-[18.4cqw] leading-[0.8] translate-y-[7%] whitespace-nowrap text-center">
              oscarmpala
            </div>
          </div>
        </div>

        {/* Bottom Utility Strip (Aligned Flush to Card Inner Rails) */}
        <div className="pt-6 px-6 sm:px-10 md:px-12 grid grid-cols-1 sm:grid-cols-3 items-center gap-4 text-xs text-slate-500">
          <p className="text-center sm:text-left order-2 sm:order-1">
            © {new Date().getFullYear()} Oscar Anashe Mpala
          </p>

          <div className="flex justify-center order-1 sm:order-2">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white font-semibold tracking-wide hover:bg-sky-600 shadow-xs transition-all duration-200 cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <p className="text-center sm:text-right text-slate-500 order-3">
            Bulawayo, Zimbabwe
          </p>
        </div>
      </div>
    </footer>
  );
}
