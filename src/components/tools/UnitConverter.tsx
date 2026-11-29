'use client';

import React, { useState } from 'react';

export function UnitConverter() {
  const [category, setCategory] = useState<'length' | 'weight' | 'data' | 'temp'>('length');
  const [val, setVal] = useState<number>(1);
  const [fromUnit, setFromUnit] = useState<string>('m');

  // Length definitions in meters
  const lengthUnits: Record<string, number> = {
    km: 1000,
    m: 1,
    cm: 0.01,
    mm: 0.001,
    mil: 1609.344,
    yard: 0.9144,
    feet: 0.3048,
    inch: 0.0254,
  };

  // Weight definitions in kg
  const weightUnits: Record<string, number> = {
    ton: 1000,
    kg: 1,
    g: 0.001,
    mg: 0.000001,
    lb: 0.453592,
    oz: 0.0283495,
  };

  // Data definitions in Bytes
  const dataUnits: Record<string, number> = {
    TB: 1024 * 1024 * 1024 * 1024,
    GB: 1024 * 1024 * 1024,
    MB: 1024 * 1024,
    KB: 1024,
    Byte: 1,
  };

  const calculateConversions = () => {
    if (category === 'temp') {
      let celsius = val;
      if (fromUnit === 'F') celsius = ((val - 32) * 5) / 9;
      if (fromUnit === 'K') celsius = val - 273.15;

      return {
        Celsius: celsius.toFixed(2) + ' °C',
        Fahrenheit: ((celsius * 9) / 5 + 32).toFixed(2) + ' °F',
        Kelvin: (celsius + 273.15).toFixed(2) + ' K',
      };
    }

    let base = 0;
    let units: Record<string, number> = {};

    if (category === 'length') {
      units = lengthUnits;
      base = val * (units[fromUnit] || 1);
    } else if (category === 'weight') {
      units = weightUnits;
      base = val * (units[fromUnit] || 1);
    } else {
      units = dataUnits;
      base = val * (units[fromUnit] || 1);
    }

    const res: Record<string, string> = {};
    Object.keys(units).forEach((u) => {
      res[u] = (base / units[u]).toLocaleString('id-ID', { maximumFractionDigits: 6 });
    });
    return res;
  };

  const results = calculateConversions();

  return (
    <div className="space-y-6">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
        <button
          onClick={() => { setCategory('length'); setFromUnit('m'); }}
          className={`px-4 py-2 rounded-xl transition-all ${category === 'length' ? 'bg-white dark:bg-slate-900 text-orange-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
        >
          Panjang / Jarak
        </button>
        <button
          onClick={() => { setCategory('weight'); setFromUnit('kg'); }}
          className={`px-4 py-2 rounded-xl transition-all ${category === 'weight' ? 'bg-white dark:bg-slate-900 text-orange-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
        >
          Berat / Massa
        </button>
        <button
          onClick={() => { setCategory('data'); setFromUnit('MB'); }}
          className={`px-4 py-2 rounded-xl transition-all ${category === 'data' ? 'bg-white dark:bg-slate-900 text-orange-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
        >
          Kapasitas Data (Bytes)
        </button>
        <button
          onClick={() => { setCategory('temp'); setFromUnit('C'); }}
          className={`px-4 py-2 rounded-xl transition-all ${category === 'temp' ? 'bg-white dark:bg-slate-900 text-orange-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
        >
          Suhu / Temperatur
        </button>
      </div>

      {/* Input */}
      <div className="flex flex-wrap items-center gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
        <div className="flex-1 min-w-[140px]">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Nilai
          </label>
          <input
            type="number"
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm"
          />
        </div>

        <div className="w-48">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Dari Satuan
          </label>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-sm"
          >
            {category === 'length' && Object.keys(lengthUnits).map((u) => <option key={u} value={u}>{u}</option>)}
            {category === 'weight' && Object.keys(weightUnits).map((u) => <option key={u} value={u}>{u}</option>)}
            {category === 'data' && Object.keys(dataUnits).map((u) => <option key={u} value={u}>{u}</option>)}
            {category === 'temp' && (
              <>
                <option value="C">Celsius (°C)</option>
                <option value="F">Fahrenheit (°F)</option>
                <option value="K">Kelvin (K)</option>
              </>
            )}
          </select>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {Object.entries(results).map(([unit, value]) => (
          <div
            key={unit}
            className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs"
          >
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
              {unit}
            </div>
            <div className="font-mono font-semibold text-sm text-slate-800 dark:text-slate-100 truncate">
              {value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

