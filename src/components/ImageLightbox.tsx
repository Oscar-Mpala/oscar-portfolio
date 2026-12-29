import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex?: (index: number) => void;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;

function CaptionText({ text }: { text: string }) {
  const match = text.match(/^(Fig\.?\s*\d+\.?)\s*(.*)$/i);
  if (!match) {
    return <span>{text}</span>;
  }
  return (
    <>
      <span className="font-semibold text-white mr-1.5">{match[1]}</span>
      <span className="italic text-slate-300">{match[2]}</span>
    </>
  );
}

export default function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;
  const current = isOpen ? images[activeIndex] : null;
  const hasMultiple = images.length > 1 && Boolean(onChangeIndex);

  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const pinchRef = useRef<{ distance: number; scale: number } | null>(null);
  const lastTapRef = useRef(0);

  const resetView = useCallback(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, []);

  // Reset zoom whenever the active image changes or modal opens
  useEffect(() => {
    resetView();
  }, [activeIndex, resetView]);

  const goPrev = useCallback(() => {
    if (!hasMultiple || activeIndex === null || !onChangeIndex) return;
    onChangeIndex(activeIndex === 0 ? images.length - 1 : activeIndex - 1);
  }, [hasMultiple, activeIndex, images.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (!hasMultiple || activeIndex === null || !onChangeIndex) return;
    onChangeIndex(activeIndex === images.length - 1 ? 0 : activeIndex + 1);
  }, [hasMultiple, activeIndex, images.length, onChangeIndex]);

  const zoomBy = useCallback((delta: number) => {
    setScale((prev) => {
      const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number((prev + delta).toFixed(2))));
      if (next <= 1.02) {
        setPosition({ x: 0, y: 0 });
        return 1;
      }
      return next;
    });
  }, []);

  // Lock background page scroll while lightbox is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    const prevTouchAction = document.body.style.touchAction;
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.touchAction = prevTouchAction;
    };
  }, [isOpen]);

  // Keyboard shortcuts: Escape, Left/Right arrows, +/-/0 zoom
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === '+' || e.key === '=') zoomBy(0.5);
      else if (e.key === '-') zoomBy(-0.5);
      else if (e.key === '0') resetView();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, goPrev, goNext, zoomBy, resetView]);

  // Non-passive wheel listener so scrolling zooms the image instead of scrolling the page
  useEffect(() => {
    const el = stageRef.current;
    if (!isOpen || !el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const delta = -e.deltaY * 0.002;
      setScale((prev) => {
        const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, prev + delta));
        if (next <= 1.02) {
          setPosition({ x: 0, y: 0 });
          return 1;
        }
        return next;
      });
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [isOpen]);

  // Mouse drag-to-pan when zoomed in
  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || scale <= 1) return;
    setPosition({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleDoubleClick = () => {
    if (scale > 1) {
      resetView();
    } else {
      setScale(2.25);
      setPosition({ x: 0, y: 0 });
    }
  };

  // Touch pinch-to-zoom, 1-finger pan, and double-tap zoom
  const getTouchDistance = (touches: React.TouchList) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      pinchRef.current = {
        distance: getTouchDistance(e.touches),
        scale,
      };
      setIsDragging(false);
    } else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        handleDoubleClick();
        lastTapRef.current = 0;
        return;
      }
      lastTapRef.current = now;

      if (scale > 1) {
        setIsDragging(true);
        dragStartRef.current = {
          x: e.touches[0].clientX - position.x,
          y: e.touches[0].clientY - position.y,
        };
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchRef.current) {
      const dist = getTouchDistance(e.touches);
      const ratio = dist / pinchRef.current.distance;
      const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, pinchRef.current.scale * ratio));
      if (next <= 1.02) {
        setScale(1);
        setPosition({ x: 0, y: 0 });
      } else {
        setScale(next);
      }
    } else if (e.touches.length === 1 && isDragging && scale > 1) {
      setPosition({
        x: e.touches[0].clientX - dragStartRef.current.x,
        y: e.touches[0].clientY - dragStartRef.current.y,
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length < 2) pinchRef.current = null;
    if (e.touches.length === 0) setIsDragging(false);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[9999] bg-slate-950/92 backdrop-blur-sm flex flex-col select-none"
        >
          {/* Top Control Bar (never overlaps image) */}
          <div className="shrink-0 flex items-center justify-between gap-4 px-4 sm:px-6 py-3 bg-slate-950/70 border-b border-white/10 text-slate-200">
            <div className="text-xs font-medium text-slate-400 tabular-nums">
              {hasMultiple && activeIndex !== null
                ? `${activeIndex + 1} / ${images.length}`
                : 'Inspect View'}
              <span className="hidden sm:inline ml-3 text-slate-500">
                Scroll or double-click to zoom · Drag to pan
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => zoomBy(-0.5)}
                disabled={scale <= MIN_SCALE}
                aria-label="Zoom out"
                className="p-2 rounded-lg hover:bg-white/10 disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <span className="text-xs font-semibold tabular-nums w-12 text-center text-slate-200">
                {Math.round(scale * 100)}%
              </span>

              <button
                type="button"
                onClick={() => zoomBy(0.5)}
                disabled={scale >= MAX_SCALE}
                aria-label="Zoom in"
                className="p-2 rounded-lg hover:bg-white/10 disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              {scale > 1 && (
                <button
                  type="button"
                  onClick={resetView}
                  aria-label="Reset zoom"
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}

              <div className="w-px h-5 bg-white/15 mx-1.5" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close full-screen viewer"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Zoomable / Pannable Image Stage */}
          <div
            ref={stageRef}
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onDoubleClick={handleDoubleClick}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{ touchAction: 'none' }}
            className={`relative flex-1 min-h-0 flex items-center justify-center overflow-hidden p-4 sm:p-8 ${
              scale > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
            }`}
          >
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-white/15 shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-white/15 shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <img
              src={current.src}
              alt={current.alt}
              draggable={false}
              referrerPolicy="no-referrer"
              style={{
                transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${scale})`,
                transition: isDragging ? 'none' : 'transform 0.12s ease-out',
              }}
              className="max-w-full max-h-full object-contain rounded-lg bg-white shadow-2xl will-change-transform"
            />
          </div>

          {/* Optional Caption Footer */}
          {current.caption && (
            <div className="shrink-0 px-5 sm:px-8 py-3.5 bg-slate-950/75 border-t border-white/10 text-xs sm:text-[13px] text-slate-300 text-center leading-relaxed">
              <div className="max-w-3xl mx-auto">
                <CaptionText text={current.caption} />
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
