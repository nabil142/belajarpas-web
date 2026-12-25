'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  Clock,
  Download,
  Eye,
  GitCompareArrows,
  Hand,
  Headphones,
  Hourglass,
  ShieldCheck,
  X,
} from 'lucide-react';
import { KONTEN_LANDING } from '@/data/landing';
import { trackKlikMulaiKuis, type PosisiCta } from '@/lib/pixel';
import { buildApkDownloadUrl, captureUtmFromWindow } from '@/lib/utm';

const STYLE_CARD_STYLES = {
  visual: {
    wrap: 'bg-visual-soft border-visual-border',
    iconWrap: 'bg-white border-visual-border text-visual',
    label: 'text-visual',
    Icon: Eye,
  },
  auditori: {
    wrap: 'bg-auditori-soft border-auditori-border',
    iconWrap: 'bg-white border-auditori-border text-auditori',
    label: 'text-auditori',
    Icon: Headphones,
  },
  kinestetik: {
    wrap: 'bg-kinestetik-soft border-kinestetik-border',
    iconWrap: 'bg-white border-kinestetik-border text-kinestetik',
    label: 'text-kinestetik',
    Icon: Hand,
  },
} as const;

export function LandingView() {
  const downloadUrl = buildApkDownloadUrl();
  const isLocalDownload = downloadUrl.startsWith('/');
  const downloadAttr = isLocalDownload ? 'BelajarPas.apk' : undefined;

  const [heroVisible, setHeroVisible] = useState(true);
  const [closingVisible, setClosingVisible] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const closingRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    captureUtmFromWindow();
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const heroEl = heroRef.current;
    const closingEl = closingRef.current;

    const heroObserver = new IntersectionObserver(
      (entries) => {
        setHeroVisible(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.08 },
    );

    const closingObserver = new IntersectionObserver(
      (entries) => {
        setClosingVisible(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.08 },
    );

    if (heroEl) heroObserver.observe(heroEl);
    if (closingEl) closingObserver.observe(closingEl);

    return () => {
      heroObserver.disconnect();
      closingObserver.disconnect();
    };
  }, []);

  const showStickyCta = !heroVisible && !closingVisible;

  const handleCtaClick = (posisi: PosisiCta) => {
    trackKlikMulaiKuis(posisi);
  };

  const problemIcons = [BookOpen, GitCompareArrows, Hourglass];
  const trustIcons = [Brain, Clock, ShieldCheck];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between px-5 py-3 md:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-base text-white">
              B
            </span>
            <span>BelajarPas</span>
          </Link>
          <a
            href={downloadUrl}
            download={downloadAttr}
            onClick={() => handleCtaClick('hero')}
            className="hidden min-h-[44px] items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-hover md:inline-flex"
          >
            <Download className="h-4 w-4" />
            <span>Download .apk</span>
          </a>
        </div>
      </header>

      <main>
        {/* 1. Hero */}
        <section ref={heroRef} className="bg-white">
          <div className="mx-auto grid max-w-[1040px] grid-cols-1 items-center gap-10 px-5 py-7 md:grid-cols-12 md:gap-12 md:px-8 md:py-16">
            <div className="md:col-span-7">
              <span className="inline-flex items-center rounded-full border border-visual-border bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
                Kuis Gaya Belajar VAK · Android
              </span>
              <h1 className="mt-4 text-[28px] font-extrabold leading-[1.18] tracking-tight text-slate-900 md:text-[42px]">
                {KONTEN_LANDING.hero.judul}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 md:mt-4 md:text-lg">
                {KONTEN_LANDING.hero.subjudul}
              </p>
              <div className="mt-5 md:mt-7">
                <a
                  href={downloadUrl}
                  download={downloadAttr}
                  onClick={() => handleCtaClick('hero')}
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-brand px-7 py-3.5 text-base font-bold text-white transition hover:bg-brand-hover md:w-auto"
                >
                  <Download className="h-5 w-5" />
                  <span>{KONTEN_LANDING.hero.cta}</span>
                </a>
                <p className="mt-2.5 text-center text-xs font-semibold text-slate-500 md:text-left">
                  {KONTEN_LANDING.hero.catatan}
                </p>
              </div>
            </div>

            {/* Mockup HP kartu hasil kuis */}
            <div className="flex justify-center md:col-span-5">
              <div className="w-[276px] rounded-[32px] bg-slate-900 p-3.5 shadow-2xl shadow-slate-900/15">
                <div className="rounded-[22px] bg-slate-50 p-4">
                  <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-slate-300" />
                  <div className="flex justify-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-visual-border bg-visual-soft px-3 py-1 text-xs font-bold text-visual">
                      <Eye className="h-3.5 w-3.5" />
                      Hasil: Visual
                    </span>
                  </div>
                  <p className="mt-2.5 text-center text-base font-extrabold leading-snug text-slate-900">
                    Hai, Raka!
                    <br />
                    Gaya belajarmu: Visual
                  </p>
                  <div className="mt-3.5 space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
                    <MiniBar label="Visual" score={5} colorClass="bg-visual" textClass="text-visual" />
                    <MiniBar label="Auditori" score={2} colorClass="bg-auditori" textClass="text-auditori" />
                    <MiniBar label="Kinestetik" score={1} colorClass="bg-kinestetik" textClass="text-kinestetik" />
                  </div>
                  <div className="mt-3 rounded-xl border border-visual-border bg-visual-soft p-2.5 text-xs font-semibold leading-relaxed text-slate-900">
                    Tips: Ubah catatan panjang jadi mind map atau tabel ringkas.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Masalah */}
        <section className="bg-slate-50 py-12 md:py-16">
          <div className="mx-auto max-w-[1040px] px-5 md:px-8">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              {KONTEN_LANDING.masalah.judul}
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-5">
              {KONTEN_LANDING.masalah.daftar.map((item, idx) => {
                const Icon = problemIcons[idx % problemIcons.length];
                return (
                  <div
                    key={item}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-auditori-soft text-auditori">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="text-base font-semibold leading-snug text-slate-900">
                      {item}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Manfaat */}
        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-[1040px] px-5 md:px-8">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              {KONTEN_LANDING.manfaat.judul}
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-4 md:gap-4">
              {KONTEN_LANDING.manfaat.daftar.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-kinestetik-border bg-kinestetik-soft text-kinestetik">
                    <Check className="h-4 w-4" />
                  </span>
                  <p className="text-base font-semibold leading-snug text-slate-900">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Cara kerja */}
        <section className="bg-slate-50 py-12 md:py-16">
          <div className="mx-auto max-w-[1040px] px-5 md:px-8">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              {KONTEN_LANDING.caraKerja.judul}
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-5">
              {KONTEN_LANDING.caraKerja.langkah.map((step) => (
                <div
                  key={step.nomor}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand text-base font-extrabold text-white">
                    {step.nomor}
                  </span>
                  <h3 className="mt-3.5 text-lg font-bold text-slate-900">
                    {step.judul}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
                    {step.deskripsi}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex justify-center">
              <a
                href={downloadUrl}
                download={downloadAttr}
                onClick={() => handleCtaClick('cara_kerja')}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-brand px-7 py-3 text-base font-bold text-white transition hover:bg-brand-hover md:w-auto"
              >
                <Download className="h-5 w-5" />
                <span>{KONTEN_LANDING.caraKerja.cta}</span>
              </a>
            </div>
          </div>
        </section>

        {/* 5. Tiga gaya belajar */}
        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-[1040px] px-5 md:px-8">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              {KONTEN_LANDING.tigaGaya.judul}
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-5">
              {KONTEN_LANDING.tigaGaya.daftar.map((item) => {
                const token = STYLE_CARD_STYLES[item.gaya];
                const Icon = token.Icon;
                return (
                  <div
                    key={item.gaya}
                    className={`rounded-2xl border p-6 ${token.wrap}`}
                  >
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${token.iconWrap}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className={`mt-3.5 text-xl font-extrabold ${token.label}`}>
                      {item.label}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-slate-800">
                      {item.ringkasan}
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="mt-6 text-center text-base font-bold text-brand">
              {KONTEN_LANDING.tigaGaya.penutup}
            </p>
          </div>
        </section>

        {/* 6. Kepercayaan */}
        <section className="bg-slate-50 py-10 md:py-12">
          <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-center gap-3 px-5 md:gap-4 md:px-8">
            {KONTEN_LANDING.kepercayaan.map((badge, idx) => {
              const Icon = trustIcons[idx % trustIcons.length];
              return (
                <div
                  key={badge}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-900"
                >
                  <Icon className="h-4 w-4 shrink-0 text-brand" />
                  <span>{badge}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-[720px] px-5 md:px-8">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              Pertanyaan yang sering muncul
            </h2>
            <div className="mt-7 space-y-2.5">
              {KONTEN_LANDING.faq.map((faq) => (
                <details
                  key={faq.pertanyaan}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 open:bg-white"
                >
                  <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-base font-bold text-slate-900">
                    <span>{faq.pertanyaan}</span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180 group-open:text-brand" />
                  </summary>
                  <p className="px-5 pb-4 text-[15px] leading-relaxed text-slate-600">
                    {faq.jawaban}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CTA Penutup */}
        <section ref={closingRef} className="bg-brand py-12 text-white md:py-16">
          <div className="mx-auto max-w-[1040px] px-5 text-center md:px-8">
            <h2 className="text-[26px] font-extrabold leading-tight md:text-4xl">
              {KONTEN_LANDING.penutup.judul}
            </h2>
            <p className="mt-2.5 text-base text-blue-100">
              8 soal singkat · gratis · aplikasi Android tanpa login & tanpa database.
            </p>
            <div className="mt-6">
              <a
                href={downloadUrl}
                download={downloadAttr}
                onClick={() => handleCtaClick('penutup')}
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-base font-bold text-brand transition hover:bg-blue-50 md:w-auto"
              >
                <Download className="h-5 w-5" />
                <span>{KONTEN_LANDING.penutup.cta}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 9. Footer */}
      <footer className="bg-white pb-24 pt-7 text-center md:pb-8">
        <div className="mx-auto max-w-[1040px] px-5 md:px-8">
          <p className="text-sm font-bold text-slate-900">
            {KONTEN_LANDING.footer.label}
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-sm">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="min-h-[44px] font-semibold text-brand underline-offset-4 hover:underline"
            >
              Kebijakan Privasi
            </button>
            <span className="text-slate-500">{KONTEN_LANDING.footer.email}</span>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA (56px, tampil setelah Hero lewat & sembunyi saat CTA penutup terlihat) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-4 py-2.5 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] transition-all duration-200 md:hidden ${
          showStickyCta
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-full opacity-0'
        }`}
      >
        <a
          href={downloadUrl}
          download={downloadAttr}
          onClick={() => handleCtaClick('lengket')}
          className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-brand px-6 text-base font-bold text-white transition hover:bg-brand-hover"
        >
          <Download className="h-5 w-5" />
          <span>{KONTEN_LANDING.hero.cta}</span>
        </a>
      </div>

      {/* Modal Kebijakan Privasi Singkat */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <h3 id="privacy-title" className="text-lg font-extrabold text-slate-900">
                Kebijakan Privasi
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Tutup kebijakan privasi"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              BelajarPas adalah produk fiktif untuk tes praktik. Nama dan email
              yang kamu isi di formulir kuis hanya diproses sementara di perangkat
              untuk menyapa namamu di halaman hasil, tidak dikirim ke server mana
              pun, dan tidak dikirim ke Meta Pixel. Tidak ada basis data maupun
              penyimpanan riwayat kuis.
            </p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-hover"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MiniBar({
  label,
  score,
  colorClass,
  textClass,
}: {
  label: string;
  score: number;
  colorClass: string;
  textClass: string;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
        <span className="text-slate-800">{label}</span>
        <span className={textClass}>{score}/8</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${colorClass}`}
          style={{ width: `${(score / 8) * 100}%` }}
        />
      </div>
    </div>
  );
}
