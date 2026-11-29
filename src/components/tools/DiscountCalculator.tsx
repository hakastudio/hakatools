'use client';

import React, { useState } from 'react';
import { Percent, TrendingUp, Tag, HelpCircle, DollarSign, Calculator } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export function DiscountCalculator() {
  const { lang } = useLanguage();

  const [activeTab, setActiveTab] = useState<'discount' | 'margin'>('discount');

  // Tab 1: Discount State
  const [originalPrice, setOriginalPrice] = useState<number>(350000);
  const [discount1, setDiscount1] = useState<number>(50);
  const [discount2, setDiscount2] = useState<number>(20);
  const [couponFlat, setCouponFlat] = useState<number>(10000);
  const [taxPercent, setTaxPercent] = useState<number>(11);

  // Tab 2: Profit Margin & Markup State
  const [costPrice, setCostPrice] = useState<number>(150000);
  const [targetMargin, setTargetMargin] = useState<number>(35);
  const [taxOnSale, setTaxOnSale] = useState<number>(11);

  // Calculations: Discount
  const step1Discount = (originalPrice * discount1) / 100;
  const priceAfterDisc1 = Math.max(0, originalPrice - step1Discount);
  const step2Discount = (priceAfterDisc1 * discount2) / 100;
  const priceAfterDisc2 = Math.max(0, priceAfterDisc1 - step2Discount);
  const priceAfterCoupon = Math.max(0, priceAfterDisc2 - couponFlat);
  const taxAmount = (priceAfterCoupon * taxPercent) / 100;
  const finalPrice = priceAfterCoupon + taxAmount;
  const totalSavings = Math.max(0, originalPrice - priceAfterCoupon);
  const effectiveDiscountPercent = originalPrice > 0 ? (totalSavings / originalPrice) * 100 : 0;

  // Calculations: Margin
  // Formula: Margin = (Selling Price - Cost) / Selling Price
  // Selling Price = Cost / (1 - Margin%)
  const marginDecimal = targetMargin / 100;
  const safeMargin = marginDecimal >= 1 ? 0.99 : marginDecimal;
  const sellingPriceBeforeTax = costPrice / (1 - safeMargin);
  const profitNominal = sellingPriceBeforeTax - costPrice;
  const markupPercent = costPrice > 0 ? (profitNominal / costPrice) * 100 : 0;
  const finalSellingPriceWithTax = sellingPriceBeforeTax * (1 + taxOnSale / 100);

  const formatIdr = (val: number) => {
    return `Rp ${Math.round(val).toLocaleString('id-ID')}`;
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex p-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-850 max-w-md">
        <button
          type="button"
          onClick={() => setActiveTab('discount')}
          className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'discount'
              ? 'bg-white dark:bg-zinc-900 text-orange-600 shadow-2xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900'
          }`}
        >
          <Tag className="w-4 h-4" />
          {lang === 'en' ? 'Discounts & Promo' : 'Kalkulator Diskon & Promo'}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('margin')}
          className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'margin'
              ? 'bg-white dark:bg-zinc-900 text-orange-600 shadow-2xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          {lang === 'en' ? 'Profit Margin & Markup' : 'Margin Laba & Markup'}
        </button>
      </div>

      {activeTab === 'discount' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  {lang === 'en' ? 'Original Price (Rp)' : 'Harga Awal / Sebelum Diskon'}
                </label>
                <input
                  type="number"
                  min="0"
                  step="1000"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm font-bold border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-orange-500"
                />
              </div>

              {/* Quick Presets */}
              <div className="flex flex-wrap gap-2">
                {[10, 20, 30, 50, 70].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => {
                      setDiscount1(pct);
                      setDiscount2(0);
                    }}
                    className="px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium hover:border-orange-500 hover:text-orange-600 transition-colors"
                  >
                    Diskon {pct}%
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setDiscount1(50);
                    setDiscount2(20);
                  }}
                  className="px-2.5 py-1 rounded-lg border border-orange-200 dark:border-orange-800/80 bg-orange-50 dark:bg-orange-950/40 text-xs font-semibold text-orange-600"
                >
                  Promo 50% + 20%
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Diskon Utama (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={discount1}
                    onChange={(e) => setDiscount1(Math.min(100, Math.max(0, Number(e.target.value))))}
                    className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Diskon Tambahan / Bertingkat (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={discount2}
                    onChange={(e) => setDiscount2(Math.min(100, Math.max(0, Number(e.target.value))))}
                    className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Voucher Potongan Flat (Rp)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={couponFlat}
                    onChange={(e) => setCouponFlat(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Pajak PPN (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={taxPercent}
                    onChange={(e) => setTaxPercent(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Summary Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 sm:p-6 rounded-3xl border border-orange-200 dark:border-orange-900/60 bg-gradient-to-b from-orange-500/10 to-transparent dark:bg-zinc-900 shadow-sm space-y-4">
              <div className="text-center pb-3 border-b border-zinc-200 dark:border-zinc-800">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                  Harga Akhir Yang Dibayar
                </span>
                <div className="text-3xl font-black text-orange-600 dark:text-orange-500 mt-1">
                  {formatIdr(finalPrice)}
                </div>
                <div className="text-xs text-emerald-600 font-semibold mt-1">
                  Hemat {formatIdr(totalSavings)} ({effectiveDiscountPercent.toFixed(1)}% OFF)
                </div>
              </div>

              {/* Calculation Breakdown */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>Harga Awal</span>
                  <span className="font-semibold">{formatIdr(originalPrice)}</span>
                </div>
                <div className="flex justify-between text-emerald-600">
                  <span>Diskon 1 ({discount1}%)</span>
                  <span>- {formatIdr(step1Discount)}</span>
                </div>
                {discount2 > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Diskon 2 ({discount2}%)</span>
                    <span>- {formatIdr(step2Discount)}</span>
                  </div>
                )}
                {couponFlat > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Voucher Flat</span>
                    <span>- {formatIdr(couponFlat)}</span>
                  </div>
                )}
                {taxPercent > 0 && (
                  <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                    <span>PPN ({taxPercent}%)</span>
                    <span>+ {formatIdr(taxAmount)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Margin & Markup View */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  {lang === 'en' ? 'Cost Price / COGS (Rp)' : 'Harga Modal Produk (HPP / Biaya Kulak)'}
                </label>
                <input
                  type="number"
                  min="0"
                  step="1000"
                  value={costPrice}
                  onChange={(e) => setCostPrice(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm font-bold border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Target Margin Laba Bersih (%)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={targetMargin}
                    onChange={(e) => setTargetMargin(Math.min(99, Math.max(1, Number(e.target.value))))}
                    className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                  />
                  <div className="flex gap-1 mt-2">
                    {[15, 25, 35, 50].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setTargetMargin(m)}
                        className="px-2 py-0.5 rounded text-[11px] bg-zinc-100 dark:bg-zinc-800 hover:bg-orange-50 hover:text-orange-600"
                      >
                        {m}%
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Pajak PPN Jual (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={taxOnSale}
                    onChange={(e) => setTaxOnSale(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 sm:p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm space-y-4">
              <div className="text-center pb-3 border-b border-zinc-200 dark:border-zinc-800">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                  Rekomendasi Harga Jual (Sebelum PPN)
                </span>
                <div className="text-3xl font-black text-orange-600 dark:text-orange-500 mt-1">
                  {formatIdr(sellingPriceBeforeTax)}
                </div>
                <div className="text-xs text-zinc-500 mt-1">
                  Harga + PPN ({taxOnSale}%):{' '}
                  <span className="font-bold text-zinc-800 dark:text-zinc-200">
                    {formatIdr(finalSellingPriceWithTax)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-850">
                  <div className="text-[10px] uppercase font-bold text-zinc-400">Keuntungan / Unit</div>
                  <div className="text-base font-extrabold text-emerald-600 mt-0.5">
                    {formatIdr(profitNominal)}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-850">
                  <div className="text-[10px] uppercase font-bold text-zinc-400">Markup dari Modal</div>
                  <div className="text-base font-extrabold text-orange-600 mt-0.5">
                    {markupPercent.toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
