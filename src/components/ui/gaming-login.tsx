'use client';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Call, Game, User } from 'iconsax-react';
import { cn } from '@/lib/utils';

export interface LoginFormProps {
  onSubmit: (username: string, phone: string, remember: boolean) => Promise<void> | void;
  brandName?: string;
}

export interface VideoBackgroundProps {
  videoUrl?: string;
  imageUrl?: string;
}

interface FormInputProps {
  icon: React.ReactNode;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  dir?: 'rtl' | 'ltr';
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  maxLength?: number;
  id?: string;
}

interface ToggleSwitchProps {
  checked: boolean;
  onChange: () => void;
  id: string;
}

function normalizeDigits(value: string): string {
  const persian = '۰۱۲۳۴۵۶۷۸۹';
  const arabic = '٠١٢٣٤٥٦٧٨٩';
  return value
    .replace(/[۰-۹]/g, (d) => String(persian.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arabic.indexOf(d)));
}

const FormInput: React.FC<FormInputProps> = ({
  icon,
  type,
  placeholder,
  value,
  onChange,
  required,
  dir = 'rtl',
  inputMode,
  maxLength,
  id,
}) => {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-white/75">
        {icon}
      </div>
      <input
        id={id}
        type={type}
        dir={dir}
        inputMode={inputMode}
        maxLength={maxLength}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className={cn(
          'min-h-[48px] w-full rounded-xl border pr-11 pl-4 py-3 text-sm transition-all',
          'bg-white/12 border-white/25 text-white placeholder:text-white/55 backdrop-blur-md',
          'focus:bg-white/18 focus:outline-none focus:ring-2 focus:ring-violet-400/50 focus:border-violet-300/70',
          dir === 'ltr' && 'text-left font-mono-num tracking-wide'
        )}
      />
    </div>
  );
};

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ checked, onChange, id }) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      id={id}
      onClick={onChange}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-white/25 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400',
        checked ? 'bg-violet-500/90' : 'bg-white/15'
      )}
    >
      <span
        className={cn(
          'inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200',
          checked ? '-translate-x-6' : '-translate-x-1'
        )}
      />
    </button>
  );
};

const VideoBackground: React.FC<VideoBackgroundProps> = ({ videoUrl, imageUrl }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (videoUrl && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Fallback silently if browser blocks autoplay
      });
    }
  }, [videoUrl]);

  // Live 60fps looping ambient gaming particles & aurora waves
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = Array.from({ length: 34 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 3.5,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.25 - Math.random() * 0.55,
      alpha: 0.25 + Math.random() * 0.5,
      hue: idx % 3 === 0 ? '167, 139, 250' : idx % 3 === 1 ? '56, 189, 248' : '244, 114, 182',
    }));

    let tick = 0;
    const render = () => {
      tick += 0.014;
      ctx.clearRect(0, 0, width, height);

      // Soft moving ambient glow orbs
      const orb1X = width * (0.28 + Math.sin(tick * 0.7) * 0.14);
      const orb1Y = height * (0.35 + Math.cos(tick * 0.5) * 0.12);
      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 10, orb1X, orb1Y, width * 0.38);
      grad1.addColorStop(0, 'rgba(139, 92, 246, 0.28)');
      grad1.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const orb2X = width * (0.72 + Math.cos(tick * 0.6) * 0.14);
      const orb2Y = height * (0.65 + Math.sin(tick * 0.8) * 0.12);
      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 10, orb2X, orb2Y, width * 0.36);
      grad2.addColorStop(0, 'rgba(14, 165, 233, 0.22)');
      grad2.addColorStop(1, 'rgba(14, 165, 233, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Drifting glowing bokeh sparks
      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx + Math.sin(tick + p.y * 0.01) * 0.2;
          p.y += p.vy;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden bg-slate-950">
      {imageUrl && (
        <img
          src={imageUrl}
          alt="فضای زنده فروشگاه بازی و کنسول گیم‌لند"
          referrerPolicy="no-referrer"
          className="animate-live-backdrop absolute inset-0 h-full w-full object-cover"
        />
      )}
      {videoUrl && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}
      {/* Atmospheric scrim + live canvas energy overlay */}
      <div className="absolute inset-0 bg-slate-950/45 dark:bg-slate-950/60" />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/50" />
    </div>
  );
};

