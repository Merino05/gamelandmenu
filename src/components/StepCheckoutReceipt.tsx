import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Call,
  Clock,
  Copy,
  DirectboxSend,
  Driver,
  Game,
  Printer,
  Refresh,
  TickCircle,
  Trash,
  User,
} from 'iconsax-react';
import {
  ConsoleModel,
  CustomerSession,
  GameItem,
  OrderConfirmation,
  StorageOption,
} from '@/types/shop';
import { formatCapacityLabel, formatNumberFa, formatToman } from '@/utils/formatters';
import { cn } from '@/lib/utils';

interface StepCheckoutReceiptProps {
  customer: CustomerSession;
  selectedConsole: ConsoleModel;
  selectedStorage: StorageOption;
  availableCapacityGb: number;
  selectedGames: GameItem[];
  confirmation: OrderConfirmation | null;
  isSubmitting: boolean;
  submitError: string | null;
  onRemoveGame: (gameId: string) => void;
  onBackToCatalog: () => void;
  onSubmitOrder: (note: string) => Promise<void>;
  onStartNewOrder: () => void;
}

const TicketBarcodeGraphic: React.FC<{ code: string }> = ({ code }) => {
  const cells = useMemo(() => {
    const seed = code.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return Array.from({ length: 49 }, (_, i) => {
      const row = Math.floor(i / 7);
      const col = i % 7;
      const isCorner =
        (row < 2 && col < 2) ||
        (row < 2 && col > 4) ||
        (row > 4 && col < 2);
      return isCorner || ((seed + i * 13 + row * 7) % 3 !== 0);
    });
  }, [code]);

  return (
    <div className="inline-flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-950">
      <div className="grid grid-cols-7 gap-1">
        {cells.map((filled, idx) => (
          <div
            key={idx}
            className={cn(
              'h-2.5 w-2.5 rounded-[2px]',
              filled ? 'bg-slate-900 dark:bg-white' : 'bg-transparent'
            )}
          />
        ))}
      </div>
      <span className="mt-2 font-mono-num text-[11px] font-bold tracking-widest text-slate-600 dark:text-slate-300">
        {code}
      </span>
    </div>
  );
};

