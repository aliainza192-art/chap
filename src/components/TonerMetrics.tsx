/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TonerStats } from '../types';
import { ShieldCheck, Zap, Droplet, Gauge, Check } from 'lucide-react';

interface TonerMetricsProps {
  stats: TonerStats | null;
  lang: 'fa' | 'en';
}

export const TonerMetrics: React.FC<TonerMetricsProps> = ({ stats, lang }) => {
  const isFa = lang === 'fa';

  if (!stats) {
    return (
      <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 text-center text-xs text-neutral-400">
        {isFa ? 'داده‌های استهلاک پس از بارگذاری تصویر نمایش داده می‌شود.' : 'Wear metrics will appear after processing.'}
      </div>
    );
  }

  return (
    <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-xs font-bold text-neutral-900 dark:text-white uppercase tracking-wider">
            {isFa ? 'شاخص‌های کاهش استهلاک و مصرف تونر' : 'Toner & Printer Wear Metrics'}
          </h3>
        </div>
        <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
          <Check className="w-3 h-3" />
          {isFa ? 'بهینه‌سازی شده' : 'Optimized'}
        </span>
      </div>

      {/* Hero Metric Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Metric 1 */}
        <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200/70 dark:border-neutral-800 flex flex-col justify-between">
          <span className="text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
            <Droplet className="w-3 h-3 text-neutral-600 dark:text-neutral-300" />
            {isFa ? 'صرفه‌جویی تونر' : 'Toner Saved'}
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
              {stats.tonerSavedPercentage}%
            </span>
            <span className="text-[10px] text-neutral-400">
              {isFa ? 'کاهش پودر' : 'less powder'}
            </span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200/70 dark:border-neutral-800 flex flex-col justify-between">
          <span className="text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-neutral-600 dark:text-neutral-300" />
            {isFa ? 'کاهش استهلاک' : 'Wear Reduction'}
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold font-mono text-neutral-900 dark:text-white">
              {stats.wearReductionFactor}x
            </span>
            <span className="text-[10px] text-neutral-400">
              {isFa ? 'عمر درام/فیوزر' : 'drum life'}
            </span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200/70 dark:border-neutral-800 flex flex-col justify-between">
          <span className="text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
            <Zap className="w-3 h-3 text-neutral-600 dark:text-neutral-300" />
            {isFa ? 'ظرفیت چاپ کارتریج' : 'Cartridge Yield'}
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold font-mono text-sky-600 dark:text-sky-400">
              {stats.estimatedPageYieldMultiplier}x
            </span>
            <span className="text-[10px] text-neutral-400">
              {isFa ? 'برگ بیشتر' : 'more pages'}
            </span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200/70 dark:border-neutral-800 flex flex-col justify-between">
          <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
            {isFa ? 'سفیدی مطلق کاغذ' : 'Pure White Surface'}
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold font-mono text-neutral-900 dark:text-white">
              {stats.pureWhiteCoverage}%
            </span>
            <span className="text-[10px] text-neutral-400">
              #FFFFFF
            </span>
          </div>
        </div>
      </div>

      {/* Visual Density Comparison Bar */}
      <div className="p-3.5 rounded-xl bg-neutral-50/70 dark:bg-neutral-800/30 border border-neutral-200/60 dark:border-neutral-800 space-y-2">
        <div className="flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-300">
          <span>{isFa ? 'تراکم جوهر خام تصویر اولیه:' : 'Raw Image Ink Load:'}</span>
          <span className="font-mono font-semibold">{stats.originalDarkPixelPercentage}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden">
          <div 
            className="h-full bg-neutral-400 dark:bg-neutral-500 rounded-full transition-all duration-300"
            style={{ width: `${Math.min(100, stats.originalDarkPixelPercentage)}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-300 pt-1">
          <span>{isFa ? 'تراکم جوهر پس از حذف زمینه و بهینه‌سازی:' : 'Clean Optimized Ink Load:'}</span>
          <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
            {stats.processedDarkPixelPercentage}%
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden">
          <div 
            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${Math.min(100, stats.processedDarkPixelPercentage)}%` }}
          />
        </div>
      </div>
    </div>
  );
};
