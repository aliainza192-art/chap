/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ProcessSettings, ProcessPreset } from '../types';
import { 
  FileText, 
  PenTool, 
  Monitor, 
  Image as ImageIcon, 
  Leaf, 
  Receipt,
  Sliders,
  Check,
  RotateCcw
} from 'lucide-react';

interface ControlPanelProps {
  settings: ProcessSettings;
  onChange: (newSettings: ProcessSettings) => void;
  onReset: () => void;
  lang: 'fa' | 'en';
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  settings,
  onChange,
  onReset,
  lang,
}) => {
  const isFa = lang === 'fa';

  const presets: { id: ProcessPreset; labelFa: string; labelEn: string; descFa: string; icon: React.ReactNode }[] = [
    {
      id: 'document',
      labelFa: 'متن و جزوه',
      labelEn: 'Document',
      descFa: 'حذف سایه ورق و سفیدسازی یکنواخت',
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 'handwritten',
      labelFa: 'دست‌نویس',
      labelEn: 'Handwriting',
      descFa: 'تقویت جوهر خودکار و مداد',
      icon: <PenTool className="w-4 h-4" />,
    },
    {
      id: 'dark_slide',
      labelFa: 'اسلاید تیره',
      labelEn: 'Dark Slide',
      descFa: 'معکوس‌سازی زمینه مشکی (۹۰٪ صرفه‌جویی)',
      icon: <Monitor className="w-4 h-4" />,
    },
    {
      id: 'photo_dither',
      labelFa: 'عکس و نمودار',
      labelEn: 'Dither / Photo',
      descFa: 'ترام نقطه‌ای برای چارت‌ها بدون لکه سیاه',
      icon: <ImageIcon className="w-4 h-4" />,
    },
    {
      id: 'eco_draft',
      labelFa: 'اکو پرینت',
      labelEn: 'Eco Draft',
      descFa: 'نازک‌سازی فونت و حداقل استهلاک کارتریج',
      icon: <Leaf className="w-4 h-4" />,
    },
    {
      id: 'receipt',
      labelFa: 'فاکتور و قبض',
      labelEn: 'Receipt',
      descFa: 'بازیابی حرارتی فونت‌های کم‌رنگ',
      icon: <Receipt className="w-4 h-4" />,
    },
  ];

  const updateSetting = <K extends keyof ProcessSettings>(key: K, value: ProcessSettings[K]) => {
    onChange({
      ...settings,
      [key]: value,
    });
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5 overflow-y-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />
          <h2 className="text-sm font-bold text-neutral-900 dark:text-white">
            {isFa ? 'تنظیمات بهینه‌سازی چاپ' : 'Print Optimization Settings'}
          </h2>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white flex items-center gap-1 transition-colors"
          title={isFa ? 'بازنشانی تنظیمات' : 'Reset to Preset Defaults'}
        >
          <RotateCcw className="w-3 h-3" />
          <span>{isFa ? 'پیش‌فرض' : 'Reset'}</span>
        </button>
      </div>

      {/* Preset Selector */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
          {isFa ? 'حالت سند (الگوی پیش‌فرض):' : 'Document Mode (Preset):'}
        </label>
        <div className="grid grid-cols-2 gap-2">
          {presets.map((p) => {
            const isActive = settings.preset === p.id;
            return (
              <button
                key={p.id}
                onClick={() => updateSetting('preset', p.id)}
                className={`p-2.5 text-right rounded-xl border transition-all text-xs flex flex-col justify-between ${
                  isActive
                    ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900 shadow-xs'
                    : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-white dark:bg-neutral-850 text-neutral-800 dark:text-neutral-200'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <div className="flex items-center gap-1.5 font-medium">
                    {p.icon}
                    <span>{isFa ? p.labelFa : p.labelEn}</span>
                  </div>
                  {isActive && <Check className="w-3.5 h-3.5" />}
                </div>
                <span className={`text-[10px] leading-tight ${isActive ? 'text-neutral-300 dark:text-neutral-600' : 'text-neutral-400 dark:text-neutral-500'}`}>
                  {isFa ? p.descFa : p.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sliders */}
      <div className="space-y-4 pt-2 border-t border-neutral-200/80 dark:border-neutral-800">
        <h3 className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">
          {isFa ? 'تنظیم دقیق آستانه‌گیری و سایه' : 'Fine Tuning & Shadow Removal'}
        </h3>

        {/* Adaptive Window (Shadow removal strength) */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-neutral-600 dark:text-neutral-400">
            <span>{isFa ? 'قدرت حذف سایه گوشی (پنجره محلی):' : 'Phone Shadow Removal Window:'}</span>
            <span className="font-mono text-neutral-900 dark:text-white font-semibold">
              {settings.adaptiveWindow}px
            </span>
          </div>
          <input
            type="range"
            min="15"
            max="95"
            step="2"
            value={settings.adaptiveWindow}
            onChange={(e) => updateSetting('adaptiveWindow', Number(e.target.value))}
            className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-neutral-900 dark:accent-white"
          />
        </div>

        {/* Threshold */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-neutral-600 dark:text-neutral-400">
            <span>{isFa ? 'حد آستانه جداسازی جوهر از کاغذ:' : 'Ink vs Paper Threshold:'}</span>
            <span className="font-mono text-neutral-900 dark:text-white font-semibold">
              {settings.threshold}
            </span>
          </div>
          <input
            type="range"
            min="60"
            max="210"
            value={settings.threshold}
            onChange={(e) => updateSetting('threshold', Number(e.target.value))}
            className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-neutral-900 dark:accent-white"
          />
        </div>

        {/* Contrast */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-neutral-600 dark:text-neutral-400">
            <span>{isFa ? 'کنتراست و وضوح نوشته‌ها:' : 'Contrast & Sharpness:'}</span>
            <span className="font-mono text-neutral-900 dark:text-white font-semibold">
              +{settings.contrast}%
            </span>
          </div>
          <input
            type="range"
            min="-10"
            max="80"
            value={settings.contrast}
            onChange={(e) => updateSetting('contrast', Number(e.target.value))}
            className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-neutral-900 dark:accent-white"
          />
        </div>

        {/* Border Clean Margin */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-neutral-600 dark:text-neutral-400">
            <span>{isFa ? 'پاکسازی سایه حاشیه (اختیاری):' : 'Border Margin Whitening (Optional):'}</span>
            <span className="font-mono text-neutral-900 dark:text-white font-semibold">
              {settings.borderMargin === 0 
                ? (isFa ? '۰٪ (حفظ کامل کناره‌ها)' : '0% (Preserve all edges)') 
                : `${settings.borderMargin}%`}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="15"
            value={settings.borderMargin}
            onChange={(e) => {
              const val = Number(e.target.value);
              onChange({
                ...settings,
                borderMargin: val,
                removeBorders: val > 0,
              });
            }}
            className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-neutral-900 dark:accent-white"
          />
          <p className="text-[10px] text-neutral-400">
            {isFa 
              ? 'روی ۰٪ کل محتوا، حاشیه‌ها و نوشته‌های لب برگ دست‌نخورده حفظ می‌شوند.' 
              : 'At 0%, all margins, edge notes, and content are fully preserved.'}
          </p>
        </div>
      </div>

      {/* Hardware Protection Toggles */}
      <div className="space-y-3 pt-2 border-t border-neutral-200/80 dark:border-neutral-800">
        <h3 className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">
          {isFa ? 'محافظت از قطعات و کاهش استهلاک' : 'Printer Protection Features'}
        </h3>

        {/* Pure White Background */}
        <label className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-200/80 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 cursor-pointer">
          <div className="text-xs">
            <span className="font-medium text-neutral-900 dark:text-white block">
              {isFa ? 'سفیدی مطلق پس‌زمینه (RGB 255,255,255)' : 'Force 100% Pure White Background'}
            </span>
            <span className="text-[10px] text-neutral-400">
              {isFa ? 'جلوگیری از پاشش هرگونه پودر خاکستری روی کاغذ' : 'Ensures zero toner is deposited on blank page'}
            </span>
          </div>
          <input
            type="checkbox"
            checked={settings.pureWhiteBackground}
            onChange={(e) => updateSetting('pureWhiteBackground', e.target.checked)}
            className="w-4 h-4 accent-neutral-900 dark:accent-white rounded"
          />
        </label>

        {/* Remove Borders */}
        <label className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-200/80 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 cursor-pointer">
          <div className="text-xs">
            <span className="font-medium text-neutral-900 dark:text-white block">
              {isFa ? 'سفید کردن کادرهای تیره اسکن و لبه میز' : 'Clean Dark Scan Glass & Table Borders'}
            </span>
            <span className="text-[10px] text-neutral-400">
              {isFa ? 'فقط در صورت وجود نوار سیاه اسکنر فعال کنید' : 'Enable only if dark scanner border strips appear'}
            </span>
          </div>
          <input
            type="checkbox"
            checked={settings.removeBorders}
            onChange={(e) => {
              const checked = e.target.checked;
              onChange({
                ...settings,
                removeBorders: checked,
                borderMargin: checked ? (settings.borderMargin || 4) : 0,
              });
            }}
            className="w-4 h-4 accent-neutral-900 dark:accent-white rounded"
          />
        </label>

        {/* Despeckle */}
        <label className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-200/80 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 cursor-pointer">
          <div className="text-xs">
            <span className="font-medium text-neutral-900 dark:text-white block">
              {isFa ? 'فیلتر دانه‌گیری و حذف لکه‌های ریز کاغذ' : 'Despeckle / Paper Noise Filter'}
            </span>
            <span className="text-[10px] text-neutral-400">
              {isFa ? 'پاکسازی گرد و غبار بدون آسیب به نقطه حروف' : 'Removes 1-2px noise specks without harming text'}
            </span>
          </div>
          <input
            type="checkbox"
            checked={settings.despeckle}
            onChange={(e) => updateSetting('despeckle', e.target.checked)}
            className="w-4 h-4 accent-neutral-900 dark:accent-white rounded"
          />
        </label>

        {/* Stroke Thinner (Eco) */}
        <label className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-200/80 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 cursor-pointer">
          <div className="text-xs">
            <span className="font-medium text-neutral-900 dark:text-white block">
              {isFa ? 'باریک‌سازی هوشمند خطوط (حالت اکو اقتصادی)' : 'Stroke Thinning (Eco Ink Saver)'}
            </span>
            <span className="text-[10px] text-neutral-400">
              {isFa ? 'کاهش ۳۰٪ بیشتر مصرف پودر در متون بولد' : 'Saves 30% more toner on bold fonts for draft reading'}
            </span>
          </div>
          <input
            type="checkbox"
            checked={settings.strokeThinner}
            onChange={(e) => updateSetting('strokeThinner', e.target.checked)}
            className="w-4 h-4 accent-neutral-900 dark:accent-white rounded"
          />
        </label>

        {/* Invert Dark Slide */}
        <label className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-200/80 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 cursor-pointer">
          <div className="text-xs">
            <span className="font-medium text-neutral-900 dark:text-white block">
              {isFa ? 'معکوس‌سازی زمینه اسلاید تیره به سفید' : 'Invert Dark Slides & Chalkboards'}
            </span>
            <span className="text-[10px] text-neutral-400">
              {isFa ? 'تبدیل اسلایدهای سیاه به سفید (نجات‌دهنده کارتریج)' : 'Crucial toner saver for university/business slides'}
            </span>
          </div>
          <input
            type="checkbox"
            checked={settings.invertDarkBackground}
            onChange={(e) => updateSetting('invertDarkBackground', e.target.checked)}
            className="w-4 h-4 accent-neutral-900 dark:accent-white rounded"
          />
        </label>
      </div>
    </div>
  );
};
