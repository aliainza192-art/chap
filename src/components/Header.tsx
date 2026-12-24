/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Printer, Download, Sparkles, Moon, Sun, Globe } from 'lucide-react';

interface HeaderProps {
  lang: 'fa' | 'en';
  onToggleLang: () => void;
  isDark: boolean;
  onToggleDark: () => void;
  onOpenCritique: () => void;
  onOpenExport: () => void;
  onOpenGuidelines: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  isDark,
  onToggleDark,
  onOpenCritique,
  onOpenExport,
  onOpenGuidelines,
}) => {
  const isFa = lang === 'fa';

  return (
    <header className="flex items-center justify-between gap-8 px-6 py-3.5 border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md sticky top-0 z-40 transition-colors">
      {/* Zone 1: Single text element wordmark */}
      <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
        <div className="w-8 h-8 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center font-bold">
          <Printer className="w-4 h-4" />
        </div>
        <span className="text-base font-bold tracking-tight text-neutral-900 dark:text-white">
          PrintSaver
        </span>
        <span className="hidden sm:inline text-xs text-neutral-400">|</span>
        <span className="hidden sm:inline text-xs text-neutral-500 dark:text-neutral-400 font-medium">
          {isFa ? 'بهینه‌ساز عکس برای چاپ و کاهش استهلاک پرینتر' : 'Eco-Print & Hardware Optimizer'}
        </span>
      </div>

      {/* Zone 2: Clean single-line text navigation links */}
      <nav className="hidden lg:flex items-center gap-6 text-xs font-medium text-neutral-600 dark:text-neutral-300">
        <button
          onClick={onOpenCritique}
          className="hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>{isFa ? 'نقد ۳گانه و تکامل سیستم' : '3-Cycle Critique & Evolution'}</span>
        </button>

        <button
          onClick={onOpenGuidelines}
          className="hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          {isFa ? 'اصول کاهش مصرف کارتریج' : 'Toner Saving Guide'}
        </button>

        {/* Language switch */}
        <button
          onClick={onToggleLang}
          className="hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-1"
          title="تغییر زبان / Switch Language"
        >
          <Globe className="w-3.5 h-3.5" />
          <span className="font-mono uppercase">{isFa ? 'English' : 'فارسی'}</span>
        </button>

        {/* Dark mode switch */}
        <button
          onClick={onToggleDark}
          className="hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 p-1 rounded-md"
          title={isDark ? 'حالت روشن' : 'Dark Mode'}
        >
          {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-neutral-600" />}
        </button>
      </nav>

      {/* Zone 3: 1 primary action */}
      <div className="flex items-center gap-2.5 shrink-0">
        {/* Mobile buttons */}
        <button
          onClick={onOpenCritique}
          className="lg:hidden p-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"
          title={isFa ? 'نقد و تکامل' : 'Critiques'}
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
        </button>

        <button
          onClick={onToggleDark}
          className="lg:hidden p-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-neutral-600" />}
        </button>

        <button
          onClick={onOpenExport}
          className="px-4 py-2 text-xs font-semibold text-white bg-neutral-900 dark:bg-white dark:text-neutral-900 rounded-xl hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all flex items-center gap-1.5 shadow-xs whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{isFa ? 'دانلود و چاپ سند' : 'Download & Print'}</span>
        </button>
      </div>
    </header>
  );
};
