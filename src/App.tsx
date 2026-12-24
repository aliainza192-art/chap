/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { CompareViewer } from './components/CompareViewer';
import { ControlPanel } from './components/ControlPanel';
import { TonerMetrics } from './components/TonerMetrics';
import { BatchQueue } from './components/BatchQueue';
import { CritiqueModal } from './components/CritiqueModal';
import { ExportModal } from './components/ExportModal';
import { GuidelinesModal } from './components/GuidelinesModal';
import { BatchItem, ProcessSettings } from './types';
import { 
  getDefaultSettings, 
  processImageCanvas, 
  loadImage, 
  imageToCanvas 
} from './utils/imageProcessor';
import { SAMPLE_IMAGES } from './utils/sampleImages';
import { UploadCloud, Loader2 } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'fa' | 'en'>('fa');
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Modals
  const [isCritiqueOpen, setIsCritiqueOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isGuidelinesOpen, setIsGuidelinesOpen] = useState(false);

  // Batch queue state
  const [items, setItems] = useState<BatchItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [isProcessingCurrent, setIsProcessingCurrent] = useState(false);

  // Sync document language, direction, and dark mode
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Load initial sample on startup
  useEffect(() => {
    const firstSample = SAMPLE_IMAGES[0];
    const dataUrl = firstSample.generator();
    const defaultSettings = getDefaultSettings(firstSample.recommendedPreset);

    const initialItem: BatchItem = {
      id: 'initial-sample',
      name: lang === 'fa' ? firstSample.titleFa : firstSample.titleEn,
      originalDataUrl: dataUrl,
      originalWidth: 1200,
      originalHeight: 1600,
      processedDataUrl: null,
      settings: defaultSettings,
      stats: null,
      isProcessing: false,
    };

    setItems([initialItem]);
    setSelectedIndex(0);
  }, []);

  const currentItem = items[selectedIndex] || items[0];

  // Processing function
  const processItem = useCallback(async (item: BatchItem, settingsOverride?: ProcessSettings): Promise<BatchItem> => {
    const activeSettings = settingsOverride || item.settings;
    try {
      const img = await loadImage(item.originalDataUrl);
      const canvas = imageToCanvas(img);
      const { processedCanvas, stats } = await processImageCanvas(canvas, activeSettings);
      const processedDataUrl = processedCanvas.toDataURL('image/png');

      return {
        ...item,
        originalWidth: img.naturalWidth || img.width,
        originalHeight: img.naturalHeight || img.height,
        processedDataUrl,
        settings: activeSettings,
        stats,
        isProcessing: false,
      };
    } catch (err) {
      console.error('Error processing item:', err);
      return {
        ...item,
        isProcessing: false,
      };
    }
  }, []);

  // Process current item when settings change (debounced)
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const triggerProcessCurrent = useCallback((newSettings: ProcessSettings) => {
    if (!currentItem) return;

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    setIsProcessingCurrent(true);

    debounceTimerRef.current = setTimeout(async () => {
      const updated = await processItem(currentItem, newSettings);
      setItems((prev) => prev.map((item, idx) => (idx === selectedIndex ? updated : item)));
      setIsProcessingCurrent(false);
    }, 120);
  }, [currentItem, processItem, selectedIndex]);

  // Handle first processing if processedDataUrl is empty
  useEffect(() => {
    if (currentItem && !currentItem.processedDataUrl && !currentItem.isProcessing) {
      processItem(currentItem).then((updated) => {
        setItems((prev) => prev.map((item, idx) => (idx === selectedIndex ? updated : item)));
      });
    }
  }, [currentItem, processItem, selectedIndex]);

  // Handle file additions
  const handleAddFiles = async (files: FileList | File[]) => {
    const newItems: BatchItem[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) continue;

      const dataUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });

      const tempImg = await loadImage(dataUrl);

      const newItem: BatchItem = {
        id: `batch-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        name: file.name,
        originalDataUrl: dataUrl,
        originalWidth: tempImg.naturalWidth || tempImg.width,
        originalHeight: tempImg.naturalHeight || tempImg.height,
        processedDataUrl: null,
        settings: getDefaultSettings('document'),
        stats: null,
        isProcessing: true,
      };

      const processed = await processItem(newItem);
      newItems.push(processed);
    }

    if (newItems.length > 0) {
      setItems((prev) => [...prev, ...newItems]);
      setSelectedIndex(items.length); // switch to the first newly added image
    }
  };

  // Load a built-in test sample
  const handleLoadSample = async (sampleId: string) => {
    const sample = SAMPLE_IMAGES.find((s) => s.id === sampleId);
    if (!sample) return;

    const dataUrl = sample.generator();
    const tempImg = await loadImage(dataUrl);
    const settings = getDefaultSettings(sample.recommendedPreset);

    const newItem: BatchItem = {
      id: `sample-${sampleId}-${Date.now()}`,
      name: lang === 'fa' ? sample.titleFa : sample.titleEn,
      originalDataUrl: dataUrl,
      originalWidth: tempImg.naturalWidth,
      originalHeight: tempImg.naturalHeight,
      processedDataUrl: null,
      settings,
      stats: null,
      isProcessing: true,
    };

    const processed = await processItem(newItem);
    setItems((prev) => [...prev, processed]);
    setSelectedIndex(items.length);
  };

  // Apply current settings to all items in batch
  const handleApplySettingsToAll = async () => {
    if (!currentItem) return;
    const targetSettings = currentItem.settings;
    setIsProcessingCurrent(true);

    const updated = await Promise.all(
      items.map((item) => processItem(item, targetSettings))
    );
    setItems(updated);
    setIsProcessingCurrent(false);
  };

  // Remove item
  const handleRemoveItem = (id: string) => {
    if (items.length <= 1) return;
    const newItems = items.filter((i) => i.id !== id);
    setItems(newItems);
    setSelectedIndex((prev) => Math.min(prev, newItems.length - 1));
  };

  // Manual touch-up update
  const handleManualEditComplete = (newProcessedDataUrl: string) => {
    setItems((prev) =>
      prev.map((item, idx) =>
        idx === selectedIndex
          ? {
              ...item,
              processedDataUrl: newProcessedDataUrl,
            }
          : item
      )
    );
  };

  const isFa = lang === 'fa';

  return (
    <div 
      className="min-h-screen flex flex-col bg-neutral-100/60 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDraggingOver(true);
      }}
      onDragLeave={() => setIsDraggingOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDraggingOver(false);
        if (e.dataTransfer.files) {
          handleAddFiles(e.dataTransfer.files);
        }
      }}
    >
      {/* Top Header */}
      <Header
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'fa' ? 'en' : 'fa'))}
        isDark={isDark}
        onToggleDark={() => setIsDark((d) => !d)}
        onOpenCritique={() => setIsCritiqueOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
        onOpenGuidelines={() => setIsGuidelinesOpen(true)}
      />

      {/* Drag & Drop Overlay */}
      {isDraggingOver && (
        <div className="fixed inset-0 z-50 bg-neutral-900/70 backdrop-blur-xs flex items-center justify-center pointer-events-none animate-in fade-in">
          <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border-2 border-dashed border-neutral-400 dark:border-neutral-600 text-center space-y-3 shadow-2xl">
            <UploadCloud className="w-12 h-12 mx-auto text-neutral-800 dark:text-neutral-200 animate-bounce" />
            <p className="text-base font-bold">
              {isFa ? 'عکس‌ها یا اسناد خود را رها کنید' : 'Drop your documents or photos here'}
            </p>
            <p className="text-xs text-neutral-500">
              {isFa ? 'تبدیل سریع به نسخه سفید خالص بدون افت کیفیت' : 'Instant conversion to pure white print version'}
            </p>
          </div>
        </div>
      )}

      {/* Main Workspace Layout */}
      <main className="flex-1 max-w-[1720px] w-full mx-auto p-4 md:p-6 flex flex-col gap-5 no-print">
        {/* Top Batch Queue Bar */}
        <BatchQueue
          items={items}
          selectedIndex={selectedIndex}
          onSelectIndex={setSelectedIndex}
          onRemoveItem={handleRemoveItem}
          onAddFiles={handleAddFiles}
          onLoadSample={handleLoadSample}
          onApplySettingsToAll={handleApplySettingsToAll}
          lang={lang}
        />

        {/* Central Split View: Viewer + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
          {/* Main Visual Comparison Viewer (8 cols) */}
          <div className="lg:col-span-8 flex flex-col min-h-[580px] relative">
            {isProcessingCurrent && (
              <div className="absolute top-14 right-6 z-20 px-3 py-1.5 rounded-full bg-neutral-900/80 text-white text-xs backdrop-blur-xs flex items-center gap-2 shadow-lg">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                <span>{isFa ? 'در حال بهینه‌سازی پس‌زمینه...' : 'Whitening & Optimizing...'}</span>
              </div>
            )}

            {currentItem ? (
              <CompareViewer
                originalUrl={currentItem.originalDataUrl}
                processedUrl={currentItem.processedDataUrl}
                lang={lang}
                onManualEditComplete={handleManualEditComplete}
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-8 border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-neutral-900 text-center">
                <p className="text-sm text-neutral-500">
                  {isFa ? 'هیچ عکسی بارگذاری نشده است' : 'No document loaded'}
                </p>
              </div>
            )}
          </div>

          {/* Controls & Metrics Sidebar (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {/* Real-time Hardware & Toner Wear Metrics */}
            <TonerMetrics
              stats={currentItem?.stats || null}
              lang={lang}
            />

            {/* Print Settings & Protection Controls */}
            {currentItem && (
              <div className="flex-1 min-h-[420px]">
                <ControlPanel
                  settings={currentItem.settings}
                  onChange={(newSettings) => {
                    setItems((prev) =>
                      prev.map((it, idx) =>
                        idx === selectedIndex ? { ...it, settings: newSettings } : it
                      )
                    );
                    triggerProcessCurrent(newSettings);
                  }}
                  onReset={() => {
                    const def = getDefaultSettings(currentItem.settings.preset);
                    setItems((prev) =>
                      prev.map((it, idx) =>
                        idx === selectedIndex ? { ...it, settings: def } : it
                      )
                    );
                    triggerProcessCurrent(def);
                  }}
                  lang={lang}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Hidden container specifically for native Window.print() */}
      <div className="hidden print:block print-only">
        {items.map((item, idx) => (
          item.processedDataUrl && (
            <div key={item.id} className="print-page flex items-center justify-center">
              <img
                src={item.processedDataUrl}
                alt={`Page ${idx + 1}`}
                className="max-w-full max-h-screen object-contain"
              />
            </div>
          )
        ))}
      </div>

      {/* Modals */}
      <CritiqueModal
        isOpen={isCritiqueOpen}
        onClose={() => setIsCritiqueOpen(false)}
        lang={lang}
      />

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        items={items}
        currentItemIndex={selectedIndex}
        lang={lang}
      />

      <GuidelinesModal
        isOpen={isGuidelinesOpen}
        onClose={() => setIsGuidelinesOpen(false)}
        lang={lang}
      />
    </div>
  );
}
