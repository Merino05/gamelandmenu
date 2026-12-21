

import { useEffect, useMemo, useState } from 'react';
import { Moon, Sun1 } from 'iconsax-react';
import LoginPage from '@/components/ui/gaming-login';
import { OrderStep, ShopHeader } from '@/components/ShopHeader';
import {
  StepConsoleSelect,
  StepStorageSelect,
} from '@/components/StepConsoleStorage';
import { StepGameCatalog } from '@/components/StepGameCatalog';
import { StepCheckoutReceipt } from '@/components/StepCheckoutReceipt';
import { GameDetailModal } from '@/components/GameDetailModal';
import { SHOP_CONFIG } from '@/data/mockData';
import {
  fetchConsoles,
  fetchGames,
  fetchStorageOptions,
  loginCustomer,
  submitOrderToCashier,
} from '@/services/api';
import {
  ConsoleId,
  ConsoleModel,
  CustomerSession,
  GameItem,
  OrderConfirmation,
  StorageLocationType,
  StorageOption,
} from '@/types/shop';

export default function App() {
  // Theme state (Dark & Light mode)
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('gameland_theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('gameland_theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Customer session state
  const [customer, setCustomer] = useState<CustomerSession | null>(() => {
    try {
      const saved = localStorage.getItem('gameland_customer');
      return saved ? (JSON.parse(saved) as CustomerSession) : null;
    } catch {
      return null;
    }
  });

  // Catalog & config data from API layer (mock static data by default, Django-ready)
  const [consoles, setConsoles] = useState<ConsoleModel[]>([]);
  const [storageOptions, setStorageOptions] = useState<StorageOption[]>([]);
  const [games, setGames] = useState<GameItem[]>([]);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(true);

  // Step-by-step selection state
  const [currentStep, setCurrentStep] = useState<OrderStep>(1);
  const [maxReachedStep, setMaxReachedStep] = useState<OrderStep>(1);
  const [selectedConsoleId, setSelectedConsoleId] = useState<ConsoleId | null>(null);
  const [selectedStorageType, setSelectedStorageType] =
    useState<StorageLocationType | null>(null);
  const [availableCapacityGb, setAvailableCapacityGb] = useState<number>(825);
  const [selectedGameIds, setSelectedGameIds] = useState<string[]>([]);

  // Modal & Checkout states
  const [activeModalGame, setActiveModalGame] = useState<GameItem | null>(null);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadBaseCatalog() {
      setIsLoadingCatalog(true);
      try {
        const [consoleData, storageData] = await Promise.all([
          fetchConsoles(),
          fetchStorageOptions(),
        ]);
        if (!active) return;
        setConsoles(consoleData);
        setStorageOptions(storageData);
      } finally {
        if (active) setIsLoadingCatalog(false);
      }
    }
    loadBaseCatalog();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedConsoleId) return;
    let active = true;
    fetchGames(selectedConsoleId).then((list) => {
      if (active) setGames(list);
    });
    return () => {
      active = false;
    };
  }, [selectedConsoleId]);

  const selectedConsole = useMemo(
    () => consoles.find((c) => c.id === selectedConsoleId) || null,
    [consoles, selectedConsoleId]
  );

  const selectedStorage = useMemo(
    () => storageOptions.find((s) => s.id === selectedStorageType) || null,
    [storageOptions, selectedStorageType]
  );

  const selectedGames = useMemo(
    () => games.filter((g) => selectedGameIds.includes(g.id)),
    [games, selectedGameIds]
  );

  const handleLoginSubmit = async (
    username: string,
    phone: string,
    remember: boolean
  ) => {
    const session = await loginCustomer(username, phone);
    if (!remember) {
      localStorage.removeItem('gameland_customer');
    }
    setCustomer(session);
  };

  const handleLogout = () => {
    localStorage.removeItem('gameland_customer');
    setCustomer(null);
    setCurrentStep(1);
    setMaxReachedStep(1);
    setSelectedConsoleId(null);
    setSelectedStorageType(null);
    setSelectedGameIds([]);
    setConfirmation(null);
  };

  const handleSelectConsole = (consoleItem: ConsoleModel) => {
    if (selectedConsoleId !== consoleItem.id) {
      setSelectedGameIds([]);
      setConfirmation(null);
    }
    setSelectedConsoleId(consoleItem.id);
    setAvailableCapacityGb(consoleItem.defaultCapacityGb);
  };

  const handleSelectStorageType = (type: StorageLocationType) => {
    setSelectedStorageType(type);
    if (type === 'external-hdd') {
      setAvailableCapacityGb(1000);
    } else if (selectedConsole) {
      setAvailableCapacityGb(selectedConsole.defaultCapacityGb);
    }
  };

  const goToStep = (step: OrderStep) => {
    setCurrentStep(step);
    if (step > maxReachedStep) {
      setMaxReachedStep(step);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleGame = (game: GameItem) => {
    setSelectedGameIds((prev) =>
      prev.includes(game.id)
        ? prev.filter((id) => id !== game.id)
        : [...prev, game.id]
    );
  };

  const handleSubmitOrder = async (customerNote: string) => {
    if (!customer || !selectedConsole || !selectedStorage) return;
    setSubmitError(null);
    setIsSubmittingOrder(true);

    try {
      const gamesSubtotal = selectedGames.reduce((sum, g) => sum + g.priceToman, 0);
      const totalSizeGb = selectedGames.reduce((sum, g) => sum + g.sizeGb, 0);
      const totalPriceToman =
        gamesSubtotal + selectedConsole.baseServiceFee + selectedStorage.extraFee;

      const result = await submitOrderToCashier({
        customer,
        consoleId: selectedConsole.id,
        consoleName: selectedConsole.name,
        storageType: selectedStorage.id,
        storageLabel:
          selectedStorage.id === 'console'
            ? 'حافظه داخلی کنسول'
            : 'هارد اکسترنال',
        availableCapacityGb,
        games: selectedGames.map((g) => ({
          id: g.id,
          title: g.title,
          sizeGb: g.sizeGb,
          priceToman: g.priceToman,
        })),
        totalSizeGb,
        totalPriceToman,
        customerNote: customerNote.trim(),
      });

      setConfirmation(result);
    } catch {
      setSubmitError('ارتباط با سیستم صندوق برقرار نشد. لطفاً دوباره تلاش کنید.');
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const handleStartNewOrder = () => {
    setConfirmation(null);
    setSelectedGameIds([]);
    setCurrentStep(1);
    setMaxReachedStep(1);
    setSelectedConsoleId(null);
    setSelectedStorageType(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Screen 0: Gaming Login Gate
  if (!customer) {
    return (
      <div className="relative min-h-screen w-full flex items-center justify-center px-4 py-12">
        <LoginPage.VideoBackground imageUrl={SHOP_CONFIG.loginBackdropImage} />

        {/* Floating Theme Toggle on Login Gate */}
        <button
          type="button"
          onClick={() => setIsDark(!isDark)}
          aria-label={isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
          className="fixed left-5 top-5 z-30 inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/20 bg-black/50 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-black/70"
        >
          {isDark ? (
            <>
              <Sun1 size={16} variant="Bulk" color="currentColor" className="text-amber-300" />
              <span>حالت روشن</span>
            </>
          ) : (
            <>
              <Moon size={16} variant="Bulk" color="currentColor" className="text-violet-300" />
              <span>حالت تاریک</span>
            </>
          )}
        </button>

        <div className="relative z-20 w-full max-w-md animate-fadeIn">
          <LoginPage.LoginForm
            brandName={SHOP_CONFIG.brandPersian}
            onSubmit={handleLoginSubmit}
          />
        </div>

        <footer className="absolute bottom-4 left-0 right-0 z-20 text-center text-xs text-white/70">
          فروشگاه {SHOP_CONFIG.brandPersian} · {SHOP_CONFIG.branchLabel}
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <ShopHeader
        currentStep={currentStep}
        maxReachedStep={maxReachedStep}
        selectedGamesCount={selectedGameIds.length}
        isDark={isDark}
        customer={customer}
        onNavigateStep={(step) => {
          if (confirmation && step !== 4) {
            setConfirmation(null);
          }
          setCurrentStep(step);
        }}
        onOpenCart={() => {
          if (selectedConsole && selectedStorage) {
            goToStep(4);
          } else if (selectedConsole) {
            goToStep(2);
          } else {
            goToStep(1);
          }
        }}
        onToggleTheme={() => setIsDark(!isDark)}
        onLogout={handleLogout}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-5 sm:py-9">
        {isLoadingCatalog ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[1, 2, 3, 4].map((skeleton) => (
              <div
                key={skeleton}
                className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-slate-200/60 dark:border-slate-800 dark:bg-slate-900/60"
              />
            ))}
          </div>
        ) : (
          <>
            {currentStep === 1 && (
              <StepConsoleSelect
                consoles={consoles}
                selectedConsoleId={selectedConsoleId}
                onSelectConsole={handleSelectConsole}
                onNext={() => goToStep(2)}
              />
            )}

            {currentStep === 2 && selectedConsole && (
              <StepStorageSelect
                storageOptions={storageOptions}
                selectedConsole={selectedConsole}
                selectedStorageType={selectedStorageType}
                selectedCapacityGb={availableCapacityGb}
                onSelectStorageType={handleSelectStorageType}
                onSelectCapacityGb={setAvailableCapacityGb}
                onBack={() => goToStep(1)}
                onNext={() => goToStep(3)}
              />
            )}

            {currentStep === 3 && selectedConsole && selectedStorage && (
              <StepGameCatalog
                games={games}
                selectedConsole={selectedConsole}
                selectedStorage={selectedStorage}
                availableCapacityGb={availableCapacityGb}
                selectedGameIds={selectedGameIds}
                onToggleGame={handleToggleGame}
                onOpenGameDetail={(game) => setActiveModalGame(game)}
                onBack={() => goToStep(2)}
                onNext={() => goToStep(4)}
              />
            )}

            {currentStep === 4 && selectedConsole && selectedStorage && (
              <StepCheckoutReceipt
                customer={customer}
                selectedConsole={selectedConsole}
                selectedStorage={selectedStorage}
                availableCapacityGb={availableCapacityGb}
                selectedGames={selectedGames}
                confirmation={confirmation}
                isSubmitting={isSubmittingOrder}
                submitError={submitError}
                onRemoveGame={(id) =>
                  setSelectedGameIds((prev) => prev.filter((item) => item !== id))
                }
                onBackToCatalog={() => goToStep(3)}
                onSubmitOrder={handleSubmitOrder}
                onStartNewOrder={handleStartNewOrder}
              />
            )}
          </>
        )}
      </main>

      <footer className="border-t border-slate-200/80 py-5 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400 print:hidden">
        منوی دیجیتال سفارش نصب بازی {SHOP_CONFIG.brandPersian} · پشتیبانی: {SHOP_CONFIG.supportPhone}
      </footer>

      <GameDetailModal
        game={activeModalGame}
        isSelected={
          activeModalGame ? selectedGameIds.includes(activeModalGame.id) : false
        }
        onClose={() => setActiveModalGame(null)}
        onToggleSelect={handleToggleGame}
      />
    </div>
  );
}
