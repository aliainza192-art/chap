/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProcessPreset = 
  | 'document'      // اسناد چاپی و جزوات استاندارد
  | 'handwritten'   // دست‌نویس، خودکار و مداد
  | 'dark_slide'    // اسلایدهای پس‌زمینه تیره (حداکثر صرفه‌جویی تونر)
  | 'photo_dither'  // عکس و نمودارها با تکنیک ترام (Dithering)
  | 'eco_draft'     // حالت فوق‌العاده اقتصادی (حداقل استهلاک درام و پودر)
  | 'receipt';      // فاکتورهای کم‌رنگ و کاغذی حرارتی

export interface ProcessSettings {
  preset: ProcessPreset;
  threshold: number;         // 0 - 255 (حد آستانه جداسازی متن از زمینه)
  adaptiveWindow: number;    // اندازه پنجره محلی برای رفع سایه (15 - 95)
  adaptiveK: number;         // ضریب حساسیت محلی (0.05 - 0.5)
  contrast: number;          // افزایش کنتراست (-50 تا +100)
  brightness: number;        // روشنایی (-50 تا +50)
  despeckle: boolean;        // حذف نویز و دانه‌های کثیف ریز
  despeckleRadius: number;   // شعاع نویزگیری (1 - 3)
  removeBorders: boolean;    // پاکسازی خودکار سایه کادرها و لبه‌های کاغذ
  borderMargin: number;      // حاشیه سفید لبه (پیکسل یا درصد)
  invertDarkBackground: boolean; // معکوس‌سازی هوشمند اسلایدها و تخته سیاه
  ditherType: 'none' | 'floyd-steinberg' | 'atkinson';
  strokeThinner: boolean;    // باریک‌سازی خطوط در حالت اکو برای صرفه‌جویی مضاعف
  pureWhiteBackground: boolean; // اعمال مطلق سفیدی (RGB: 255, 255, 255)
}

export interface TonerStats {
  originalDarkPixelPercentage: number;   // درصد پیکسل‌های تیره در عکس اولیه
  processedDarkPixelPercentage: number;  // درصد پیکسل‌های تیره در عکس نهایی
  tonerSavedPercentage: number;          // درصد تخمینی صرفه‌جویی در پودر/جوهر
  wearReductionFactor: number;           // فاکتور کاهش استهلاک قطعات پرینتر (درام، فیوزر و رولر)
  estimatedPageYieldMultiplier: number;  // چند برابر شدن طول عمر کارتریج
  pureWhiteCoverage: number;             // درصد پیکسل‌های سفید مطلق
}

export interface BatchItem {
  id: string;
  name: string;
  originalDataUrl: string;
  originalWidth: number;
  originalHeight: number;
  processedDataUrl: string | null;
  settings: ProcessSettings;
  stats: TonerStats | null;
  isProcessing: boolean;
}

export type PaperFormat = 'A4' | 'Letter' | 'FitOriginal';
export type Orientation = 'portrait' | 'landscape' | 'auto';

export interface ExportConfig {
  format: PaperFormat;
  orientation: Orientation;
  marginMm: number; // 0, 5, 10, 15
  quality: number; // 0.8 - 1.0
  addPageNumbers: boolean;
}
