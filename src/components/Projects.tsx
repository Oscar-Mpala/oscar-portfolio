import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectTabs from './ProjectTabs';
import { ProjectCategory } from '../mockData';

interface ProjectsProps {
  projects: any[];
}

export default function Projects({ projects }: ProjectsProps) {
  const [activeTab, setActiveTab] = useState<ProjectCategory>('website');

  // Default missing categories to 'website' so older cached projects never disappear
  const counts = useMemo(
    () => ({
      website: projects.filter((p) => (p.category ?? 'website') === 'website').length,
      webapp: projects.filter((p) => p.category === 'webapp').length,
      hardware: projects.filter((p) => p.category === 'hardware').length
    }),
    [projects]
  );

  const filteredProjects = useMemo(
    () => projects.filter((p) => (p.category ?? 'website') === activeTab),
    [projects, activeTab]
  );

  const featuredProjects = filteredProjects.slice(0, 2);

  const viewAllHref =
    activeTab === 'website' ? '/projects' : `/projects?tab=${activeTab}`;

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Featured <span className="text-sky-600">Projects</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Commercial client websites, interactive web apps, and embedded engineering builds.
          </p>
        </motion.div>

        <ProjectTabs
          activeTab={activeTab}
          onChange={setActiveTab}
          counts={counts}
          layoutId="homeActiveProjectTab"
        />

        {featuredProjects.length > 0 ? (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10"
          >
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-xl mx-auto shadow-sm">
            <p className="text-slate-900 font-bold mb-1">Documentation in progress</p>
            <p className="text-slate-500 text-sm">
              Hardware schematics, equations, and full engineering write-ups are being added next.
            </p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Link
            to={viewAllHref}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-slate-200 hover:border-sky-300 text-slate-800 hover:text-sky-700 font-bold rounded-full transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
          >
            View All Projects <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
