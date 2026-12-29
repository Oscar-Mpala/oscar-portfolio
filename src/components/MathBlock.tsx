import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  label?: string;
  note?: string;
}

export default function MathBlock({ latex, label, note }: MathBlockProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
      });
    } catch {
      return latex;
    }
  }, [latex]);

  return (
    <div className="my-6 bg-slate-50/80 border-y border-slate-200/90 px-4 sm:px-5 py-4 rounded-lg">
      {label && (
        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 mb-2">
          {label}
        </div>
      )}
      <div
        className="overflow-x-auto max-w-full py-1 text-[0.9rem] sm:text-base text-slate-900"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {note && (
        <p className="text-xs text-slate-500 leading-relaxed mt-2.5">
          {note}
        </p>
      )}
    </div>
  );
}
