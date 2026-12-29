import React from 'react';
import { motion } from 'motion/react';
import { Globe, AppWindow, Cpu } from 'lucide-react';
import { PROJECT_CATEGORIES, ProjectCategory } from '../mockData';

interface ProjectTabsProps {
  activeTab: ProjectCategory;
  onChange: (tab: ProjectCategory) => void;
  counts: Record<ProjectCategory, number>;
  layoutId?: string;
}

const ICONS: Record<ProjectCategory, React.FC<{ className?: string }>> = {
  website: Globe,
  webapp: AppWindow,
  hardware: Cpu
};

export default function ProjectTabs({
  activeTab,
  onChange,
  counts,
  layoutId = 'activeProjectTab'
}: ProjectTabsProps) {
  return (
    <div className="flex flex-col items-center gap-3 mb-10">
      <div
        role="tablist"
        aria-label="Project categories"
        className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 bg-white border border-slate-200 rounded-2xl sm:rounded-full shadow-sm"
      >
        {PROJECT_CATEGORIES.map((cat) => {
          const Icon = ICONS[cat.id];
          const isActive = activeTab === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(cat.id)}
              className={`relative px-4 sm:px-5 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-2 ${
                isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-sky-600 rounded-xl sm:rounded-full shadow-sm"
                />
              )}

              <span className="relative z-10 flex items-center gap-2">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{cat.label}</span>
                <span className="sm:hidden">{cat.shortLabel}</span>
                <span
                  className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-full tabular-nums ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {counts[cat.id] ?? 0}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtle one-line context under the active tab */}
      <p className="text-sm text-slate-500 text-center max-w-xl">
        {PROJECT_CATEGORIES.find((c) => c.id === activeTab)?.description}
      </p>
    </div>
  );
}
