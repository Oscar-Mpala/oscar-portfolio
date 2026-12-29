import React, { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import ProjectTabs from '../components/ProjectTabs';
import type { ProjectCategory } from '../mockData';

interface AllProjectsProps {
  projectsData: any[];
  siteInfo: any;
}

const VALID_TABS: ProjectCategory[] = ['website', 'webapp', 'hardware'];

export default function AllProjects({ projectsData, siteInfo }: AllProjectsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab') as ProjectCategory | null;
  const activeTab: ProjectCategory =
    tabParam && VALID_TABS.includes(tabParam) ? tabParam : 'website';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const handleTabChange = (tab: ProjectCategory) => {
    if (tab === 'website') {
      searchParams.delete('tab');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ tab }, { replace: true });
    }
  };

  const counts = useMemo(
    () => ({
      website: projectsData.filter((p) => (p.category ?? 'website') === 'website').length,
      webapp: projectsData.filter((p) => p.category === 'webapp').length,
      hardware: projectsData.filter((p) => p.category === 'hardware').length,
    }),
    [projectsData]
  );

  const filteredProjects = useMemo(
    () => projectsData.filter((p) => (p.category ?? 'website') === activeTab),
    [projectsData, activeTab]
  );

  return (
    <>
      <Navbar siteInfo={siteInfo} />
      <main className="flex-1 pt-32 pb-20 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              All <span className="text-sky-600">Projects</span>
            </h1>
            <p className="text-slate-600 font-medium max-w-2xl mx-auto text-lg">
              A complete archive of my client websites, interactive web apps, and engineering builds.
            </p>
          </motion.div>

          <ProjectTabs
            activeTab={activeTab}
            onChange={handleTabChange}
            counts={counts}
            layoutId="allProjectsActiveTab"
          />

          {filteredProjects.length > 0 ? (
            <>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </motion.div>

              {activeTab !== 'hardware' && (
                <div className="mt-12 text-center">
                  <Link
                    to="/#pricing"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-sky-600 transition-colors"
                  >
                    <span>Compare Starter, Professional &amp; Premium packages</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-xl mx-auto shadow-sm">
              <p className="text-slate-900 font-bold mb-1">Documentation in progress</p>
              <p className="text-slate-500 text-sm">
                Hardware schematics, equations, and full engineering write-ups are being added next.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
