import { motion } from 'motion/react';

interface SkillsProps {
  skills?: string[];
}

interface CapabilityTrack {
  index: string;
  title: string;
  summary: string;
  tools: string[];
}

const CAPABILITIES: CapabilityTrack[] = [
  {
    index: '01',
    title: 'Web & E-Commerce',
    summary: 'Storefronts, booking flows, and local payment integrations.',
    tools: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'WordPress',
      'WooCommerce',
      'Dokan',
      'Paynow API',
    ],
  },
  {
    index: '02',
    title: 'Apps, Backends & Data',
    summary: 'Dashboards, databases, and offline-ready web apps.',
    tools: [
      'Node.js',
      'PostgreSQL',
      'MySQL',
      'Firebase',
      'IndexedDB',
      'Sanity CMS',
      'REST APIs',
    ],
  },
  {
    index: '03',
    title: 'Embedded & Hardware',
    summary: 'Microcontroller firmware, motor switchgear, and circuit design.',
    tools: [
      'ATmega328P',
      'ESP32',
      'Raspberry Pi',
      'C / C++',
      'Proteus',
      '3-Phase DOL',
      'Analog & RF',
    ],
  },
];

export default function Skills(_props: SkillsProps) {
  return (
    <section id="skills" className="py-20 relative scroll-mt-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Capabilities &amp; <span className="text-sky-600">Stack</span>
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            The core systems and tools behind my commercial web builds and engineering work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="bg-white border border-slate-200 rounded-2xl shadow-xs divide-y divide-slate-200 overflow-hidden"
        >
          {CAPABILITIES.map((track) => (
            <div
              key={track.title}
              className="group p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center hover:bg-slate-50/50 transition-colors"
            >
              {/* Left: Index, Domain & One-Line Scope */}
              <div className="lg:col-span-5 flex items-baseline gap-4">
                <span className="text-xs font-semibold text-sky-600 tabular-nums shrink-0">
                  {track.index}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                    {track.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                    {track.summary}
                  </p>
                </div>
              </div>

              {/* Right: Clean Rectangular Tool Grid */}
              <div className="lg:col-span-7 flex flex-wrap gap-2 pl-8 lg:pl-0">
                {track.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/90 text-[13px] font-medium text-slate-700 group-hover:bg-white group-hover:border-slate-300/80 transition-colors whitespace-nowrap"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