export const StepCheckoutReceipt: React.FC<StepCheckoutReceiptProps> = ({
  customer,
  selectedConsole,
  selectedStorage,
  availableCapacityGb,
  selectedGames,
  confirmation,
  isSubmitting,
  submitError,
  onRemoveGame,
  onBackToCatalog,
  onSubmitOrder,
  onStartNewOrder,
}) => {
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  const gamesSubtotal = useMemo(
    () => selectedGames.reduce((sum, g) => sum + g.priceToman, 0),
    [selectedGames]
  );
  const totalSizeGb = useMemo(
    () => selectedGames.reduce((sum, g) => sum + g.sizeGb, 0),
    [selectedGames]
  );
  const grandTotal =
    gamesSubtotal + selectedConsole.baseServiceFee + selectedStorage.extraFee;

  const handleCopyCode = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.orderCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in some sandboxes; ignore cleanly
    }
  };

  if (confirmation) {
    return (
      <motion.section
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-3xl space-y-6"
      >
        <div className="rounded-3xl border border-emerald-500/30 bg-white p-6 sm:p-8 shadow-xl dark:border-emerald-500/25 dark:bg-[#111520]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-200 pb-6 dark:border-slate-800">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                <TickCircle size={20} variant="Bold" color="currentColor" />
                <span>سفارش شما با موفقیت به صندوق ارسال شد</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                رسید پذیرش نصب بازی
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                لطفاً کد سفارش زیر را هنگام تحویل{' '}
                <span className="font-bold text-slate-900 dark:text-white">
                  {confirmation.payload.storageType === 'console'
                    ? 'کنسول'
                    : 'هارد اکسترنال'}
                </span>{' '}
                به صندوق نشان دهید.
              </p>
            </div>

            <TicketBarcodeGraphic code={confirmation.orderCode} />
          </div>

          {/* Ticket Key Metrics */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-xs text-slate-500 dark:text-slate-400">کد پیگیری صندوق</div>
              <div className="mt-1 font-mono-num text-lg font-extrabold text-violet-600 dark:text-violet-400">
                {confirmation.orderCode}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-xs text-slate-500 dark:text-slate-400">شماره نوبت</div>
              <div className="mt-1 font-mono-num text-lg font-extrabold text-slate-900 dark:text-white">
                #{formatNumberFa(confirmation.queueNumber)}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-xs text-slate-500 dark:text-slate-400">زمان تقریبی نصب</div>
              <div className="mt-1 flex items-center gap-1.5 text-base font-bold text-slate-900 dark:text-white tabular-nums">
                <Clock size={16} variant="Bulk" color="currentColor" className="text-amber-500" />
                <span>{formatNumberFa(confirmation.estimatedMinutes)} دقیقه</span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-xs text-slate-500 dark:text-slate-400">مبلغ قابل پرداخت</div>
              <div className="mt-1 text-base font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {formatToman(confirmation.payload.totalPriceToman)}
              </div>
            </div>
          </div>

          {/* Customer & Hardware Summary */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900/40">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center justify-between sm:justify-start sm:gap-2">
                <span className="text-slate-500 dark:text-slate-400">نام مشتری:</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {confirmation.payload.customer.username}
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-start sm:gap-2">
                <span className="text-slate-500 dark:text-slate-400">شماره تماس:</span>
                <span className="font-mono-num font-bold text-slate-900 dark:text-white" dir="ltr">
                  {confirmation.payload.customer.phone}
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-start sm:gap-2">
                <span className="text-slate-500 dark:text-slate-400">کنسول:</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {confirmation.payload.consoleName}
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-start sm:gap-2">
                <span className="text-slate-500 dark:text-slate-400">محل نصب:</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {confirmation.payload.storageLabel}
                </span>
              </div>
            </div>

            {confirmation.payload.customerNote && (
              <div className="mt-3 border-t border-slate-200 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                توضیحات ثبت‌شده: {confirmation.payload.customerNote}
              </div>
            )}
          </div>

          {/* Games List */}
          <div className="mt-6">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              فهرست بازی‌های سفارش ({formatNumberFa(confirmation.payload.games.length)} عنوان ·{' '}
              {formatNumberFa(confirmation.payload.totalSizeGb)} گیگابایت)
            </h3>
            <ul className="mt-3 divide-y divide-slate-200 rounded-2xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {confirmation.payload.games.map((g, index) => (
                <li
                  key={g.id}
                  className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-num text-xs text-slate-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display font-semibold text-slate-900 dark:text-white">
                      {g.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs tabular-nums">
                    <span className="text-slate-500 dark:text-slate-400">
                      {formatNumberFa(g.sizeGb)} GB
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {formatToman(g.priceToman)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Ticket Actions */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 print:hidden">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Copy size={16} variant="Bulk" color="currentColor" />
                <span>{copied ? 'کد سفارش کپی شد' : 'کپی کد پیگیری'}</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Printer size={16} variant="Bulk" color="currentColor" />
                <span>چاپ رسید</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onStartNewOrder}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/25 transition-colors hover:bg-violet-700"
            >
              <Refresh size={18} variant="Linear" color="currentColor" />
              <span>ثبت سفارش جدید</span>
            </button>
          </div>
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-violet-600 dark:text-violet-400">
          مرحله ۴ از ۴ · بازبینی و ارسال به صندوق
        </p>
        <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white text-balance">
          تایید نهایی لیست بازی‌ها
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          پیش از ارسال سفارش به سیستم صندوق فروشگاه، فهرست بازی‌ها و نوع حافظه انتخابی را بررسی کنید.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Main Column: Games List + Note */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111520] overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                بازی‌های انتخاب‌شده ({formatNumberFa(selectedGames.length)})
              </h3>
              <span className="font-mono-num text-xs font-semibold text-slate-500 dark:text-slate-400">
                مجموع حجم: {formatNumberFa(totalSizeGb)} GB
              </span>
            </div>

            {selectedGames.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  هنوز هیچ بازی در لیست شما نیست.
                </p>
                <button
                  type="button"
                  onClick={onBackToCatalog}
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-violet-700"
                >
                  بازگشت به منوی بازی‌ها
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                {selectedGames.map((game) => (
                  <li
                    key={game.id}
                    className="flex items-center justify-between gap-4 p-4 sm:px-5"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={game.coverImage}
                        alt={game.title}
                        referrerPolicy="no-referrer"
                        className="h-14 w-20 shrink-0 rounded-xl object-cover bg-slate-200 dark:bg-slate-800"
                      />
                      <div className="min-w-0">
                        <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white truncate">
                          {game.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {game.persianTitle}
                        </p>
                        <div className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          <span>{formatNumberFa(game.sizeGb)} GB</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-bold text-slate-800 dark:text-slate-200">
                            {formatToman(game.priceToman)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveGame(game.id)}
                      aria-label={`حذف ${game.title}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400"
                    >
                      <Trash size={18} variant="Bulk" color="currentColor" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Technician Note */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111520]">
            <label
              htmlFor="cashier-note"
              className="block text-sm font-bold text-slate-900 dark:text-white"
            >
              توضیحات تکمیلی برای بخش فنی یا صندوق (اختیاری)
            </label>
            <textarea
              id="cashier-note"
              rows={3}
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              placeholder="مثلاً: بازی‌های فعلی کنسول پاک نشوند، اکانت ظرفیت ۲ مدنظر است یا هارد داخل کیف مشکی است..."
              className="mt-2.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 dark:border-slate-800 dark:bg-slate-900/60 dark:text-white dark:placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Right Column: Customer + Invoice Summary */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111520] space-y-5">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            خلاصه فاکتور و مشخصات تحویل
          </h3>

          <div className="space-y-3 border-b border-slate-200 pb-5 text-sm dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <User size={16} variant="Bulk" color="currentColor" />
                <span>نام مشتری</span>
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {customer.username}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Call size={16} variant="Bulk" color="currentColor" />
                <span>موبایل</span>
              </span>
              <span className="font-mono-num font-bold text-slate-900 dark:text-white" dir="ltr">
                {customer.phone}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Game size={16} variant="Bulk" color="currentColor" />
                <span>کنسول</span>
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {selectedConsole.name}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Driver size={16} variant="Bulk" color="currentColor" />
                <span>محل نصب</span>
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {selectedStorage.id === 'console' ? 'حافظه داخلی کنسول' : 'هارد اکسترنال'}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500 dark:text-slate-400">ظرفیت اعلام‌شده</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                {formatCapacityLabel(availableCapacityGb)}
              </span>
            </div>
          </div>

          {/* Pricing Breakdown */}
          <div className="space-y-2.5 text-sm tabular-nums">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>مجموع تعرفه بازی‌ها</span>
              <span>{formatToman(gamesSubtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>خدمات آماده‌سازی کنسول</span>
              <span>{formatToman(selectedConsole.baseServiceFee)}</span>
            </div>
            {selectedStorage.extraFee > 0 && (
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <span>سرویس انتقال روی هارد اکسترنال</span>
                <span>{formatToman(selectedStorage.extraFee)}</span>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-extrabold text-slate-900 dark:border-slate-800 dark:text-white">
              <span>مبلغ قابل پرداخت در صندوق</span>
              <span className="text-violet-600 dark:text-violet-400">
                {formatToman(grandTotal)}
              </span>
            </div>
          </div>

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-medium text-rose-700 dark:text-rose-300"
            >
              {submitError}
            </div>
          )}

          <div className="space-y-3 pt-1">
            <button
              type="button"
              disabled={selectedGames.length === 0 || isSubmitting}
              onClick={() => onSubmitOrder(customerNote)}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition-all hover:bg-emerald-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <DirectboxSend size={18} variant="Bold" color="currentColor" />
              <span>
                {isSubmitting
                  ? 'در حال ارسال سفارش به صندوق...'
                  : 'ثبت نهایی و ارسال به صندوق'}
              </span>
            </button>

            <button
              type="button"
              onClick={onBackToCatalog}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ArrowRight size={16} variant="Linear" color="currentColor" />
              <span>ویرایش یا افزودن بازی بیشتر</span>
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
