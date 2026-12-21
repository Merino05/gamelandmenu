
import React from 'react';
import { SearchNormal1, TickCircle } from 'iconsax-react';
import { cn } from '@/lib/utils';

export interface EarwigSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onFilterClick?: () => void;
  filterActive?: boolean;
  className?: string;
}

export const EarwigSearchInput: React.FC<EarwigSearchInputProps> = ({
  value,
  onChange,
  placeholder = 'جستجوی نام بازی، استودیو یا سبک...',
  onFilterClick,
  filterActive = false,
  className,
}) => {
  return (
    <div className={cn('earwig-poda', value.trim().length > 0 && 'is-active', className)}>
      <div className="earwig-glow" />
      <div className="earwig-darkBorderBg" />
      <div className="earwig-white" />
      <div className="earwig-border" />

      <div className="earwig-main">
        <div
          className="earwig-search-icon text-violet-600 dark:text-violet-300"
          aria-hidden="true"
        >
          <SearchNormal1 size={20} variant="Bulk" color="currentColor" />
        </div>

        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="earwig-input"
        />

        
       
      </div>
    </div>
  );
};

export interface EarwigRadioOptionProps {
  label: string;
  sublabel?: string;
  checked: boolean;
  onSelect: () => void;
  className?: string;
}

export const EarwigRadioOption: React.FC<EarwigRadioOptionProps> = ({
  label,
  sublabel,
  checked,
  onSelect,
  className,
}) => {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onSelect}
      className={cn(
        'earwig-poda cursor-pointer text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-xl',
        checked && 'is-active',
        className
      )}
    >
      <div className="earwig-glow" />
      <div className="earwig-darkBorderBg" />
      <div className="earwig-white" />
      <div className="earwig-border" />

      <div className="earwig-main">
        <div className="earwig-radio-surface">
          <div className="min-w-0">
            <div
              className={cn(
                'text-xs sm:text-sm font-extrabold tabular-nums truncate',
                checked
                  ? 'text-violet-950 dark:text-white'
                  : 'text-slate-900 dark:text-slate-100'
              )}
            >
              {label}
            </div>
            {sublabel && (
              <div
                className={cn(
                  'mt-0.5 text-[11px] tabular-nums truncate',
                  checked
                    ? 'text-violet-800 dark:text-violet-200 font-semibold'
                    : 'text-slate-500 dark:text-slate-400'
                )}
              >
                {sublabel}
              </div>
            )}
          </div>

          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center">
            {checked ? (
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-600 text-white shadow-md shadow-violet-600/35 dark:bg-violet-500">
                <TickCircle size={18} variant="Bold" color="currentColor" />
              </div>
            ) : (
              <div className="h-5 w-5 rounded-full border-2 border-slate-300 dark:border-slate-600" />
            )}
          </div>
        </div>
      </div>
    </button>
  );
};
