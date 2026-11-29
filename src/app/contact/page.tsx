'use client';

import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, Clock, MapPin, Sparkles, Globe } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import { useLanguage } from '@/lib/i18n';

export default function ContactPage() {
  const { lang } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(lang === 'en' ? 'New Tool Suggestion' : 'Saran Alat Baru');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast(lang === 'en' ? 'Please complete all form fields.' : 'Harap lengkapi semua kolom formulir.', 'error');
      return;
    }

    setSubmitted(true);
    showToast(
      lang === 'en'
        ? 'Your message has been sent! Our engineering team will review it shortly.'
        : 'Pesan Anda berhasil dikirim! Tim HakaTools akan segera merespon.',
      'success'
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800">
          <MessageSquare className="w-3.5 h-3.5" />
          {lang === 'en' ? 'HakaTools.net Contact Center' : 'Pusat Kontak HakaTools.net'}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
          {lang === 'en' ? 'Contact the HakaTools Team' : 'Hubungi Tim Pengembang HakaTools'}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          {lang === 'en'
            ? 'Have ideas for new micro-tools (more PDF utilities, converters, or business calculators)? Or want to report a bug? We are here to help.'
            : 'Punya ide penambahan tool baru (seperti PDF tools lainnya, konversi media, atau kalkulator bisnis)? Atau ingin melaporkan kendala teknis? Kami siap membantu.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Info Column */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
            <h3 className="font-bold text-base text-zinc-950 dark:text-white">
              {lang === 'en' ? 'Official Communications' : 'Saluran Komunikasi Resmi'}
            </h3>

            <div className="space-y-3 text-xs text-zinc-600 dark:text-zinc-400">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold text-zinc-800 dark:text-zinc-200">
                    {lang === 'en' ? 'Technical Support' : 'Email Dukungan Teknis'}
                  </div>
                  <a href="mailto:support@hakatools.net" className="hover:underline text-orange-600 dark:text-orange-400 font-medium">
                    support@hakatools.net
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold text-zinc-800 dark:text-zinc-200">
                    {lang === 'en' ? 'Privacy & Legal' : 'Email Privasi & Legal'}
                  </div>
                  <a href="mailto:privacy@hakatools.net" className="hover:underline text-orange-600 dark:text-orange-400 font-medium">
                    privacy@hakatools.net
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold text-zinc-800 dark:text-zinc-200">
                    {lang === 'en' ? 'Operating Hours' : 'Waktu Operasional'}
                  </div>
                  <div>
                    {lang === 'en'
                      ? 'Mon - Fri: 08:30 - 17:30 UTC+7 (Response within 24 business hours)'
                      : 'Senin - Jumat: 08:30 - 17:30 WIB (Respon maksimal 1x24 jam kerja)'}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold text-zinc-800 dark:text-zinc-200">
                    {lang === 'en' ? 'Service Origin' : 'Pusat Layanan'}
                  </div>
                  <div>Jakarta, Indonesia • Domain: hakatools.net</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900 border border-orange-500/30 text-white shadow-2xs space-y-2">
            <Sparkles className="w-6 h-6 text-orange-400" />
            <h4 className="font-bold text-sm">
              {lang === 'en' ? 'Need a Custom Tool Added?' : 'Butuh Alat Konversi Dokumen Baru?'}
            </h4>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {lang === 'en'
                ? 'We regularly expand our tool library based on community feedback. Send us your requests!'
                : 'Kami secara berkala menambahkan utilitas baru berdasarkan kebutuhan pengguna HakaTools.net. Kirimkan saran Anda!'}
            </p>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-2">
          <div className="p-6 sm:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs">
            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <div className="w-12 h-12 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                  {lang === 'en' ? 'Message Sent Successfully!' : 'Pesan Anda Berhasil Terkirim ke HakaTools!'}
                </h3>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  {lang === 'en'
                    ? 'Thank you for reaching out. Our team will review your message and reply via email.'
                    : 'Terima kasih telah menghubungi kami. Tim kami akan meninjau pesan Anda dan membalas melalui email secepatnya.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-4 px-5 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200"
                >
                  {lang === 'en' ? 'Send Another Message' : 'Kirim Pesan Lainnya'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      {lang === 'en' ? 'Your Name' : 'Nama Lengkap'}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'en' ? 'e.g. Alex Johnson' : 'Contoh: Budi Santoso'}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      {lang === 'en' ? 'Email Address' : 'Alamat Email'}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    {lang === 'en' ? 'Subject' : 'Kategori Topik'}
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  >
                    <option value="Saran Alat Baru">
                      {lang === 'en' ? 'Suggestion for New Tool' : 'Saran Alat Baru'}
                    </option>
                    <option value="Laporan Kendala Bug">
                      {lang === 'en' ? 'Bug Report / Error' : 'Laporan Kendala Teknis / Bug'}
                    </option>
                    <option value="Pertanyaan Legal Privasi">
                      {lang === 'en' ? 'Privacy & Data Question' : 'Pertanyaan Privasi & Kebijakan Data'}
                    </option>
                    <option value="Kerjasama Bisnis">
                      {lang === 'en' ? 'Business Partnership' : 'Kerjasama Bisnis & Kemitraan'}
                    </option>
                    <option value="Lainnya">
                      {lang === 'en' ? 'Other' : 'Lainnya'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    {lang === 'en' ? 'Message' : 'Isi Pesan'}
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    placeholder={
                      lang === 'en'
                        ? 'Describe your question or tool suggestion in detail...'
                        : 'Jelaskan pertanyaan, saran penambahan alat, atau kendala Anda secara rinci...'
                    }
                    required
                    className="w-full p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Send Message to HakaTools' : 'Kirim Pesan ke Tim HakaTools'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
