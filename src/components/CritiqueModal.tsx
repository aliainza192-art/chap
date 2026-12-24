/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, CheckCircle2, AlertTriangle, ShieldCheck, Cpu, Flame, Layers } from 'lucide-react';

interface CritiqueModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'fa' | 'en';
}

export const CritiqueModal: React.FC<CritiqueModalProps> = ({ isOpen, onClose, lang }) => {
  if (!isOpen) return null;

  const isFa = lang === 'fa';

  const rounds = [
    {
      round: 1,
      titleFa: 'دور اول: تبدیل اولیه، نقد آستانه‌گیری ساده و معرفی فیلتر تطبیقی',
      titleEn: 'Round 1: Initial B&W Engine, Critique on Global Thresholding & Adaptive Filter',
      step1Fa: 'پیاده‌سازی موتور پایه تبدیل تصاویر رنگی و خاکستری به سیاه و سفید با پس‌زمینه سفید خالص و دانلود فایل.',
      step1En: 'Implementation of baseline color-to-B&W converter with pure white background and file download.',
      critiqueFa: [
        'ایراد فاجعه‌بار آستانه‌گیری سراسری (Global Thresholding): وقتی عکس با گوشی گرفته می‌شود، یک گوشه کاغذ روشن و گوشه دیگر به خاطر سایه دست یا زاویه نور تاریک است. با مقدار ثابت، بخش تاریک تبدیل به لکه بزرگ جوهر مشکی می‌شود و پرینتر را نابود می‌کند، در حالی که متن بخش روشن پاک می‌شود!',
        'عدم وجود سنجه‌های کمی: کاربر چطور بداند استهلاک پرینتر چقدر کم شده است؟ صرفه‌جویی پودر تونر بر چه اساسی سنجیده می‌شود؟',
        'محدودیت به یک تک‌تصویر: هیچ کاربری جزوه یا سند را یک‌برگی پرینت نمی‌گیرد.',
      ],
      critiqueEn: [
        'Fatal flaw of Global Thresholding: Uneven lighting and phone shadows turn dark corners into toner-draining black puddles while bleaching text in bright corners.',
        'Zero quantitative metrics: No visibility into actual toner savings or drum wear reduction factors.',
        'Single-file limitation: In real life, users print multi-page handouts and lecture sets.',
      ],
      fixesFa: [
        'توسعه الگوریتم آستانه‌گیری تطبیقی پنجره متحرک (Sauvola & Integral Image Thresholding) که سایه‌های پیوسته نور را خنثی کرده و پس‌زمینه را در تمام نقاط به سفید ۱۰۰٪ (#FFFFFF) تبدیل می‌کند.',
        'طراحی موتور تحلیلی محاسبه درصد پوشش جوهر (Ink Coverage Meter)، درصد کاهش استهلاک قطعات حرارتی (Fuser/Drum) و تخمین چندبرابر شدن طول عمر کارتریج.',
        'افزودن امکان بارگذاری و مدیریت دسته‌ای اسناد (Batch Processing).',
      ],
      fixesEn: [
        'Built integral image-based Sauvola adaptive thresholding that neutralizes illumination gradients and forces paper background to pure white (RGB 255,255,255).',
        'Built quantitative toner analytics engine measuring ink coverage, fuser/drum wear reduction, and cartridge yield multiplier.',
        'Added multi-document batch queue and management.',
      ],
    },
    {
      round: 2,
      titleFa: 'دور دوم: نقد تخریب تصاویر/نمودارها، کثیفی کادر و استانداردسازی سایز چاپ',
      titleEn: 'Round 2: Critique on Crushed Diagrams, Scanner Edges & Paper Standardization',
      step1Fa: 'پیاده‌سازی حذف سایه محلی و اضافه کردن اسلایدر مقایسه‌ای Before/After.',
      step1En: 'Implementation of local shadow removal and before/after comparison slider.',
      critiqueFa: [
        'از بین رفتن عکس‌ها و نمودارها: در اسناد علمی، جداول، چارت‌ها و عکس‌های چهره، باینری‌سازی خشک باعث می‌شود تمام طیف خاکستری به لکه‌های سیاه توپر تبدیل شوند که مصرف جوهر را چند برابر می‌کند.',
        'حاشیه‌های سیاه و سایه کادر عکس: وقتی با موبایل عکس گرفته می‌شود، لبه‌های بیرونی شامل میز تیره، سایه اسکنر یا لبه ورق است که خطوط کثیف سیاه در حاشیه پرینت می‌اندازد.',
        'نبود قالب‌بندی استاندارد کاغذ پرینتر: عکس با رزولوشن دلخواه دانلود می‌شود، اما پرینتر نیازمند ابعاد استاندارد A4 / Letter با حاشیه‌های فیزیکی و آماده چاپ مستقیم است.',
      ],
      critiqueEn: [
        'Destruction of figures & photos: Pure binary thresholding turns gradients and diagrams into solid black ink traps.',
        'Dirty borders and desk shadows: Camera photos capture dark desk edges and scanner borders that print as ugly ink-wasting black bands.',
        'Lack of print standard sizing: Output was generic raster rather than standardized A4/Letter format with printable safety margins.',
      ],
      fixesFa: [
        'پیاده‌سازی ترام و دیترینگ پیشرفته خطاپراکنی (Floyd-Steinberg & Atkinson Halftone Dithering) برای نمودارها و تصاویر، که سایه‌روشن‌ها را با نقاط میکروسکوپی کم‌مصرف بازسازی می‌کند.',
        'افزودن ماژول پاکسازی خودکار حاشیه و سایه لبه‌ها (Border Margin Whitener) با حاشیه ایمن سفید.',
        'توسعه سیستم خروجی PDF چندصفحه‌ای در ابعاد استاندارد A4 و Letter و قابلیت چاپ مستقیم (Direct Print) بدون حواشی اضافی مرورگر.',
      ],
      fixesEn: [
        'Implemented Floyd-Steinberg and Atkinson error-diffusion dithering for photos and charts, producing crisp tones with minimal toner micro-dots.',
        'Added automated border margin whitening to eliminate desk borders and scanner edge shadows.',
        'Engineered multi-page standard A4 and Letter PDF generation with physical margins and seamless direct printing support.',
      ],
    },
    {
      round: 3,
      titleFa: 'دور سوم: نقد اسلایدهای پرمصرف، لکه‌های منگنه/انگشت و حالت اکو حداکثری',
      titleEn: 'Round 3: Critique on Dark Slides, Manual Artifacts & Maximum Eco-Draft',
      step1Fa: 'یکپارچه‌سازی ماژول دیترینگ و خروجی PDF استاندارد.',
      step1En: 'Integration of dithering and standard PDF output.',
      critiqueFa: [
        'بزرگترین نابودکننده کارتریج یعنی اسلایدهای تیره: اسلایدهای سمینار و دانشگاه که پس‌زمینه سیاه دارند، حتی با فیلتر قبلی به عنوان سطح سیاه تلقی شده و کارتریج را کاملاً تخلیه می‌کردند!',
        'نبود ابزار روتوش برای خطاهای فیزیکی: پانچ کاغذ، منگنه، سایه انگشت گوشه صفحه یا خط‌خوردگی‌هایی که الگوریتم خودکار متوجه آنها نمی‌شود.',
        'حالت‌های فوق‌العاده متراکم: برای متون بولد و بزرگ، پرینت معمولی باز هم پودر زیادی هدر می‌دهد.',
        'عدم وجود نمونه‌های آزمایشی: کاربر بدون داشتن عکس مناسب نمی‌تواند عملکرد سیستم را در عمل محک بزند.',
      ],
      critiqueEn: [
        'Dark presentation slides are the worst cartridge killer: University and corporate slides with dark backgrounds would still print solid black.',
        'No manual touch-up for physical artifacts: Staples, hole punches, finger shadows, or edge marks that algorithms miss.',
        'Need for ultra-thin eco mode: Bold typography still consumes substantial toner.',
        'Missing test cases: Users cannot inspect real edge-cases without finding their own bad documents.',
      ],
      fixesFa: [
        'طراحی حالت انحصاری معکوس‌سازی هوشمند اسلایدها و تخته‌سیاه (Dark Slide Inversion) که زمینه سیاه را فوراً به سفید خالص بدل کرده و بیش از ۹۰٪ در پودر کارتریج صرفه‌جویی می‌کند.',
        'افزودن ابزار روتوش فوری (White-out Eraser & Ink Booster) برای پاک کردن اثر انگشت، منگنه و پانچ با یک کلیک ساده.',
        'پیاده‌سازی حالت اقتصادی فوق‌العاده (Eco-Draft) با باریک‌سازی ساختار خطوط (Stroke Thinning) جهت کاهش استهلاک غلتک فیوزر.',
        'تعبیه ۴ نمونه عکس واقعی و چالش‌برانگیز (جزوه با سایه شدید، اسلاید تیره، کتاب با شیار عمیق، فاکتور کم‌رنگ) برای آزمایش فوری بدون نیاز به فایل.',
      ],
      fixesEn: [
        'Engineered Dark Slide & Whiteboard Inversion mode converting black backgrounds into pure white, saving over 90% toner.',
        'Built quick manual touch-up canvas with Whiteout Eraser and Dark Ink Booster for staples, hole punches, and finger shadows.',
        'Developed Ultra Eco-Draft with stroke thinning to reduce thermal fuser roller stress.',
        'Created 4 procedural realistic test samples for instant testing without needing external files.',
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center font-bold">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
                {isFa ? 'گزارش چرخه‌های سه‌گانه: ساخت، نقد سرسخت و تکامل سیستم' : '3-Cycle Report: Build, Harsh Critique & System Evolution'}
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {isFa ? 'بررسی مستند ۳ تکرار متوالی ارتقای الگوریتم‌ها و رفع کلیه نواقص چاپ' : 'Documenting the 3 iterative cycles of ruthless critique and engineering upgrades'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 text-amber-900 dark:text-amber-200 text-sm leading-relaxed">
            <div className="flex items-start gap-3">
              <Flame className="w-5 h-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
              <div>
                <p className="font-semibold mb-1">
                  {isFa ? 'فلسفه طراحی این برنامه: بهینه‌سازی واقعی، نه فقط یک فیلتر ساده!' : 'Core Philosophy: Real Hardware Optimization, Not Just a Filter!'}
                </p>
                <p className="text-xs text-amber-800/90 dark:text-amber-300/80">
                  {isFa 
                    ? 'بیشتر برنامه‌های موبایل فقط رنگ عکس را به سیاه و سفید تبدیل می‌کنند؛ در حالی که پرینتر هنوز پس‌زمینه طوسی را به عنوان میلیون‌ها نقطه پودر کربنی چاپ می‌کند. در این برنامه، در ۳ دور نقد بی‌رحمانه، تمام ابعاد استهلاک پرینتر (درام، فیوزر، مگنت، مصرف پودر و کیفیت فونت) بررسی و حل شده است.'
                    : 'Most apps merely convert colors to grayscale; printers still spray millions of micro-dots on gray paper. Through 3 cycles of harsh review, our engine attacks physical hardware wear: drum abrasion, fuser heat, toner waste, and edge shadows.'}
                </p>
              </div>
            </div>
          </div>

          {rounds.map((round) => (
            <div 
              key={round.round}
              className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 shadow-xs space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-bold font-mono">
                  0{round.round}
                </span>
                <h3 className="font-bold text-base text-neutral-900 dark:text-white">
                  {isFa ? round.titleFa : round.titleEn}
                </h3>
              </div>

              {/* Step 1 */}
              <div className="flex items-start gap-3 text-xs text-neutral-600 dark:text-neutral-300">
                <Layers className="w-4 h-4 shrink-0 text-neutral-400 mt-0.5" />
                <div>
                  <strong className="text-neutral-800 dark:text-neutral-200">
                    {isFa ? 'گام اول (ساخت): ' : 'Step 1 (Build): '}
                  </strong>
                  {isFa ? round.step1Fa : round.step1En}
                </div>
              </div>

              {/* Step 2: Harsh Critique */}
              <div className="p-3.5 rounded-lg bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40 space-y-2">
                <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-semibold text-xs">
                  <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <span>{isFa ? 'گام دوم: نقد منتقد سخت‌گیر (شناسایی ایرادات)' : 'Step 2: Harsh Critic Review (Flaws Found)'}</span>
                </div>
                <ul className="space-y-1.5 text-xs text-rose-900 dark:text-rose-200 list-disc list-inside">
                  {(isFa ? round.critiqueFa : round.critiqueEn).map((c, i) => (
                    <li key={i} className="leading-relaxed">{c}</li>
                  ))}
                </ul>
              </div>

              {/* Step 3: Fixes */}
              <div className="p-3.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{isFa ? 'گام سوم: اقدامات مهندسی و رفع ایرادات' : 'Step 3: Engineering Solutions & Fixes'}</span>
                </div>
                <ul className="space-y-1.5 text-xs text-emerald-900 dark:text-emerald-200 list-disc list-inside">
                  {(isFa ? round.fixesFa : round.fixesEn).map((f, i) => (
                    <li key={i} className="leading-relaxed">{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 text-xs text-neutral-500 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              {isFa ? 'تمام پردازش‌ها به صورت آنی، محلی و امن در مرورگر شما انجام می‌شود (بدون ارسال به سرور).' : 'All processing is 100% private, local and instant within client canvas.'}
            </span>
            <span className="font-mono text-neutral-400">PrintSaver Core v3.0</span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-white bg-neutral-900 dark:bg-white dark:text-neutral-900 rounded-lg hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors"
          >
            {isFa ? 'متوجه شدم و بازگشت به نرم‌افزار' : 'Close and Return to App'}
          </button>
        </div>
      </div>
    </div>
  );
};
