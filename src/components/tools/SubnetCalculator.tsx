'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Network } from 'lucide-react';

export function SubnetCalculator() {
  const [ip, setIp] = useState('192.168.1.100');
  const [cidr, setCidr] = useState(24);

  const subnetData = React.useMemo(() => {
    const parts = ip.trim().split('.').map(Number);
    if (parts.length !== 4 || parts.some((p) => isNaN(p) || p < 0 || p > 255)) {
      return null;
    }

    const ipInt = (parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3];
    const maskInt = cidr === 0 ? 0 : -1 << (32 - cidr);

    const intToIp = (num: number) => {
      return [
        (num >>> 24) & 255,
        (num >>> 16) & 255,
        (num >>> 8) & 255,
        num & 255,
      ].join('.');
    };

    const netInt = ipInt & maskInt;
    const bcastInt = netInt | ~maskInt;

    const totalHosts = Math.pow(2, 32 - cidr);
    const usableHosts = cidr >= 31 ? 0 : totalHosts - 2;

    const firstHost = cidr >= 31 ? '-' : intToIp(netInt + 1);
    const lastHost = cidr >= 31 ? '-' : intToIp(bcastInt - 1);

    return {
      netmask: intToIp(maskInt),
      network: intToIp(netInt),
      broadcast: intToIp(bcastInt),
      firstHost,
      lastHost,
      totalHosts,
      usableHosts,
    };
  }, [ip, cidr]);

  return (
    <div className="space-y-6">
      {/* Input Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            IP Address (IPv4)
          </label>
          <input
            type="text"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            placeholder="192.168.1.1"
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm font-bold"
          />
        </div>

        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            CIDR Prefix (Subnet Mask)
          </label>
          <select
            value={cidr}
            onChange={(e) => setCidr(Number(e.target.value))}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm font-bold"
          >
            {Array.from({ length: 33 }, (_, i) => (
              <option key={i} value={i}>
                /{i}
              </option>
            ))}
          </select>
        </div>
      </div>

      {subnetData && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Subnet Mask</span>
            <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">
              {subnetData.netmask}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs">
            <span className="text-[11px] font-bold text-orange-500 uppercase">Network IP</span>
            <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">
              {subnetData.network}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs">
            <span className="text-[11px] font-bold text-rose-500 uppercase">Broadcast IP</span>
            <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">
              {subnetData.broadcast}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs sm:col-span-2">
            <span className="text-[11px] font-bold text-orange-500 uppercase">Usable Host IP Range</span>
            <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">
              {subnetData.firstHost} — {subnetData.lastHost}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Usable Hosts</span>
            <div className="font-mono text-sm font-bold text-orange-600 dark:text-orange-400 mt-1">
              {subnetData.usableHosts.toLocaleString()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

