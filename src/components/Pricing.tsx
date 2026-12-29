import React from 'react';
import { Check } from 'lucide-react';

interface PricingTier {
  name: string;
  tagline: string;
  price: string;
  popular?: boolean;
  includesPrevious?: string;
  features: string[];
  cta: string;
}

const tiers: PricingTier[] = [
  {
    name: 'Starter',
    tagline: 'For individuals, portfolios, and focused business landing pages.',
    price: '$100',
    features: [
      '1–5 custom responsive pages',
      'Clean contact & inquiry forms',
      'Direct WhatsApp & email handoff',
      'Foundational SEO & Search Console setup',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Professional',
    tagline: 'For service businesses that need interactive quotes, bookings, or CMS control.',
    price: '$250',
    popular: true,
    includesPrevious: 'Everything in Starter, plus:',
    features: [
      '5–10+ custom pages',
      'Interactive USD estimators & booking flows',
      'Structured WhatsApp lead briefs',
      'CMS / content management setup',
      'Analytics & third-party integrations',
      '30-day post-launch support',
    ],
    cta: 'Start a Project',
  },
  {
    name: 'Premium',
    tagline: 'For e-commerce stores, directories, and custom web applications.',
    price: '$500',
    includesPrevious: 'Everything in Professional, plus:',
    features: [
      'E-commerce or multi-vendor storefronts',
      'Local payment gateways (Paynow, EcoCash)',
      'Searchable directories & live filtering',
      'Customer accounts, dashboards & portals',
      'Offline-first PWA or custom workflows',
      'Priority support',
    ],
    cta: 'Discuss Your Project',
  },
];

const sharedFeatures = [
  'Responsive mobile-first layout',
  'Fast asset loading',
  'SEO-ready metadata',
  'Deployment & domain setup',
  'Post-launch handover',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 relative scroll-mt-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-14">
          <p className="text-sm font-medium text-slate-500 mb-2">
            Transparent pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Simple pricing, built around your{' '}
            <span className="text-sky-600">scope.</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Use these tiers as a starting point. Every build is scoped around what your business actually needs, with a plain upfront quote before work starts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch mb-10">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col justify-between rounded-2xl p-8 transition-colors duration-200 ${
                tier.popular
                  ? 'bg-white border-2 border-sky-600 shadow-sm'
                  : 'bg-white border border-slate-200 shadow-xs hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                    {tier.name}
                  </h3>
                  {tier.popular && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-sky-50 text-sky-700 border border-sky-200/80">
                      Most popular
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-6 min-h-[42px]">
                  {tier.tagline}
                </p>

                <div className="mb-6 pb-6 border-b border-slate-100">
                  <span className="block text-xs font-medium text-slate-400 mb-1">
                    Starting at
                  </span>
                  <span className="text-4xl font-extrabold text-slate-900 tracking-tight tabular-nums">
                    {tier.price}
                  </span>
                </div>

                {tier.includesPrevious && (
                  <p className="text-xs font-semibold text-slate-500 mb-3.5">
                    {tier.includesPrevious}
                  </p>
                )}

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                    >
                      <Check className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`w-full py-3 px-5 rounded-xl text-sm font-semibold text-center transition-colors mt-auto ${
                  tier.popular
                    ? 'bg-sky-600 hover:bg-sky-700 text-white'
                    : 'bg-slate-100 hover:bg-slate-200/80 text-slate-900'
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Shared Baseline */}
        <div className="bg-white border border-slate-200 rounded-2xl px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs">
          <span className="text-xs font-semibold text-slate-900 shrink-0">
            Included in every build
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-600">
            {sharedFeatures.map((feature, idx) => (
              <React.Fragment key={feature}>
                <span>{feature}</span>
                {idx < sharedFeatures.length - 1 && (
                  <span className="text-slate-300 hidden sm:inline">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
