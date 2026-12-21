
import React from 'react';
import { TickCircle } from 'iconsax-react';
import { cn } from '@/lib/utils';

export interface Cyber3DCardProps {
  title: string;
  subtitle: string;
  description: string;
  speedLabel: string;
  deliveryNote: string;
  feeLabel: string;
  icon: React.ReactNode;
  isSelected?: boolean;
  isDimmed?: boolean;
  onSelect: () => void;
  className?: string;
}

const TRACKER_CELLS = Array.from({ length: 25 }, (_, i) => i + 1);

export const Cyber3DCard: React.FC<Cyber3DCardProps> = ({
  title,
  subtitle,
  description,
  speedLabel,
  deliveryNote,
  feeLabel,
  icon,
  isSelected = false,
  isDimmed = false,
  onSelect,
  className,
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={cn(
        'cyber3d-container cyber3d-noselect block text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-[22px]',
        isDimmed && !isSelected && 'is-dimmed',
        className
      )}
    >
      <div className="cyber3d-canvas">
        {TRACKER_CELLS.map((num) => (
          <div
            key={num}
            className={`cyber3d-tracker cyber3d-tr-${num}`}
          />
        ))}

        <div className={cn('cyber3d-card', isSelected && 'is-selected')}>
          <div className="cyber3d-card-content">
            <div className="cyber3d-glare" />

            <div className="cyber3d-lines">
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="cyber3d-glowing-elements">
              <div className="cyber3d-glow-1" />
              <div className="cyber3d-glow-2" />
              <div className="cyber3d-glow-3" />
            </div>

            <div className="cyber3d-card-particles">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="cyber3d-corner-elements">
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="cyber3d-scan-line" />

            {/* Card Top Header */}
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={cn(
                    'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-all',
                    isSelected
                      ? 'border-emerald-500/60 bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                      : 'border-slate-200 bg-slate-100 text-violet-600 dark:border-white/15 dark:bg-white/10 dark:text-cyan-300'
                  )}
                >
                  {icon}
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xs font-semibold tracking-wider text-slate-500 dark:text-white/60 truncate">
                    {subtitle}
                  </div>
                  <h3 className="cyber3d-title mt-0.5 text-base sm:text-xl font-extrabold">
                    {title}
                  </h3>
                </div>
              </div>

              {/* Unambiguous Selection Status */}
              <div
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all',
                  isSelected
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/40 scale-105'
                    : 'border-2 border-slate-300 bg-slate-100/80 text-slate-400 dark:border-white/25 dark:bg-white/5 dark:text-white/35'
                )}
              >
                <TickCircle
                  size={20}
                  variant={isSelected ? 'Bold' : 'Linear'}
                  color="currentColor"
                />
              </div>
            </div>

            {/* Card Description */}
            <p className="relative z-10 my-4 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-white/80">
              {description}
            </p>

            {/* Card Bottom HUD Readout */}
            <div className="relative z-10 space-y-2 border-t border-slate-200 pt-3.5 text-xs dark:border-white/12">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-white/65">{speedLabel}</span>
                <span className="cyber3d-highlight tabular-nums">{feeLabel}</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="text-slate-500 dark:text-white/55 truncate">
                  {deliveryNote}
                </span>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 font-extrabold shrink-0',
                    isSelected
                      ? 'text-emerald-600 dark:text-emerald-300'
                      : 'text-slate-500 dark:text-white/60'
                  )}
                >
                  {isSelected ? 'انتخاب شده' : 'کلیک برای انتخاب'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
};
