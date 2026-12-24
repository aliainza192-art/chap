/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Shield, AlertOctagon, CheckCircle2, Zap } from 'lucide-react';

interface GuidelinesModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'fa' | 'en';
}

export const GuidelinesModal: React.FC<GuidelinesModalProps> = ({ isOpen, onClose, lang }) => {
  if (!isOpen) return null;
  const isFa = lang === 'fa';

  const tips = [
    {
      titleFa: 'چرا پس‌زمینه سفید خالص (RGB 255,255,255) برای پرینتر حیاتی است؟',
      titleEn: 'Why is Pure White (RGB 255,255,255) critical for printers?',
      descFa: 'در پرینترهای لیزری و جوهرافشان، اگر حتی ۱ درصد تیرگی یا خاکستری در پس‌زمینه کاغذ باشد، لیزر سطح درام را باردار کرده و پودر کربنی به صورت میلیون‌ها ذره میکروسکوپی در کل صفحه پاشیده می‌شود. این کار علاوه بر مصرف غیرضروری تونر، دمای هیتر فیوزر را بالا می‌برد و باعث چسبیدن پودر به غلتک پرس و خرابی زودهنگام درام می‌شود.',
      descEn: 'Even 1% gray tint in background causes the laser to charge the OPC drum across the whole page, wasting micro-toner particles everywhere, overheating the fuser, and causing premature drum abrasion.',
    },
    {
      titleFa: 'معکوس‌سازی اسلایدهای تیره پرزنتیشن',
      titleEn: 'Dark Slide & Whiteboard Inversion',
      descFa: 'پرینت یک فایل اسلاید ۳۰ صفحه‌ای با پس‌زمینه سیاه یا سرمه‌ای، معادل چاپ بیش از ۱۰۰۰ صفحه متن استاندارد تونر مصرف می‌کند! با قابلیت اختصاصی «اسلاید تیره»، زمینه تیره به سفید مطلق تبدیل شده و متون و نمودارها مشکی می‌شوند.',
      descEn: 'Printing 30 dark presentation slides consumes as much toner as 1,000 standard text pages. Our Invert mode turns black backgrounds white while darkening text and diagrams.',
    },
    {
      titleFa: 'استفاده از ترام (Halftone Dithering) به جای لکه‌های سیاه در عکس‌ها',
      titleEn: 'Halftone Dithering vs Solid Black Ink Clumping',
      descFa: 'وقتی تصویری دارای چهره یا نمودار است، الگوریتم‌های سنتی آن را به سیاهی غلیظ تبدیل می‌کنند که جوهر زیادی می‌مکد. الگوریتم‌های فلوید-اشتاینبرگ و اتکینسون با نقاط فاصله‌دار، سایه‌ها را با یک‌سوم مصرف تونر نمایش می‌دهند.',
      descEn: 'Photos and charts normally clump into solid black ink traps. Error-diffusion dithering creates sparse dot matrices reproducing tones with a fraction of toner.',
    },
    {
      titleFa: 'حذف لبه‌های تاریک اسکن و حاشیه‌های میز',
      titleEn: 'Automatic Scanner Border & Desk Shadow Cleanup',
      descFa: 'عکس‌هایی که با موبایل از روی میز یا کتاب‌ها گرفته می‌شوند معمولاً کادرهای تیره در لبه‌ها دارند. این نرم‌افزار به صورت خودکار حاشیه‌های ایمن را سفید می‌کند تا پرینتر نوار مشکی چاپ نکند.',
      descEn: 'Phone camera photos capture table edges and dark frame borders. Automated border whitening stops printers from wasting thick black border stripes.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[85vh] flex flex-col bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-neutral-900 dark:text-white">
                {isFa ? 'راهنمای محافظت از قطعات مکانیکی پرینتر و کاهش استهلاک' : 'Printer Wear Protection & Cartridge Guide'}
              </h2>
              <p className="text-xs text-neutral-500">
                {isFa ? 'چگونه این برنامه تا ۷۰ الی ۹۰ درصد هزینه و استهلاک چاپ را کاهش می‌دهد؟' : 'How this software reduces hardware maintenance costs by up to 90%'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-neutral-900 dark:hover:text-white rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Danger box */}
            <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40 space-y-2">
              <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-bold text-xs">
                <AlertOctagon className="w-4 h-4 text-rose-600" />
                <span>{isFa ? 'عوامل اصلی استهلاک و خرابی پرینتر در چاپ عادی' : 'Root Causes of Printer Degradation'}</span>
              </div>
              <ul className="text-xs text-rose-900 dark:text-rose-200 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>{isFa ? 'ساییدگی غلتک درام (OPC Drum) ناشی از چاپ پس‌زمینه‌های غبارآلود' : 'Drum roller abrasion from background gray dust'}</li>
                <li>{isFa ? 'دمای بیش از حد فیوزر جهت ذوب لایه‌های سنگین کربن زمینه' : 'Fuser overheating trying to bake large black patches'}</li>
                <li>{isFa ? 'پر شدن سریع کارتریج باطله و نشت پودر درون دستگاه' : 'Premature waste-toner overflow and internal dusting'}</li>
                <li>{isFa ? 'مصرف بیهوده تونر تا ۳ برابر بیشتر از استاندارد صفحات متن' : '300% unnecessary toner consumption on raw scans'}</li>
              </ul>
            </div>

            {/* Solution box */}
            <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 space-y-2">
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{isFa ? 'مزایای استفاده از PrintSaver' : 'Benefits of PrintSaver Optimization'}</span>
              </div>
              <ul className="text-xs text-emerald-900 dark:text-emerald-200 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>{isFa ? 'پس‌زمینه ۱۰۰٪ سفید: حتی یک ذره پودر در نواحی خالی مصرف نمی‌شود' : '100% Pure White: Exactly zero toner on paper margins'}</li>
                <li>{isFa ? 'خنثی‌سازی کامل سایه‌های نور و زاویه دست و گوشی' : 'Complete neutralization of phone camera illumination angles'}</li>
                <li>{isFa ? 'افزایش طول عمر هر کارتریج به ۲ تا ۳.۵ برابر ظرفیت نامی' : 'Doubles or triples practical cartridge page capacity'}</li>
                <li>{isFa ? 'کاهش حرارت فیوزر و کاهش استهلاک مکانیکی رولرهای کاغذ' : 'Lowers fuser thermal stress and mechanical roller strain'}</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4 pt-3 border-t border-neutral-200 dark:border-neutral-800">
            {tips.map((tip, idx) => (
              <div key={idx} className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-850 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 dark:text-white">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isFa ? tip.titleFa : tip.titleEn}</span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {isFa ? tip.descFa : tip.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-white bg-neutral-900 dark:bg-white dark:text-neutral-900 rounded-lg hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors"
          >
            {isFa ? 'متوجه شدم' : 'Understood'}
          </button>
        </div>
      </div>
    </div>
  );
};
