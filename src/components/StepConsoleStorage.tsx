import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CpuCharge,
  Driver,
  ExternalDrive,
  Flash,
  Game,
  Monitor,
  TickCircle,
} from 'iconsax-react';
import {
  ConsoleId,
  ConsoleModel,
  StorageLocationType,
  StorageOption,
} from '@/types/shop';
import { Cyber3DCard } from '@/components/ui/cyber-3d-card';
import { EarwigRadioOption } from '@/components/ui/earwig-glow-input';
import { formatCapacityLabel, formatNumberFa, formatToman } from '@/utils/formatters';
import { cn } from '@/lib/utils';

interface StepConsoleProps {
  consoles: ConsoleModel[];
  selectedConsoleId: ConsoleId | null;
  onSelectConsole: (console: ConsoleModel) => void;
  onNext: () => void;
}

export const StepConsoleSelect: React.FC<StepConsoleProps> = ({
  consoles,
  selectedConsoleId,
  onSelectConsole,
  onNext,
}) => {
  const activeConsole = consoles.find((c) => c.id === selectedConsoleId) || null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6 sm:space-y-7"
    >
      {/* Gaming Stage Header + Active Selection Loadout Strip */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-5">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-violet-600 dark:text-violet-400">
            <Flash size={16} variant="Bold" color="currentColor" />
            <span>مرحله ۰۱ · انتخاب پلتفرم بازی</span>
          </div>
          <h2 className="mt-1.5 text-xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white text-balance">
            دستگاه بازی خود را انتخاب کنید
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            پلتفرم خود را لمس کنید تا بازی‌های اختصاصی و گزینه‌های حافظه آن فعال شوند.
          </p>
        </div>

        {/* Live Selected Loadout Mini-HUD */}
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-[#111520]">
          {activeConsole ? (
            <>
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={activeConsole.imageUrl}
                  alt={activeConsole.englishName}
                  referrerPolicy="no-referrer"
                  className="h-11 w-16 shrink-0 rounded-xl object-cover bg-slate-900"
                />
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    دستگاه آماده نصب
                  </div>
                  <div className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
                    {activeConsole.name}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-violet-700"
              >
                <span>ادامه</span>
                <ArrowLeft size={15} variant="Bold" color="currentColor" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
              <Game size={18} variant="Bulk" color="currentColor" className="shrink-0 text-violet-500" />
              <span>برای شروع، یکی از کنسول‌های زیر را انتخاب کنید</span>
            </div>
          )}
        </div>
      </div>

      {/* Hardware Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {consoles.map((item) => {
          const isSelected = selectedConsoleId === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectConsole(item)}
              className={cn(
                'group relative flex flex-col overflow-hidden rounded-3xl border text-right transition-all duration-200',
                'bg-white dark:bg-[#111520]',
                isSelected
                  ? 'border-violet-600 ring-2 ring-violet-600/40 dark:border-violet-400 dark:ring-violet-400/30 shadow-2xl shadow-violet-600/15'
                  : 'border-slate-200 hover:border-violet-400/60 hover:shadow-xl dark:border-slate-800 dark:hover:border-violet-500/40'
              )}
            >
              {/* Console Studio Product Photo Header */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                <img
                  src={item.imageUrl}
                  alt={item.englishName}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/25 to-transparent" />

                {/* Selection Status Indicator */}
                <div className="absolute left-3.5 top-3.5 sm:left-4 sm:top-4">
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all',
                      isSelected
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/40 scale-105'
                        : 'border border-white/25 bg-black/45 text-white/60 group-hover:border-white/55'
                    )}
                  >
                    <TickCircle
                      size={22}
                      variant={isSelected ? 'Bold' : 'Linear'}
                      color="currentColor"
                    />
                  </div>
                </div>

                {/* Title Overlaid cleanly over dark bottom gradient scrim */}
                <div className="absolute inset-x-4 bottom-3.5 sm:inset-x-5 sm:bottom-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] sm:text-xs text-white/80">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: item.badgeColor }}
                      />
                      <span>{item.generation}</span>
                    </div>
                    <h3 className="mt-0.5 text-lg sm:text-2xl font-extrabold tracking-tight">
                      {item.name}
                    </h3>
                  </div>

                  <span className="font-display text-[11px] sm:text-xs font-semibold text-white/75">
                    {item.englishName}
                  </span>
                </div>
              </div>

              {/* Card Body Details */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                <div>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>

                  {/* Hardware Specs Row */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
                    <div className="flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900/60">
                      <Monitor
                        size={17}
                        variant="Bulk"
                        color="currentColor"
                        className="shrink-0 text-violet-600 dark:text-violet-400"
                      />
                      <div className="min-w-0">
                        <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400">
                          خروجی تصویر
                        </div>
                        <div className="truncate text-[11px] sm:text-xs font-bold text-slate-900 dark:text-white">
                          {item.maxOutput}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900/60">
                      <CpuCharge
                        size={17}
                        variant="Bulk"
                        color="currentColor"
                        className="shrink-0 text-emerald-600 dark:text-emerald-400"
                      />
                      <div className="min-w-0">
                        <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400">
                          ساختار حافظه
                        </div>
                        <div className="truncate text-[11px] sm:text-xs font-bold text-slate-900 dark:text-white">
                          {item.storageLabel}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action & Fee */}
                <div className="mt-4 sm:mt-5 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-3.5 sm:pt-4 text-xs dark:border-slate-800/80">
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>ورودی:</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {formatToman(item.baseServiceFee)}
                    </span>
                  </div>

                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 font-bold transition-colors',
                      isSelected
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-700 group-hover:text-violet-600 dark:text-slate-300 dark:group-hover:text-violet-400'
                    )}
                  >
                    <Game size={16} variant="Bulk" color="currentColor" />
                    <span>{isSelected ? 'انتخاب شد' : item.popularNote}</span>
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center justify-end pt-1">
        <button
          type="button"
          disabled={!selectedConsoleId}
          onClick={onNext}
          className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-600/25 transition-all hover:bg-violet-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span>مرحله بعد: انتخاب کنسول یا هارد اکسترنال</span>
          <ArrowLeft size={18} variant="Bold" color="currentColor" />
        </button>
      </div>
    </motion.section>
  );
};

