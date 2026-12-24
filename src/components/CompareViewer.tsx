/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Split, 
  Columns, 
  Eye, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Sparkles,
  Eraser,
  PenTool,
  RotateCcw
} from 'lucide-react';

interface CompareViewerProps {
  originalUrl: string;
  processedUrl: string | null;
  lang: 'fa' | 'en';
  onManualEditComplete?: (newProcessedDataUrl: string) => void;
}

export const CompareViewer: React.FC<CompareViewerProps> = ({
  originalUrl,
  processedUrl,
  lang,
  onManualEditComplete,
}) => {
  const isFa = lang === 'fa';
  const containerRef = useRef<HTMLDivElement>(null);

  // View modes
  const [viewMode, setViewMode] = useState<'slider' | 'sideBySide' | 'processedOnly' | 'originalOnly'>('slider');
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100%
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);
  const [zoom, setZoom] = useState(1); // 1 = fit
  const [highlightNonWhite, setHighlightNonWhite] = useState(false);

  // Manual touch-up mode
  const [touchupTool, setTouchupTool] = useState<'none' | 'eraser' | 'pen'>('none');
  const [brushSize, setBrushSize] = useState(24);
  const touchupCanvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const historyRef = useRef<ImageData[]>([]);

  // Update slider position on mouse/touch drag
  const handleSliderMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDraggingSlider) {
        handleSliderMove(e.clientX);
      }
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (isDraggingSlider && e.touches[0]) {
        handleSliderMove(e.touches[0].clientX);
      }
    };
    const handleMouseUp = () => setIsDraggingSlider(false);

    if (isDraggingSlider) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDraggingSlider, handleSliderMove]);

  // Synchronize touchup canvas when processed image updates
  useEffect(() => {
    if (!processedUrl || !touchupCanvasRef.current) return;
    const canvas = touchupCanvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      ctx.drawImage(img, 0, 0);
      historyRef.current = [ctx.getImageData(0, 0, canvas.width, canvas.height)];
    };
    img.src = processedUrl;
  }, [processedUrl]);

  // Handle Touchup Drawing
  const handleTouchupPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (touchupTool === 'none' || !touchupCanvasRef.current) return;
    const canvas = touchupCanvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    ctx.beginPath();
    ctx.arc(x, y, brushSize * (scaleX / zoom) / 2, 0, Math.PI * 2);
    ctx.fillStyle = touchupTool === 'eraser' ? '#ffffff' : '#000000';
    ctx.fill();
  };

  const handleTouchupPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || touchupTool === 'none' || !touchupCanvasRef.current) return;
    const canvas = touchupCanvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    ctx.beginPath();
    ctx.arc(x, y, brushSize * (scaleX / zoom) / 2, 0, Math.PI * 2);
    ctx.fillStyle = touchupTool === 'eraser' ? '#ffffff' : '#000000';
    ctx.fill();
  };

  const handleTouchupPointerUp = () => {
    if (!isDrawing || !touchupCanvasRef.current) return;
    setIsDrawing(false);
    const canvas = touchupCanvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (ctx) {
      historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      if (historyRef.current.length > 10) historyRef.current.shift();
    }
    if (onManualEditComplete) {
      onManualEditComplete(canvas.toDataURL('image/png'));
    }
  };

  const handleUndoTouchup = () => {
    if (historyRef.current.length <= 1 || !touchupCanvasRef.current) return;
    historyRef.current.pop(); // remove current
    const previous = historyRef.current[historyRef.current.length - 1];
    const canvas = touchupCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (ctx && previous) {
      ctx.putImageData(previous, 0, 0);
      if (onManualEditComplete) {
        onManualEditComplete(canvas.toDataURL('image/png'));
      }
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-xs">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/60 text-xs">
        {/* Mode Selector */}
        <div className="flex items-center gap-1 p-1 bg-neutral-200/60 dark:bg-neutral-800 rounded-lg">
          <button
            onClick={() => setViewMode('slider')}
            className={`px-2.5 py-1 font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              viewMode === 'slider' 
                ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs' 
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
            }`}
            title={isFa ? 'مقایسه کشویی قبل و بعد' : 'Split Slider'}
          >
            <Split className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isFa ? 'کشویی' : 'Slider'}</span>
          </button>

          <button
            onClick={() => setViewMode('sideBySide')}
            className={`px-2.5 py-1 font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              viewMode === 'sideBySide' 
                ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs' 
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
            }`}
            title={isFa ? 'کنار هم' : 'Side by Side'}
          >
            <Columns className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isFa ? 'کنار هم' : 'Side-by-Side'}</span>
          </button>

          <button
            onClick={() => setViewMode('processedOnly')}
            className={`px-2.5 py-1 font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              viewMode === 'processedOnly' 
                ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs' 
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
            }`}
            title={isFa ? 'فقط خروجی چاپ' : 'Processed Print View'}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{isFa ? 'خروجی تمیز' : 'Clean'}</span>
          </button>

          <button
            onClick={() => setViewMode('originalOnly')}
            className={`px-2.5 py-1 font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              viewMode === 'originalOnly' 
                ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs' 
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
            }`}
            title={isFa ? 'فقط تصویر اصلی' : 'Original Raw View'}
          >
            <span>{isFa ? 'اصلی خام' : 'Raw'}</span>
          </button>
        </div>

        {/* Touch-up Tools */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              setTouchupTool(touchupTool === 'eraser' ? 'none' : 'eraser');
              setViewMode('processedOnly');
            }}
            className={`px-2.5 py-1 rounded-md font-medium flex items-center gap-1 transition-colors ${
              touchupTool === 'eraser'
                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200 border border-rose-300 dark:border-rose-800'
                : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
            title={isFa ? 'پاک‌کن سفید برای حذف منگنه و پانچ' : 'Whiteout Eraser for staples/punches'}
          >
            <Eraser className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{isFa ? 'پاک‌کن لکه' : 'Eraser'}</span>
          </button>

          <button
            onClick={() => {
              setTouchupTool(touchupTool === 'pen' ? 'none' : 'pen');
              setViewMode('processedOnly');
            }}
            className={`px-2.5 py-1 rounded-md font-medium flex items-center gap-1 transition-colors ${
              touchupTool === 'pen'
                ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200 border border-sky-300 dark:border-sky-800'
                : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
            title={isFa ? 'قلم تقویت جوهر مشکی' : 'Dark Ink Pen'}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{isFa ? 'قلم مشکی' : 'Ink Pen'}</span>
          </button>

          {touchupTool !== 'none' && (
            <>
              <div className="flex items-center gap-1 text-[11px] text-neutral-500">
                <span className="font-mono">{brushSize}px</span>
                <input
                  type="range"
                  min="8"
                  max="64"
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="w-16 accent-neutral-900 dark:accent-white"
                />
              </div>
              <button
                onClick={handleUndoTouchup}
                className="p-1 text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                title={isFa ? 'بازگشت یک مرحله' : 'Undo'}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {/* Pure White Inspector */}
          <button
            onClick={() => setHighlightNonWhite(!highlightNonWhite)}
            className={`px-2.5 py-1 rounded-md font-medium flex items-center gap-1 transition-colors ${
              highlightNonWhite
                ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-800'
                : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
            title={isFa ? 'آشکارسازی نقاطی که هنوز سفید ۱۰۰٪ نشده‌اند' : 'Inspect Pure White Background'}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isFa ? 'تست سفیدی' : 'White Check'}</span>
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
            className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-md"
            title={isFa ? 'کوچک‌نمایی' : 'Zoom Out'}
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono text-neutral-500 min-w-[3rem] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
            className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-md"
            title={isFa ? 'بزرگ‌نمایی' : 'Zoom In'}
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoom(1)}
            className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-md"
            title={isFa ? 'اندازه متناسب' : 'Fit to View'}
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div 
        ref={containerRef}
        className="relative flex-1 overflow-auto bg-neutral-100 dark:bg-neutral-950 p-4 flex items-center justify-center select-none"
      >
        <div 
          className="relative transition-transform duration-100 ease-out flex items-center justify-center"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
        >
          {/* SLIDER VIEW MODE */}
          {viewMode === 'slider' && (
            <div className="relative max-w-full max-h-[72vh] shadow-xl rounded-lg overflow-hidden bg-white">
              {/* Processed (underneath or right) */}
              <img
                src={processedUrl || originalUrl}
                alt="Processed document"
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[72vh] object-contain block pointer-events-none"
              />

              {/* Original (clipped on the left or based on slider) */}
              <div 
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={originalUrl}
                  alt="Original raw"
                  referrerPolicy="no-referrer"
                  className="max-w-none h-full object-contain block"
                  style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : 'auto' }}
                />
              </div>

              {/* Split Bar handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)] cursor-ew-resize flex items-center justify-center"
                style={{ left: `${sliderPosition}%` }}
                onMouseDown={() => setIsDraggingSlider(true)}
                onTouchStart={() => setIsDraggingSlider(true)}
              >
                <div className="w-8 h-8 rounded-full bg-white text-neutral-900 border border-neutral-300 shadow-lg flex items-center justify-center text-[10px] font-bold font-mono">
                  ↔
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-3 left-3 px-2 py-1 bg-black/70 text-white text-[11px] font-medium rounded-md pointer-events-none backdrop-blur-xs">
                {isFa ? 'تصویر خام (پر از سایه)' : 'Original Raw'}
              </div>
              <div className="absolute top-3 right-3 px-2 py-1 bg-emerald-700/80 text-white text-[11px] font-medium rounded-md pointer-events-none backdrop-blur-xs">
                {isFa ? 'آماده چاپ (سفید خالص)' : 'Clean Print Ready'}
              </div>
            </div>
          )}

          {/* SIDE BY SIDE MODE */}
          {viewMode === 'sideBySide' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl">
              <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-neutral-500 mb-2">
                  {isFa ? 'تصویر اولیه (سایه و پس‌زمینه کدر)' : 'Original Raw'}
                </span>
                <div className="rounded-lg overflow-hidden border border-neutral-300 dark:border-neutral-700 bg-white shadow-md">
                  <img
                    src={originalUrl}
                    alt="Original raw"
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[65vh] object-contain block"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                  {isFa ? 'نسخه نهایی بهینه‌شده (سفید خالص و بی‌سایه)' : 'Optimized Clean Print'}
                </span>
                <div className="rounded-lg overflow-hidden border border-neutral-300 dark:border-neutral-700 bg-white shadow-md">
                  <img
                    src={processedUrl || originalUrl}
                    alt="Processed document"
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[65vh] object-contain block"
                  />
                </div>
              </div>
            </div>
          )}

          {/* PROCESSED ONLY / TOUCH-UP MODE */}
          {viewMode === 'processedOnly' && (
            <div className="relative shadow-xl rounded-lg overflow-hidden bg-white max-w-full max-h-[72vh]">
              {touchupTool !== 'none' ? (
                <canvas
                  ref={touchupCanvasRef}
                  onPointerDown={handleTouchupPointerDown}
                  onPointerMove={handleTouchupPointerMove}
                  onPointerUp={handleTouchupPointerUp}
                  className={`max-w-full max-h-[72vh] object-contain block ${
                    touchupTool === 'eraser' ? 'cursor-cell' : 'cursor-crosshair'
                  }`}
                />
              ) : (
                <img
                  src={processedUrl || originalUrl}
                  alt="Processed clean"
                  referrerPolicy="no-referrer"
                  className={`max-w-full max-h-[72vh] object-contain block ${
                    highlightNonWhite ? 'filter-none contrast-125' : ''
                  }`}
                />
              )}

              {touchupTool !== 'none' && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-neutral-900/90 text-white text-xs rounded-full shadow-lg backdrop-blur-xs flex items-center gap-2">
                  <span>
                    {touchupTool === 'eraser' 
                      ? (isFa ? 'برای سفید کردن لکه یا منگنه روی تصویر بکشید' : 'Draw to erase stains or staples')
                      : (isFa ? 'برای پررنگ کردن حروف کم‌رنگ بکشید' : 'Draw to boost dark strokes')}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* ORIGINAL ONLY */}
          {viewMode === 'originalOnly' && (
            <div className="relative shadow-xl rounded-lg overflow-hidden bg-white max-w-full max-h-[72vh]">
              <img
                src={originalUrl}
                alt="Original raw"
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[72vh] object-contain block"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
