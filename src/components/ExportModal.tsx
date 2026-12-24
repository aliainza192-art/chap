/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import JSZip from 'jszip';
import { BatchItem, ExportConfig, PaperFormat } from '../types';
import { 
  X, 
  FileDown, 
  Printer, 
  FileText, 
  Archive, 
  Check, 
  Settings2,
  Sparkles
} from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: BatchItem[];
  currentItemIndex: number;
  lang: 'fa' | 'en';
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  items,
  currentItemIndex,
  lang,
}) => {
  const isFa = lang === 'fa';
  const currentItem = items[currentItemIndex] || items[0];

  const [exportScope, setExportScope] = useState<'current' | 'all'>(items.length > 1 ? 'all' : 'current');
  const [config, setConfig] = useState<ExportConfig>({
    format: 'A4',
    orientation: 'auto',
    marginMm: 10,
    quality: 0.95,
    addPageNumbers: items.length > 1,
  });
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  // Single PNG Download
  const handleDownloadPNG = () => {
    if (!currentItem?.processedDataUrl) return;
    const a = document.createElement('a');
    a.href = currentItem.processedDataUrl;
    a.download = `PrintSaver_${currentItem.name.replace(/\.[^/.]+$/, '')}_clean.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setExportSuccess(isFa ? 'فایل PNG با کیفیت بالا دانلود شد' : 'High-res PNG downloaded');
    setTimeout(() => setExportSuccess(null), 3000);
  };

  // Direct Browser Print (window.print())
  const handleDirectPrint = () => {
    window.print();
  };

  // PDF Export using jsPDF
  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      const itemsToExport = exportScope === 'all' 
        ? items.filter((i) => i.processedDataUrl)
        : [currentItem];

      if (itemsToExport.length === 0) return;

      // Determine dimensions for A4 or Letter
      const isA4 = config.format === 'A4';
      const pdfWidth = isA4 ? 210 : 215.9; // mm
      const pdfHeight = isA4 ? 297 : 279.4; // mm

      let pdf: jsPDF | null = null;

      for (let i = 0; i < itemsToExport.length; i++) {
        const item = itemsToExport[i];
        if (!item.processedDataUrl) continue;

        // Auto orientation detection
        const isLandscape = config.orientation === 'landscape' || 
          (config.orientation === 'auto' && item.originalWidth > item.originalHeight);
        
        const orientation = isLandscape ? 'landscape' : 'portrait';
        const pageW = isLandscape ? pdfHeight : pdfWidth;
        const pageH = isLandscape ? pdfWidth : pdfHeight;

        if (i === 0) {
          pdf = new jsPDF({
            orientation,
            unit: 'mm',
            format: config.format.toLowerCase(),
          });
        } else if (pdf) {
          pdf.addPage(config.format.toLowerCase(), orientation);
        }

        if (!pdf) continue;

        // Calculate fitted image dimensions respecting margins
        const margin = config.marginMm;
        const printableW = pageW - margin * 2;
        const printableH = pageH - margin * 2;

        const imgRatio = item.originalWidth / item.originalHeight;
        const printRatio = printableW / printableH;

        let renderW = printableW;
        let renderH = printableH;
        let posX = margin;
        let posY = margin;

        if (imgRatio > printRatio) {
          renderH = printableW / imgRatio;
          posY = margin + (printableH - renderH) / 2;
        } else {
          renderW = printableH * imgRatio;
          posX = margin + (printableW - renderW) / 2;
        }

        pdf.addImage(item.processedDataUrl, 'PNG', posX, posY, renderW, renderH, undefined, 'FAST');

        // Optional page number footer
        if (config.addPageNumbers && itemsToExport.length > 1) {
          pdf.setFontSize(9);
          pdf.setTextColor(150, 150, 150);
          pdf.text(
            `${i + 1} / ${itemsToExport.length}`,
            pageW / 2,
            pageH - 4,
            { align: 'center' }
          );
        }
      }

      if (pdf) {
        const filename = exportScope === 'all'
          ? `PrintSaver_Batch_${itemsToExport.length}Pages_${config.format}.pdf`
          : `PrintSaver_${currentItem.name.replace(/\.[^/.]+$/, '')}_${config.format}.pdf`;
        pdf.save(filename);
        setExportSuccess(isFa ? 'سند PDF استاندارد ذخیره شد' : 'PDF document saved');
        setTimeout(() => setExportSuccess(null), 3000);
      }
    } catch (err) {
      console.error('PDF generation error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  // ZIP Archive Export
  const handleExportZIP = async () => {
    setIsExporting(true);
    try {
      const zip = new JSZip();
      const folder = zip.folder('PrintSaver_Clean_Documents');

      items.forEach((item, index) => {
        if (!item.processedDataUrl) return;
        const base64Data = item.processedDataUrl.replace(/^data:image\/(png|jpeg);base64,/, '');
        const filename = `${String(index + 1).padStart(2, '0')}_${item.name.replace(/\.[^/.]+$/, '')}_clean.png`;
        folder?.file(filename, base64Data, { base64: true });
      });

      const content = await zip.generateAsync({ type: 'blob' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(content);
      a.download = `PrintSaver_Clean_Pages_${items.length}_Files.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      setExportSuccess(isFa ? 'بسته فشرده ZIP آماده و دانلود شد' : 'ZIP archive created and downloaded');
      setTimeout(() => setExportSuccess(null), 3000);
    } catch (err) {
      console.error('ZIP generation error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
              <FileDown className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-neutral-900 dark:text-white">
                {isFa ? 'دانلود و چاپ سند بهینه‌شده' : 'Download & Print Clean Document'}
              </h2>
              <p className="text-xs text-neutral-500">
                {isFa ? 'خروجی سازگار با استانداردهای پرینترهای خانگی و اداری' : 'Optimized outputs for laser & inkjet printers'}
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

        {/* Body */}
        <div className="p-6 space-y-6">
          {exportSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-medium flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>{exportSuccess}</span>
            </div>
          )}

          {/* Scope Selector if multiple items */}
          {items.length > 1 && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                {isFa ? 'دامنه خروجی:' : 'Export Scope:'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setExportScope('current')}
                  className={`py-2 px-3 text-xs font-medium rounded-xl border text-center transition-all ${
                    exportScope === 'current'
                      ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
                      : 'border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  {isFa ? `فقط همین صفحه (${currentItem?.name.slice(0, 15)}...)` : 'Current Page Only'}
                </button>
                <button
                  onClick={() => setExportScope('all')}
                  className={`py-2 px-3 text-xs font-medium rounded-xl border text-center transition-all ${
                    exportScope === 'all'
                      ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
                      : 'border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  {isFa ? `کل صفحات دسته (${items.length} صفحه)` : `All Batch Pages (${items.length})`}
                </button>
              </div>
            </div>
          )}

          {/* Standard Paper Settings */}
          <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-850 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-700 dark:text-neutral-300">
              <Settings2 className="w-3.5 h-3.5" />
              <span>{isFa ? 'تنظیمات اندازه کاغذ چاپ' : 'Print Paper Standards'}</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(['A4', 'Letter', 'FitOriginal'] as PaperFormat[]).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setConfig({ ...config, format: fmt })}
                  className={`py-1.5 px-2 text-xs rounded-lg border font-mono transition-all ${
                    config.format === fmt
                      ? 'border-neutral-900 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs font-semibold'
                      : 'border-neutral-200 dark:border-neutral-800 text-neutral-500'
                  }`}
                >
                  {fmt === 'FitOriginal' ? (isFa ? 'سایز اصلی' : 'Original') : fmt}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400 pt-1">
              <span>{isFa ? 'حاشیه امن فیزیکی پرینتر:' : 'Printable Safety Margin:'}</span>
              <div className="flex items-center gap-1">
                {[0, 5, 10, 15].map((m) => (
                  <button
                    key={m}
                    onClick={() => setConfig({ ...config, marginMm: m })}
                    className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                      config.marginMm === m 
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-bold' 
                        : 'text-neutral-500 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                    }`}
                  >
                    {m}mm
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Action 1: Standard PDF */}
            <button
              onClick={handleExportPDF}
              disabled={isExporting}
              className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-900 dark:hover:border-white bg-white dark:bg-neutral-900 hover:shadow-md transition-all text-right flex items-start gap-3 group"
            >
              <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-xs text-neutral-900 dark:text-white block mb-0.5">
                  {isFa ? 'دانلود PDF استاندارد چاپ' : 'Standard Print PDF'}
                </span>
                <span className="text-[11px] text-neutral-500 block leading-tight">
                  {isFa ? 'ابعاد استاندارد A4 / Letter، بدون کادر سیاه' : 'A4/Letter aligned with clean safety margins'}
                </span>
              </div>
            </button>

            {/* Action 2: Direct Print */}
            <button
              onClick={handleDirectPrint}
              disabled={isExporting}
              className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-900 dark:hover:border-white bg-white dark:bg-neutral-900 hover:shadow-md transition-all text-right flex items-start gap-3 group"
            >
              <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Printer className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-xs text-neutral-900 dark:text-white block mb-0.5">
                  {isFa ? 'چاپ مستقیم با پرینتر' : 'Direct Browser Print'}
                </span>
                <span className="text-[11px] text-neutral-500 block leading-tight">
                  {isFa ? 'ارسال سریع به پرینتر متصل بدون ذخیره فایل' : 'Sends clean page directly to hardware printer'}
                </span>
              </div>
            </button>

            {/* Action 3: Lossless PNG */}
            <button
              onClick={handleDownloadPNG}
              disabled={isExporting}
              className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-900 dark:hover:border-white bg-white dark:bg-neutral-900 hover:shadow-md transition-all text-right flex items-start gap-3 group"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-xs text-neutral-900 dark:text-white block mb-0.5">
                  {isFa ? 'تصویر باکیفیت PNG (سفید خالص)' : 'High-Res PNG (Pure White)'}
                </span>
                <span className="text-[11px] text-neutral-500 block leading-tight">
                  {isFa ? 'بدون فشرده‌سازی، شفاف و تیز' : 'Lossless pixels, perfect edge contrast'}
                </span>
              </div>
            </button>

            {/* Action 4: ZIP Batch */}
            {items.length > 1 && (
              <button
                onClick={handleExportZIP}
                disabled={isExporting}
                className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-900 dark:hover:border-white bg-white dark:bg-neutral-900 hover:shadow-md transition-all text-right flex items-start gap-3 group"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Archive className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-xs text-neutral-900 dark:text-white block mb-0.5">
                    {isFa ? 'بسته فشرده ZIP همه صفحات' : 'Download All as ZIP Archive'}
                  </span>
                  <span className="text-[11px] text-neutral-500 block leading-tight">
                    {isFa ? `${items.length} فایل پاکسازی شده در یک فایل زیپ` : `All ${items.length} cleaned images combined`}
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white rounded-lg transition-colors"
          >
            {isFa ? 'بستن' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
