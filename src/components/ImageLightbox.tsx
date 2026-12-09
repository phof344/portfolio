import { X, ZoomIn } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ProjectCard } from '../types/portfolio';

interface Props {
  card: ProjectCard | null;
  onClose: () => void;
}

export function ImageLightbox({ card, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!card) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Focus close button on open
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // basic focus trap: keep focus on close button (only one focusable control)
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previousFocus.current?.focus?.();
    };
  }, [card, onClose]);

  if (!card) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={card.alt}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-6xl">
        <div className="mb-3 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-white">{card.caption}</p>
            <p className="mt-0.5 text-xs text-slate-300">Press Esc or click outside to close</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close image preview"
          >
            <X size={18} />
          </button>
        </div>
        <div className="overflow-hidden rounded-lg border border-white/10 bg-slate-900 shadow-2xl">
          <img
            src={card.src}
            alt={card.alt}
            className="max-h-[78vh] w-full object-contain bg-slate-950"
          />
        </div>
      </div>
    </div>
  );
}

interface ThumbProps {
  card: ProjectCard;
  onOpen: (card: ProjectCard) => void;
  priority?: boolean;
}

export function ProjectCardThumb({ card, onOpen, priority = false }: ThumbProps) {
  const [imageState, setImageState] = useState<'loading' | 'loaded' | 'error'>('loading');

  return (
    <button
      type="button"
      onClick={() => onOpen(card)}
      className="group relative flex aspect-[4/3] w-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-slate-100 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
    >
      <div className="relative min-h-0 flex-1 overflow-hidden bg-slate-200">
        <img
          src={card.src}
          alt=""
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          onLoad={() => setImageState('loaded')}
          onError={(e) => {
            // hide broken image icon; the fallback panel behind it will show
            e.currentTarget.style.display = 'none';
            setImageState('error');
          }}
        />
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 px-4 text-center ${
            imageState === 'loaded' ? 'hidden' : 'flex'
          }`}
        >
          <div>
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 bg-white/80 text-slate-500">
              <ZoomIn size={18} aria-hidden="true" />
            </div>
            <p className="text-xs font-medium text-slate-600">{card.caption}</p>
            <p className="mt-1 text-[11px] text-slate-500">
              {imageState === 'error' ? 'Image unavailable' : 'Loading image…'}
            </p>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-slate-950/0 transition-colors duration-200 group-hover:bg-slate-950/5" />
        <div className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md border border-slate-200/90 bg-white/92 px-2 py-1 text-[10px] font-medium text-slate-700 shadow-sm backdrop-blur-sm">
          <ZoomIn size={12} aria-hidden="true" />
          View
        </div>
      </div>
      <div className="border-t border-slate-200 bg-white px-3 py-2">
        <p className="line-clamp-1 text-xs font-medium text-slate-700">{card.caption}</p>
      </div>
    </button>
  );
}