const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, brandName = 'گیم‌لند' }) => {
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [remember, setRemember] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanName = username.trim();
    const normalizedPhone = normalizeDigits(phone).replace(/\s|-/g, '');

    if (cleanName.length < 2) {
      setErrorMessage('لطفاً نام و نام خانوادگی یا نام کاربری خود را وارد کنید.');
      return;
    }

    if (!/^09\d{9}$/.test(normalizedPhone)) {
      setErrorMessage('شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود (مثلاً 09123456789).');
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      setIsSuccess(true);
      await new Promise((resolve) => setTimeout(resolve, 250));
      await onSubmit(cleanName, normalizedPhone, remember);
    } finally {
      setIsSubmitting(false);
      setIsSuccess(false);
    }
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl p-7 sm:p-8 text-white',
        'backdrop-blur-2xl backdrop-saturate-150',
        'bg-white/14 dark:bg-slate-950/32',
        'border border-white/30 dark:border-white/18',
        'ring-1 ring-inset ring-white/25',
        'shadow-[0_24px_70px_-15px_rgba(0,0,0,0.7)]'
      )}
    >
      {/* Subtle diagonal glass reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-white/15 blur-3xl"
      />

      <div className="relative mb-7 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-violet-600/85 text-white shadow-lg shadow-violet-600/35 backdrop-blur-md">
          <Game size={28} variant="Bulk" color="currentColor" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          منوی سفارش {brandName}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-white/80">
          برای انتخاب کنسول و ثبت لیست بازی‌ها جهت تحویل به صندوق، نام و شماره تماس خود را وارد کنید.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative space-y-4">
        <div>
          <label
            htmlFor="customer-username"
            className="mb-1.5 block text-xs font-semibold text-white/85"
          >
            نام یا نام کاربری
          </label>
          <FormInput
            id="customer-username"
            icon={<User size={18} variant="Bulk" color="currentColor" />}
            type="text"
            placeholder="مثلاً: امیرحسین رضایی"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <label
            htmlFor="customer-phone"
            className="mb-1.5 block text-xs font-semibold text-white/85"
          >
            شماره موبایل (جهت صدور قبض و اطلاع‌رسانی اتمام نصب)
          </label>
          <FormInput
            id="customer-phone"
            icon={<Call size={18} variant="Bulk" color="currentColor" />}
            type="tel"
            dir="ltr"
            inputMode="tel"
            maxLength={11}
            placeholder="09123456789"
            value={phone}
            onChange={(e) => setPhone(normalizeDigits(e.target.value))}
            required
          />
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl border border-rose-300/40 bg-rose-500/25 px-3.5 py-2.5 text-xs font-medium text-white backdrop-blur-md"
          >
            {errorMessage}
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2.5">
            <ToggleSwitch
              checked={remember}
              onChange={() => setRemember(!remember)}
              id="remember-me"
            />
            <label
              htmlFor="remember-me"
              className="cursor-pointer text-xs sm:text-sm text-white/85"
              onClick={() => setRemember(!remember)}
            >
              ذخیره مشخصات روی این گوشی
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            'mt-2 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200',
            isSuccess
              ? 'animate-success'
              : 'bg-violet-600/90 hover:bg-violet-500 shadow-violet-600/35 hover:shadow-violet-500/50 active:scale-[0.99]',
            'disabled:cursor-not-allowed disabled:opacity-70'
          )}
        >
          <span>{isSubmitting ? 'در حال ورود به منو...' : 'ورود و شروع انتخاب بازی'}</span>
          <ArrowLeft size={18} variant="Bold" color="currentColor" />
        </button>
      </form>
    </div>
  );
};

const LoginPage = {
  LoginForm,
  VideoBackground,
};

export default LoginPage;
