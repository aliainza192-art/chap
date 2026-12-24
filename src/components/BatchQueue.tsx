/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { BatchItem } from '../types';
import { SAMPLE_IMAGES } from '../utils/sampleImages';
import { 
  Plus, 
  Trash2, 
  Sparkles, 
  CopyCheck, 
  Layers
} from 'lucide-react';

interface BatchQueueProps {
  items: BatchItem[];
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onRemoveItem: (id: string) => void;
  onAddFiles: (files: FileList | File[]) => void;
  onLoadSample: (sampleId: string) => void;
  onApplySettingsToAll: () => void;
  lang: 'fa' | 'en';
}

export const BatchQueue: React.FC<BatchQueueProps> = ({
  items,
  selectedIndex,
  onSelectIndex,
  onRemoveItem,
  onAddFiles,
  onLoadSample,
  onApplySettingsToAll,
  lang,
}) => {
  const isFa = lang === 'fa';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onAddFiles(e.target.files);
      e.target.value = '';
    }
  };

  return (
    <div className="flex flex-col bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-4 space-y-3">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />
          <h3 className="text-xs font-bold text-neutral-900 dark:text-white uppercase tracking-wider">
            {isFa ? 'صف صفحات و اسناد چاپی' : 'Batch Print Queue'}
          </h3>
          <span className="text-[11px] font-mono text-neutral-400">
            ({items.length} {isFa ? 'سند' : 'pages'})
          </span>
        </div>

        <div className="flex items-center gap-2">
          {items.length > 1 && (
            <button
              onClick={onApplySettingsToAll}
              className="text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white flex items-center gap-1 transition-colors"
              title={isFa ? 'اعمال تنظیمات این صفحه به تمام صفحات' : 'Apply current settings to all pages'}
            >
              <CopyCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isFa ? 'اعمال به همه' : 'Apply to all'}</span>
            </button>
          )}

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-2.5 py-1 text-xs font-medium bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg hover:bg-neutral-800 dark:hover:bg-neutral-100 flex items-center gap-1 transition-colors shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isFa ? 'افزودن عکس' : 'Add Image'}</span>
          </button>
        </div>
      </div>

      {/* Thumbnails Strip */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-1 pt-0.5">
        {items.map((item, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <div
              key={item.id}
              onClick={() => onSelectIndex(idx)}
              className={`relative group shrink-0 w-24 h-24 rounded-xl border-2 overflow-hidden cursor-pointer transition-all ${
                isSelected
                  ? 'border-neutral-900 dark:border-white shadow-md scale-[1.02]'
                  : 'border-neutral-200 dark:border-neutral-800 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={item.processedDataUrl || item.originalDataUrl}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover bg-white"
              />

              {/* Page Number Badge */}
              <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-black/70 text-white text-[10px] font-mono rounded font-medium">
                {idx + 1}
              </div>

              {/* Toner Saved Badge */}
              {item.stats && (
                <div className="absolute bottom-1 right-1 px-1 py-0.5 bg-emerald-600/90 text-white text-[9px] font-mono rounded font-semibold">
                  -{item.stats.tonerSavedPercentage}%
                </div>
              )}

              {/* Delete Button */}
              {items.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveItem(item.id);
                  }}
                  className="absolute top-1 right-1 p-1 bg-neutral-900/80 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-600"
                  title={isFa ? 'حذف این سند' : 'Remove document'}
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Built-in Realistic Test Samples Bar */}
      <div className="pt-2 border-t border-neutral-200/80 dark:border-neutral-800 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-medium text-neutral-500 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-500" />
          {isFa ? 'نمونه‌های آماده تست استهلاک پرینتر:' : 'Instant Hardware Test Samples:'}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {SAMPLE_IMAGES.map((sample) => (
            <button
              key={sample.id}
              onClick={() => onLoadSample(sample.id)}
              className="px-2.5 py-1 text-[11px] rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 bg-neutral-50 dark:bg-neutral-800/50 hover:bg-white dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors"
              title={isFa ? sample.descriptionFa : sample.descriptionEn}
            >
              {isFa ? sample.titleFa : sample.titleEn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
