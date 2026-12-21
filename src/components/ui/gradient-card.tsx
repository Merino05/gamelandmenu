import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { motion } from 'framer-motion';
import { Add, ArrowLeft, Star1, TickCircle } from 'iconsax-react';
import { cn } from '@/lib/utils';

const cardVariants = cva(
  'relative flex flex-col justify-between h-full w-full overflow-hidden rounded-2xl border p-6 transition-all duration-200',
  {
    variants: {
      gradient: {
        orange:
          'bg-gradient-to-br from-orange-50 to-amber-100/70 border-amber-200/80 dark:from-[#1f1612] dark:to-[#171217] dark:border-amber-500/20',
        gray:
          'bg-gradient-to-br from-slate-50 to-slate-100/90 border-slate-200/90 dark:from-[#121621] dark:to-[#0f131c] dark:border-slate-700/45',
        purple:
          'bg-gradient-to-br from-violet-50 to-indigo-100/70 border-violet-200/80 dark:from-[#171326] dark:to-[#12131f] dark:border-violet-500/25',
        green:
          'bg-gradient-to-br from-emerald-50 to-teal-100/70 border-emerald-200/80 dark:from-[#101c1a] dark:to-[#0f171a] dark:border-emerald-500/25',
      },
    },
    defaultVariants: {
      gradient: 'gray',
    },
  }
);

export interface GradientCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>,
    VariantProps<typeof cardVariants> {
  badgeText: string;
  badgeColor: string;
  title: string;
  subtitle?: string;
  description: string;
  ctaText: string;
  imageUrl: string;
  rating?: number;
  sizeGb?: number;
  priceFormatted?: string;
  isSelected?: boolean;
  onOpenDetails?: () => void;
  onToggleSelect?: (e: React.MouseEvent) => void;
}

const GradientCard = React.forwardRef<HTMLDivElement, GradientCardProps>(
  (
    {
      className,
      gradient,
      badgeText,
      badgeColor,
      title,
      subtitle,
      description,
      ctaText,
      imageUrl,
      rating,
      sizeGb,
      priceFormatted,
      isSelected = false,
      onOpenDetails,
      onToggleSelect,
      ...props
    },
    ref
  ) => {
    const [imgError, setImgError] = React.useState(false);

    const cardAnimation = {
      rest: { scale: 1, y: 0 },
      hover: { scale: 1.015, y: -3 },
    };

    const imageAnimation = {
      rest: { scale: 1 },
      hover: { scale: 1.06 },
    };

    return (
      <motion.div
        variants={cardAnimation}
        initial="rest"
        whileHover="hover"
        animate="rest"
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="h-full"
        ref={ref}
      >
        <div
          role="button"
          tabIndex={0}
          onClick={onOpenDetails}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenDetails?.();
            }
          }}
          className={cn(
            cardVariants({ gradient }),
            'cursor-pointer text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500',
            isSelected &&
              'ring-2 ring-violet-600 dark:ring-violet-400 shadow-lg shadow-violet-600/15',
            className
          )}
          {...props}
        >
          {/* Visual Cover Header */}
          <div className="relative mb-5 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-900/10 dark:bg-black/30">
            {!imgError ? (
              <motion.img
                src={imageUrl}
                alt={title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                variants={imageAnimation}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 p-4 text-center text-sm font-bold text-white/80">
                {title}
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

            {/* Clean overlay bottom info */}
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-xs text-white">
              <div className="flex items-center gap-1.5 font-medium">
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: badgeColor }}
                />
                <span className="truncate">{badgeText}</span>
              </div>

              {typeof rating === 'number' && (
                <div className="flex items-center gap-1 font-mono-num font-semibold text-amber-300">
                  <Star1 size={14} variant="Bold" color="currentColor" />
                  <span>{rating.toFixed(1)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Card Text Body */}
          <div className="flex flex-1 flex-col">
            <div className="flex-grow">
              <h3 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white line-clamp-1">
                {title}
              </h3>
              {subtitle && (
                <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {subtitle}
                </p>
              )}

              <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                {typeof sizeGb === 'number' && <span>{sizeGb} گیگابایت</span>}
                {typeof sizeGb === 'number' && priceFormatted && (
                  <span aria-hidden="true">·</span>
                )}
                {priceFormatted && (
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {priceFormatted}
                  </span>
                )}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2">
                {description}
              </p>
            </div>

            {/* Action Footer */}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-900/10 pt-4 dark:border-white/10">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <span>{ctaText}</span>
                <ArrowLeft size={14} variant="Linear" color="currentColor" />
              </span>

              {onToggleSelect && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSelect(e);
                  }}
                  className={cn(
                    'inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all whitespace-nowrap shrink-0',
                    isSelected
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-violet-600 text-white hover:bg-violet-700 shadow-sm shadow-violet-600/20'
                  )}
                >
                  {isSelected ? (
                    <>
                      <TickCircle size={15} variant="Bold" color="currentColor" />
                      <span>انتخاب شد</span>
                    </>
                  ) : (
                    <>
                      <Add size={16} variant="Linear" color="currentColor" />
                      <span>افزودن</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }
);

GradientCard.displayName = 'GradientCard';

export { GradientCard, cardVariants };
