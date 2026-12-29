import React, { useState, useEffect } from 'react';
import NotFound from './pages/NotFound';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import AdminDashboard from './pages/AdminDashboard';
import AllProjects from './pages/AllProjects';
import ResearchHub from './pages/ResearchHub';
import ResearchDetail from './pages/ResearchDetail';

import {
  initialSiteInfo,
  initialHeroData,
  initialAboutData,
  initialSkillsData,
  initialProjectsData,
} from './mockData';

const NAVBAR_OFFSET = 96;

const useReferralTracking = () => {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const refCode = params.get('ref');

    // Nuke the old permanent storage bug
    localStorage.removeItem('affiliate_ref');

    // If they have a new referral link, save it to the temporary session ONLY
    if (refCode) {
      sessionStorage.setItem('affiliate_ref', refCode);
    }
  }, []);
};

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -15 }}
    transition={{ duration: 0.3, ease: 'easeInOut' }}
    className="flex flex-col flex-1"
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = ({
  siteInfo,
  setSiteInfo,
  heroData,
  setHeroData,
  aboutData,
  setAboutData,
  skillsData,
  setSkillsData,
  projectsData,
  setProjectsData,
}: any) => {
  const location = useLocation();

  // Reliable cross-page & same-page hash scrolling (waits for AnimatePresence mode="wait")
  useEffect(() => {
    if (!location.hash) return;

    const targetId = location.hash.slice(1);
    if (!targetId) return;

    let cancelled = false;
    let rafId = 0;
    let settleTimer: number | undefined;
    const startTime = performance.now();

    const scrollToTarget = (el: HTMLElement) => {
      const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: 'smooth',
      });
    };

    const tryScroll = () => {
      if (cancelled) return;

      const el = document.getElementById(targetId);
      if (el) {
        settleTimer = window.setTimeout(() => {
          if (cancelled) return;
          const freshEl = document.getElementById(targetId);
          if (freshEl) scrollToTarget(freshEl);
        }, 60);
        return;
      }

      if (performance.now() - startTime < 1500) {
        rafId = window.requestAnimationFrame(tryScroll);
      } else if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    rafId = window.requestAnimationFrame(tryScroll);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
    };
  }, [location.pathname, location.hash, location.key]);

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        if (!window.location.hash) {
          window.scrollTo(0, 0);
        }
      }}
    >
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <Home
                siteInfo={siteInfo}
                heroData={heroData}
                aboutData={aboutData}
                skillsData={skillsData}
                projectsData={projectsData}
              />
            </PageWrapper>
          }
        />
        <Route
          path="/projects"
          element={
            <PageWrapper>
              <AllProjects projectsData={projectsData} siteInfo={siteInfo} />
            </PageWrapper>
          }
        />
        <Route
          path="/project/:id"
          element={
            <PageWrapper>
              <ProjectDetail projectsData={projectsData} siteInfo={siteInfo} />
            </PageWrapper>
          }
        />
        <Route
          path="/research"
          element={
            <PageWrapper>
              <ResearchHub siteInfo={siteInfo} />
            </PageWrapper>
          }
        />
        <Route
          path="/research/:slug"
          element={
            <PageWrapper>
              <ResearchDetail siteInfo={siteInfo} />
            </PageWrapper>
          }
        />
        <Route
          path="/admin"
          element={
            <PageWrapper>
              <AdminDashboard
                siteInfo={siteInfo}
                setSiteInfo={setSiteInfo}
                heroData={heroData}
                setHeroData={setHeroData}
                aboutData={aboutData}
                setAboutData={setAboutData}
                skillsData={skillsData}
                setSkillsData={setSkillsData}
                projectsData={projectsData}
                setProjectsData={setProjectsData}
              />
            </PageWrapper>
          }
        />
        <Route
          path="*"
          element={
            <PageWrapper>
              <NotFound siteInfo={siteInfo} />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  useReferralTracking();

  const [siteInfo, setSiteInfo] = useState(initialSiteInfo);
  const [heroData, setHeroData] = useState(initialHeroData);
  const [aboutData, setAboutData] = useState(initialAboutData);
  const [skillsData, setSkillsData] = useState(initialSkillsData);
  const [projectsData, setProjectsData] = useState(initialProjectsData);

  return (
    <div className="min-h-screen bg-[#ececec] text-slate-900 selection:bg-sky-500/30 selection:text-sky-900 font-sans relative overflow-hidden flex flex-col">
      {/* Subtle Engineering Blueprint Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)',
            backgroundSize: '4rem 4rem',
            opacity: 0.35,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#ececec]/70 to-[#ececec]"></div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col">
        <Router>
          <AnimatedRoutes
            siteInfo={siteInfo}
            setSiteInfo={setSiteInfo}
            heroData={heroData}
            setHeroData={setHeroData}
            aboutData={aboutData}
            setAboutData={setAboutData}
            skillsData={skillsData}
            setSkillsData={setSkillsData}
            projectsData={projectsData}
            setProjectsData={setProjectsData}
          />
        </Router>
      </div>
    </div>
  );
}
