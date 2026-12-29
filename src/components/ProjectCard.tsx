import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProjectCategory } from '../mockData';

interface ProjectCardProps {
  project: {
    id: string | number;
    category?: ProjectCategory;
    title: string;
    shortDesc: string;
    techStack: string[];
    thumbnailUrl: string;
    liveUrl?: string;
  };
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const hasLiveUrl = Boolean(project.liveUrl?.trim());
  const isHardware = project.category === 'hardware';

  const primaryLabel = isHardware
    ? hasLiveUrl ? 'Read Docs' : 'View Documentation'
    : hasLiveUrl ? 'Case Study' : 'View Case Study';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="h-full"
    >
      <motion.div whileHover="hover" initial="initial" className="h-full">
        <div className="relative bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-sky-300 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col h-full">
          {/* Stretched link keeps the entire card clickable without nesting <a> tags */}
          <Link
            to={`/project/${project.id}`}
            aria-label={`View ${project.title} ${isHardware ? 'documentation' : 'case study'}`}
            className="absolute inset-0 z-10"
          />

          {/* Image Section - Locked to 16:9 Aspect Ratio */}
          <div className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-100">
            {/* Hover Overlay & Action Buttons */}
            <motion.div
              variants={{
                initial: { opacity: 0 },
                hover: { opacity: 1 }
              }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-slate-900/40 z-20 flex items-center justify-center backdrop-blur-sm pointer-events-none px-4"
            >
              <motion.div
                variants={{
                  initial: { y: 20, pointerEvents: 'none' as const },
                  hover: { y: 0, pointerEvents: 'auto' as const }
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={
                  hasLiveUrl
                    ? 'grid grid-cols-2 gap-3 w-full max-w-[336px]'
                    : 'flex items-center justify-center'
                }
              >
                <Link
                  to={`/project/${project.id}`}
                  className="bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold py-2.5 px-5 rounded-full shadow-lg flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  {primaryLabel} <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>

                {hasLiveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-slate-100 text-slate-900 text-sm font-bold py-2.5 px-5 rounded-full shadow-lg flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Live Site <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                )}
              </motion.div>
            </motion.div>

            <motion.img
              variants={{
                initial: { scale: 1 },
                hover: { scale: 1.05 }
              }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              src={project.thumbnailUrl}
              alt={project.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Content Section */}
          <div className="p-8 flex-1 flex flex-col">
            <motion.h3
              variants={{
                initial: { color: '#0f172a' },
                hover: { color: '#0284c7' }
              }}
              transition={{ duration: 0.2 }}
              className="text-2xl font-bold mb-3"
            >
              {project.title}
            </motion.h3>
            <p className="text-slate-600 mb-6 leading-relaxed flex-1">
              {project.shortDesc}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto">
              {project.techStack.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-xs font-bold text-sky-700 bg-sky-50 rounded-full border border-sky-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
