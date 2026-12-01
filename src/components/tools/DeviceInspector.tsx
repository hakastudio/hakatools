'use client';

import React, { useState, useEffect } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Monitor, Smartphone, Globe, Cpu } from 'lucide-react';

export function DeviceInspector() {
  const [info, setInfo] = useState<Record<string, string>>({});

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const data: Record<string, string> = {
      'User Agent': navigator.userAgent,
      'Operating System / Platform': navigator.platform || 'Unknown',
      'Browser Language': navigator.language || 'en-US',
      'Full Screen Resolution': `${window.screen.width} x ${window.screen.height} px`,
      'Browser Window (Viewport)': `${window.innerWidth} x ${window.innerHeight} px`,
      'Color Depth': `${window.screen.colorDepth}-bit`,
      'Device Pixel Ratio (DPR)': `${window.devicePixelRatio}x`,
      'Online Status': navigator.onLine ? 'Connected (Online)' : 'Disconnected (Offline)',
      'Cookies Enabled': navigator.cookieEnabled ? 'Yes' : 'No',
      'CPU Cores (Hardware Concurrency)': navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} Cores` : 'Unknown',
    };

    setInfo(data);
  }, []);

  const infoString = Object.entries(info)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-600 text-white flex items-center justify-center">
            <Monitor className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Client Environment Specifications
            </h4>
            <p className="text-xs text-slate-500">
              Data read directly from your local browser navigator object
            </p>
          </div>
        </div>
        <CopyButton textToCopy={infoString} label="Copy All Info" />
      </div>

      {/* Grid of specs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {Object.entries(info).map(([key, val]) => (
          <div
            key={key}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-1"
          >
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {key}
            </div>
            <div className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-100 font-semibold break-all">
              {val}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

