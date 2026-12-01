'use client';

import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { Download, RefreshCw, Smartphone, Wifi, Mail, Link as LinkIcon, MessageSquare } from 'lucide-react';

export function QrCodeGenerator() {
  const [tab, setTab] = useState<'url' | 'text' | 'wifi' | 'wa' | 'email'>('url');
  const [url, setUrl] = useState('https://hakatools.net');
  const [text, setText] = useState('Hello from HakaTools.net!');
  const [wifiSsid, setWifiSsid] = useState('My-Home-WiFi');
  const [wifiPass, setWifiPass] = useState('password123');
  const [wifiType, setWifiType] = useState('WPA');
  const [waPhone, setWaPhone] = useState('15551234567');
  const [waMessage, setWaMessage] = useState('Hello, I am interested in your service.');
  const [emailTo, setEmailTo] = useState('hello@example.com');
  const [emailSubject, setEmailSubject] = useState('Service Inquiry');

  // Customization
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState(300);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [svgDataUrl, setSvgDataUrl] = useState<string>('');

  const qrValue = React.useMemo(() => {
    switch (tab) {
      case 'url':
        return url || 'https://hakatools.net';
      case 'text':
        return text || 'Empty text';
      case 'wifi':
        return `WIFI:S:${wifiSsid};T:${wifiType};P:${wifiPass};;`;
      case 'wa': {
        const cleanPhone = waPhone.replace(/[^0-9]/g, '');
        return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waMessage)}`;
      }
      case 'email':
        return `mailto:${emailTo}?subject=${encodeURIComponent(emailSubject)}`;
      default:
        return 'https://HakaTools.net';
    }
  }, [tab, url, text, wifiSsid, wifiPass, wifiType, waPhone, waMessage, emailTo, emailSubject]);

  useEffect(() => {
    if (canvasRef.current && qrValue) {
      QRCode.toCanvas(canvasRef.current, qrValue, {
        width: size,
        margin: 2,
        color: {
          dark: fgColor,
          light: bgColor,
        },
      }).catch(console.error);

      QRCode.toString(qrValue, {
        type: 'svg',
        width: size,
        margin: 2,
        color: {
          dark: fgColor,
          light: bgColor,
        },
      }).then((svg) => {
        const blob = new Blob([svg], { type: 'image/svg+xml' });
        setSvgDataUrl(URL.createObjectURL(blob));
      }).catch(console.error);
    }
  }, [qrValue, fgColor, bgColor, size]);

  const handleDownloadPng = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `qrcode-${tab}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  const handleDownloadSvg = () => {
    if (!svgDataUrl) return;
    const link = document.createElement('a');
    link.download = `qrcode-${tab}.svg`;
    link.href = svgDataUrl;
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
        <button
          onClick={() => setTab('url')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all ${
            tab === 'url' ? 'bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <LinkIcon className="w-3.5 h-3.5" /> URL / Link
        </button>
        <button
          onClick={() => setTab('text')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all ${
            tab === 'text' ? 'bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Plain Text
        </button>
        <button
          onClick={() => setTab('wifi')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all ${
            tab === 'wifi' ? 'bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Wifi className="w-3.5 h-3.5" /> Wi-Fi Network
        </button>
        <button
          onClick={() => setTab('wa')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all ${
            tab === 'wa' ? 'bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
        </button>
        <button
          onClick={() => setTab('email')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all ${
            tab === 'email' ? 'bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Mail className="w-3.5 h-3.5" /> Email
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Inputs */}
        <div className="space-y-4">
          {tab === 'url' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Website URL
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
              />
            </div>
          )}

          {tab === 'text' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Text Content
              </label>
              <textarea
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter message text..."
                className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
              />
            </div>
          )}

          {tab === 'wifi' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Network Name (SSID)
                </label>
                <input
                  type="text"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Wi-Fi Password
                </label>
                <input
                  type="text"
                  value={wifiPass}
                  onChange={(e) => setWifiPass(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </div>
            </div>
          )}

          {tab === 'wa' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  WhatsApp Number (Country Code, e.g. 1555123...)
                </label>
                <input
                  type="text"
                  value={waPhone}
                  onChange={(e) => setWaPhone(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Prefilled Welcome Message
                </label>
                <textarea
                  rows={3}
                  value={waMessage}
                  onChange={(e) => setWaMessage(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </div>
            </div>
          )}

          {tab === 'email' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Recipient Email Address
                </label>
                <input
                  type="email"
                  value={emailTo}
                  onChange={(e) => setEmailTo(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Email Subject
                </label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </div>
            </div>
          )}

          {/* Color & Size Customization */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
            <div className="font-semibold text-slate-700 dark:text-slate-300">
              QR Code Appearance
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span>QR Color:</span>
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-7 h-7 rounded border-0 cursor-pointer"
                />
              </div>
              <div className="flex items-center gap-2">
                <span>Background:</span>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-7 h-7 rounded border-0 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live QR Preview & Download */}
        <div className="flex flex-col items-center justify-center p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-3 sm:space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            QR Code Preview
          </div>

          <div className="w-[170px] sm:w-[220px] h-[170px] sm:h-[220px] p-2.5 sm:p-3.5 bg-white rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-center mx-auto overflow-hidden">
            <canvas ref={canvasRef} className="max-w-full max-h-full aspect-square rounded-lg object-contain block mx-auto" />
          </div>

          <div className="grid grid-cols-2 gap-2 w-full max-w-[220px] sm:max-w-[240px] pt-1">
            <button
              onClick={handleDownloadPng}
              className="py-2 px-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Download PNG
            </button>
            <button
              onClick={handleDownloadSvg}
              className="py-2 px-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download SVG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

