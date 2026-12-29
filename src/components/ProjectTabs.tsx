import React from 'react';
import { motion } from 'motion/react';
import { PROJECT_CATEGORIES, type ProjectCategory } from '../mockData';

interface ProjectTabsProps {
  activeTab: ProjectCategory;
  onChange: (tab: ProjectCategory) => void;
  counts?: Partial<Record<ProjectCategory, number>>;
  layoutId?: string;
}

export default function ProjectTabs({
  activeTab,
  onChange,
  counts,
  layoutId = 'projectActiveTab',
}: ProjectTabsProps) {
  return (
    <div className="mb-10 sm:mb-12 flex justify-center">
      <div
        role="tablist"
        aria-label="Project categories"
        className="inline-flex items-center gap-6 sm:gap-10 border-b border-slate-300/80"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = activeTab === category.id;
          const count = counts?.[category.id];

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(category.id)}
              className={`relative pb-3.5 text-sm sm:text-[15px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'text-slate-900 font-semibold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="inline-flex items-baseline gap-1.5">
                <span className="sm:hidden">{category.shortLabel}</span>
                <span className="hidden sm:inline">{category.label}</span>
                {typeof count === 'number' && (
                  <span
                    className={`text-xs tabular-nums transition-colors ${
                      isActive ? 'text-sky-600' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </span>

              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute left-0 right-0 -bottom-px h-[2px] bg-sky-600 rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