interface StepStorageProps {
  storageOptions: StorageOption[];
  selectedConsole: ConsoleModel;
  selectedStorageType: StorageLocationType | null;
  selectedCapacityGb: number;
  onSelectStorageType: (type: StorageLocationType) => void;
  onSelectCapacityGb: (gb: number) => void;
  onBack: () => void;
  onNext: () => void;
}

export const StepStorageSelect: React.FC<StepStorageProps> = ({
  storageOptions,
  selectedConsole,
  selectedStorageType,
  selectedCapacityGb,
  onSelectStorageType,
  onSelectCapacityGb,
  onBack,
  onNext,
}) => {
  const activeOption = storageOptions.find((o) => o.id === selectedStorageType);
  const capacityChoices =
    selectedStorageType === 'external-hdd'
      ? activeOption?.recommendedCapacitiesGb || [500, 1000, 2000, 4000]
      : selectedConsole.capacityOptionsGb;

  const estimatedGamesCount = Math.max(2, Math.floor(selectedCapacityGb / 85));

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6 sm:space-y-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-violet-600 dark:text-violet-400">
            <Driver size={16} variant="Bold" color="currentColor" />
            <span>مرحله ۰۲ · انتخاب فضای ذخیره‌سازی</span>
          </div>
          <h2 className="mt-1.5 text-xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white text-balance">
            بازی‌ها روی کنسول نصب شوند یا هارد اکسترنال؟
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            برای <span className="font-bold text-slate-900 dark:text-white">{selectedConsole.name}</span>{' '}
            یکی از کارت‌های زیر را لمس کنید و سپس ظرفیت آزاد را مشخص نمایید.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <CpuCharge size={16} variant="Bulk" color="currentColor" className="text-emerald-500" />
          <span>حافظه انتخابی در مرحله بعد به‌صورت زنده محاسبه می‌شود</span>
        </div>
      </div>

      {/* Uiverse.io 3D Interactive Cyber Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {storageOptions.map((option) => {
          const isSelected = selectedStorageType === option.id;
          const isConsole = option.id === 'console';
          return (
            <Cyber3DCard
              key={option.id}
              title={option.title}
              subtitle={option.subtitle}
              description={option.description}
              speedLabel={option.estimatedSpeedLabel}
              deliveryNote={option.deliveryNote}
              feeLabel={
                option.extraFee === 0
                  ? 'بدون هزینه اضافه'
                  : `+ ${formatToman(option.extraFee)}`
              }
              icon={
                isConsole ? (
                  <CpuCharge size={24} variant="Bulk" color="currentColor" />
                ) : (
                  <ExternalDrive size={24} variant="Bulk" color="currentColor" />
                )
              }
              isSelected={isSelected}
              isDimmed={selectedStorageType !== null && !isSelected}
              onSelect={() => onSelectStorageType(option.id)}
            />
          );
        })}
      </div>

      {/* Interactive Uiverse Conic-Glow Capacity Radio Selector */}
      {selectedStorageType && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-[#111520]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-600/12 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300">
                <Driver size={22} variant="Bulk" color="currentColor" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                  انتخاب ظرفیت آزاد دستگاه یا هارد
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  ظرفیت انتخابی مناسب حدود{' '}
                  <span className="font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                    {formatNumberFa(estimatedGamesCount)} بازی
                  </span>
                </p>
              </div>
            </div>

            <div className="font-mono-num text-xs sm:text-sm font-extrabold text-violet-600 dark:text-violet-400">
              {formatCapacityLabel(selectedCapacityGb)}
            </div>
          </div>

          <div
            role="radiogroup"
            aria-label="انتخاب ظرفیت آزاد"
            className="mt-5 grid grid-cols-1 lg:grid-cols-4 gap-3.5 sm:gap-4"
          >
            {capacityChoices.map((gb) => {
              const active = selectedCapacityGb === gb;
              const approxGames = Math.max(2, Math.floor(gb / 85));
              return (
                <EarwigRadioOption
                  key={gb}
                  label={
                    gb >= 1000 && gb % 1000 === 0
                      ? `${formatNumberFa(gb / 1000)} ترابایت`
                      : `${formatNumberFa(gb)} گیگابایت`
                  }
                  sublabel={`~${formatNumberFa(approxGames)} بازی (${formatNumberFa(gb)} GB)`}
                  checked={active}
                  onSelect={() => onSelectCapacityGb(gb)}
                />
              );
            })}
          </div>
        </motion.div>
      )}

      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-[#111520] dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowRight size={18} variant="Linear" color="currentColor" />
          <span>بازگشت به انتخاب کنسول</span>
        </button>

        <button
          type="button"
          disabled={!selectedStorageType}
          onClick={onNext}
          className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-600/25 transition-all hover:bg-violet-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span>مرحله بعد: ورود به منوی بازی‌ها</span>
          <ArrowLeft size={18} variant="Bold" color="currentColor" />
        </button>
      </div>
    </motion.section>
  );
};
