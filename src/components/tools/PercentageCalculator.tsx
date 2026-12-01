'use client';

import React, { useState } from 'react';
import { Percent, Tag } from 'lucide-react';

export function PercentageCalculator() {
  const [tab, setTab] = useState<'basic' | 'discount' | 'change'>('basic');

  // Basic 1: What is X% of Y?
  const [x1, setX1] = useState<number>(15);
  const [y1, setY1] = useState<number>(2000);

  // Basic 2: X is what % of Y?
  const [x2, setX2] = useState<number>(45);
  const [y2, setY2] = useState<number>(150);

  // Discount
  const [origPrice, setOrigPrice] = useState<number>(500);
  const [disc1, setDisc1] = useState<number>(20);
  const [disc2, setDisc2] = useState<number>(10);
  const [tax, setTax] = useState<number>(10);

  // Change
  const [fromVal, setFromVal] = useState<number>(100);
  const [toVal, setToVal] = useState<number>(150);

  // Calculations
  const result1 = (x1 / 100) * y1;
  const result2 = y2 !== 0 ? (x2 / y2) * 100 : 0;

  // Discount formula
  const priceAfterDisc1 = origPrice - (origPrice * disc1) / 100;
  const priceAfterDisc2 = priceAfterDisc1 - (priceAfterDisc1 * disc2) / 100;
  const taxAmount = (priceAfterDisc2 * tax) / 100;
  const finalPrice = priceAfterDisc2 + taxAmount;
  const totalSaved = origPrice - priceAfterDisc2;

  // Change formula
  const changePercent = fromVal !== 0 ? ((toVal - fromVal) / fromVal) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex flex-wrap border-b border-slate-200 dark:border-slate-800 text-sm font-semibold">
        <button
          onClick={() => setTab('basic')}
          className={`py-2.5 px-6 border-b-2 transition-colors ${
            tab === 'basic' ? 'border-orange-600 text-orange-600 dark:text-orange-400' : 'border-transparent text-slate-500'
          }`}
        >
          Basic Percentage
        </button>
        <button
          onClick={() => setTab('discount')}
          className={`py-2.5 px-6 border-b-2 transition-colors ${
            tab === 'discount' ? 'border-orange-600 text-orange-600 dark:text-orange-400' : 'border-transparent text-slate-500'
          }`}
        >
          Shopping Discount &amp; Tax
        </button>
        <button
          onClick={() => setTab('change')}
          className={`py-2.5 px-6 border-b-2 transition-colors ${
            tab === 'change' ? 'border-orange-600 text-orange-600 dark:text-orange-400' : 'border-transparent text-slate-500'
          }`}
        >
          % Increase / Decrease
        </button>
      </div>

      {tab === 'basic' && (
        <div className="space-y-6">
          {/* Card 1 */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              What is X% of Y?
            </h4>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span>What is</span>
              <input
                type="number"
                value={x1}
                onChange={(e) => setX1(Number(e.target.value))}
                className="w-24 p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-center"
              />
              <span>% of</span>
              <input
                type="number"
                value={y1}
                onChange={(e) => setY1(Number(e.target.value))}
                className="w-40 p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-center"
              />
              <span>?</span>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-sm">
              Result: <strong className="text-orange-600 dark:text-orange-400 text-lg font-bold ml-2">{result1.toLocaleString('en-US')}</strong>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              X is What Percent of Y?
            </h4>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span>Value</span>
              <input
                type="number"
                value={x2}
                onChange={(e) => setX2(Number(e.target.value))}
                className="w-28 p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-center"
              />
              <span>is what % of</span>
              <input
                type="number"
                value={y2}
                onChange={(e) => setY2(Number(e.target.value))}
                className="w-32 p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-center"
              />
              <span>?</span>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-sm">
              Result: <strong className="text-orange-600 dark:text-orange-400 text-lg font-bold ml-2">{result2.toFixed(2)}%</strong>
            </div>
          </div>
        </div>
      )}

      {tab === 'discount' && (
        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Original Price ($)</label>
              <input
                type="number"
                value={origPrice}
                onChange={(e) => setOrigPrice(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Primary Discount (%)</label>
              <input
                type="number"
                value={disc1}
                onChange={(e) => setDisc1(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Extra Discount (%)</label>
              <input
                type="number"
                value={disc2}
                onChange={(e) => setDisc2(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Sales Tax (%)</label>
              <input
                type="number"
                value={tax}
                onChange={(e) => setTax(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
              />
            </div>
          </div>

          {/* Breakdown */}
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Total Discount Savings:</span>
              <span className="font-semibold text-orange-600">${totalSaved.toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Tax Amount:</span>
              <span>${taxAmount.toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-base font-bold text-slate-900 dark:text-slate-100">
              <span>Final Price to Pay:</span>
              <span className="text-orange-600 dark:text-orange-400">${finalPrice.toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>
      )}

      {tab === 'change' && (
        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Initial Value</label>
              <input
                type="number"
                value={fromVal}
                onChange={(e) => setFromVal(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">New Value</label>
              <input
                type="number"
                value={toVal}
                onChange={(e) => setToVal(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm">
            Percentage Change:{' '}
            <strong className={`text-lg font-bold ml-2 ${changePercent >= 0 ? 'text-orange-600' : 'text-rose-600'}`}>
              {changePercent >= 0 ? `+${changePercent.toFixed(2)}% (Increase)` : `${changePercent.toFixed(2)}% (Decrease)`}
            </strong>
          </div>
        </div>
      )}
    </div>
  );
}

