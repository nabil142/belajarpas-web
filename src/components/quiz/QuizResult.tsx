'use client';

import Link from 'next/link';
import { Eye, Hand, Headphones, RefreshCw, Share2 } from 'lucide-react';
import { CATATAN_KAKI_HASIL, PROFIL_HASIL } from '@/data/hasil';
import type { GayaBelajar } from '@/data/soal';
import type { HasilKuis } from '@/lib/hitungHasil';
import { buildWhatsAppShareUrl } from '@/lib/utm';

interface QuizResultProps {
  nama: string;
  hasil: HasilKuis;
  onRetake: () => void;
}

const STYLE_META: Record<
  GayaBelajar,
  {
    badge: string;
    box: string;
    num: string;
    bar: string;
    text: string;
    Icon: typeof Eye;
  }
> = {
  visual: {
    badge: 'bg-visual-soft border-visual-border text-visual',
    box: 'bg-visual-soft border-visual-border',
    num: 'bg-visual-soft text-visual',
    bar: 'bg-visual',
    text: 'text-visual',
    Icon: Eye,
  },
  auditori: {
    badge: 'bg-auditori-soft border-auditori-border text-auditori',
    box: 'bg-auditori-soft border-auditori-border',
    num: 'bg-auditori-soft text-auditori',
    bar: 'bg-auditori',
    text: 'text-auditori',
    Icon: Headphones,
  },
  kinestetik: {
    badge: 'bg-kinestetik-soft border-kinestetik-border text-kinestetik',
    box: 'bg-kinestetik-soft border-kinestetik-border',
    num: 'bg-kinestetik-soft text-kinestetik',
    bar: 'bg-kinestetik',
    text: 'text-kinestetik',
    Icon: Hand,
  },
};

const ORDER: GayaBelajar[] = ['visual', 'auditori', 'kinestetik'];

export function QuizResult({ nama, hasil, onRetake }: QuizResultProps) {
  const profilDominan = PROFIL_HASIL[hasil.dominan];
  const metaDominan = STYLE_META[hasil.dominan];
  const IconDominan = metaDominan.Icon;

  const profilKedua = hasil.kedua ? PROFIL_HASIL[hasil.kedua] : null;
  const metaKedua = hasil.kedua ? STYLE_META[hasil.kedua] : null;
  const IconKedua = metaKedua?.Icon;

  const origin =
    typeof window !== 'undefined'
      ? window.location.origin
      : (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contoh-belajarpas.id').replace(
          /\/$/,
          '',
        );
  const waHref = buildWhatsAppShareUrl(profilDominan.label, `${origin}/kuis`);

  return (
    <div className="flex flex-col items-stretch">
      <div className="flex justify-center">
        <span
          className={`inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border px-4 py-1.5 text-center text-[13px] font-bold ${metaDominan.badge}`}
        >
          <IconDominan className="h-4 w-4 shrink-0" />
          <span>Gaya Belajar Dominan: {profilDominan.label}</span>
        </span>
      </div>

      <h1 className="mt-4 text-center text-[26px] font-extrabold leading-snug tracking-tight text-slate-900">
        Hai, {nama}! Gaya belajarmu: {profilDominan.label}
      </h1>

      {/* Grafik batang skor V/A/K */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
        <p className="text-[15px] font-bold text-slate-900">Rincian skor</p>
        <div className="mt-3.5 space-y-3">
          {ORDER.map((gaya) => {
            const skor = hasil.skor[gaya];
            const meta = STYLE_META[gaya];
            const Icon = meta.Icon;
            const isDominan = gaya === hasil.dominan;
            return (
              <div key={gaya}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                    <Icon className={`h-4 w-4 ${meta.text}`} />
                    <span className={isDominan ? 'font-extrabold' : 'font-semibold'}>
                      {PROFIL_HASIL[gaya].label}
                    </span>
                  </span>
                  <span className={`font-bold ${isDominan ? meta.text : 'text-slate-600'}`}>
                    {skor}/8
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${meta.bar}`}
                    style={{ width: `${(skor / 8) * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Deskripsi */}
      <div className={`mt-4 rounded-2xl border p-5 ${metaDominan.box}`}>
        <p className="text-base font-extrabold text-slate-900">
          “{profilDominan.tagline}”
        </p>
        <p className="mt-2 text-base leading-relaxed text-slate-900">
          {profilDominan.deskripsi}
        </p>
      </div>

      {/* 4 Tips */}
      <h2 className="mt-5 text-lg font-extrabold text-slate-900">
        4 tips praktis buatmu
      </h2>
      <ol className="mt-3 space-y-2.5">
        {profilDominan.tips.map((tip, idx) => (
          <li
            key={tip}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold ${metaDominan.num}`}
            >
              {idx + 1}
            </span>
            <span className="text-[15px] leading-relaxed text-slate-900">{tip}</span>
          </li>
        ))}
      </ol>

      {/* Gaya kedua (opsional) */}
      {profilKedua && metaKedua && IconKedua && (
        <div className={`mt-5 rounded-2xl border p-4 ${metaKedua.box}`}>
          <div className={`flex items-center gap-2 text-sm font-extrabold ${metaKedua.text}`}>
            <IconKedua className="h-4 w-4 shrink-0" />
            <span>Gaya Kedua: {profilKedua.label}</span>
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-900">
            Kamu juga cukup kuat di gaya {profilKedua.label}. Coba gabungkan satu
            tips dari gaya itu.
          </p>
          <p className="mt-2 text-[15px] font-semibold leading-relaxed text-slate-900">
            • {profilKedua.tips[0]}
          </p>
        </div>
      )}

      {/* Aksi */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-green-700 px-6 py-3.5 text-base font-bold text-white transition hover:bg-green-800"
      >
        <Share2 className="h-5 w-5" />
        <span>Bagikan ke WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={onRetake}
        className="mt-3 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 text-[15px] font-semibold text-brand transition hover:bg-slate-50"
      >
        <RefreshCw className="h-4 w-4" />
        <span>Ulangi Kuis</span>
      </button>

      <Link
        href="/"
        className="mt-3 flex min-h-[44px] items-center justify-center text-sm font-semibold text-slate-600 transition hover:text-brand"
      >
        Kembali ke beranda
      </Link>

      {/* Catatan kaki tetap */}
      <p className="mt-4 rounded-xl border border-slate-200 bg-slate-100 p-3.5 text-center text-[13px] leading-relaxed text-slate-600">
        {CATATAN_KAKI_HASIL}
      </p>
    </div>
  );
}
