import { motion } from 'motion/react';
import { ArrowDownToLine, Github, Linkedin, Mail } from 'lucide-react';

interface AboutProps {
  bio: string;
}

export default function About({ bio }: AboutProps) {
  return (
    <section id="about" className="py-16 relative scroll-mt-24">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-slate-300/70 to-transparent" />

      <div className="container mx-auto px-6 max-w-6xl mt-8">
        <div className="flex flex-col-reverse lg:flex-row items-stretch gap-8 lg:gap-10">
          {/* Content Side (Left) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="w-full lg:w-1/2"
          >
            <div className="h-full bg-white border border-slate-200 p-8 md:p-10 rounded-2xl shadow-xs flex flex-col">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-3 tracking-tight">
                Oscar A. Mpala
              </h2>

              <h3 className="text-sm sm:text-base text-slate-500 font-medium mb-6">
                Engineering <span className="text-slate-300 mx-1.5">·</span> Software{' '}
                <span className="text-slate-300 mx-1.5">·</span> Web Development
              </h3>

              <div className="text-slate-600 text-base sm:text-[17px] leading-[1.75] whitespace-pre-line mb-8 flex-1">
                {bio}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-100 mt-auto">
                <div className="flex items-center gap-5">
                  <a
                    href="https://www.linkedin.com/in/oscarmpala05/"
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-slate-400 hover:text-sky-600 transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="https://github.com/Oscar-Mpala"
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="GitHub"
                    className="text-slate-400 hover:text-slate-900 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="mailto:oscaranashempala@gmail.com"
                    aria-label="Email Oscar"
                    className="text-slate-400 hover:text-sky-600 transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>

                <a
                  href="/Oscar_Mpala_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-sky-700 transition-colors"
                >
                  <span>Resume / CV</span>
                  <ArrowDownToLine className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Image Side (Right) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.06 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-xs bg-slate-100">
              <img
                src="/oscar-mpala-developer.webp"
                alt="Oscar A. Mpala"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
