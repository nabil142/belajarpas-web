'use client';

import Link from 'next/link';
import { Eye, Hand, Headphones } from 'lucide-react';

interface QuizIntroProps {
  onStart: () => void;
}

export function QuizIntro({ onStart }: QuizIntroProps) {
  return (
    <div className="flex flex-col items-stretch">
      <div className="mt-2 flex justify-center">
        <span className="inline-flex items-center rounded-full border border-visual-border bg-brand-soft px-4 py-1.5 text-sm font-extrabold tracking-tight text-brand">
          BelajarPas
        </span>
      </div>

      <h1 className="mt-7 text-center text-[28px] font-extrabold leading-[1.2] tracking-tight text-slate-900">
        Cari tahu cara belajar yang paling pas buatmu
      </h1>
      <p className="mt-3 text-center text-base font-semibold text-slate-600">
        8 soal · ±2 menit · gratis
      </p>

      <div className="mt-8 grid grid-cols-3 gap-3">
        <div className="flex flex-col items-center rounded-2xl border border-visual-border bg-visual-soft px-2 py-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-visual-border bg-white text-visual">
            <Eye className="h-5 w-5" />
          </span>
          <span className="mt-2 text-xs font-bold text-visual">Visual</span>
        </div>
        <div className="flex flex-col items-center rounded-2xl border border-auditori-border bg-auditori-soft px-2 py-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-auditori-border bg-white text-auditori">
            <Headphones className="h-5 w-5" />
          </span>
          <span className="mt-2 text-xs font-bold text-auditori">Auditori</span>
        </div>
        <div className="flex flex-col items-center rounded-2xl border border-kinestetik-border bg-kinestetik-soft px-2 py-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-kinestetik-border bg-white text-kinestetik">
            <Hand className="h-5 w-5" />
          </span>
          <span className="mt-2 text-xs font-bold text-kinestetik">Kinestetik</span>
        </div>
      </div>

      <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 text-center text-[15px] leading-relaxed text-slate-600">
        Jawab santai sesuai kebiasaanmu sehari-hari. Tidak ada jawaban benar atau
        salah—hasilnya langsung keluar lengkap dengan 4 tips praktis.
      </div>

      <button
        type="button"
        onClick={onStart}
        className="mt-7 min-h-[54px] w-full rounded-2xl bg-brand px-6 py-3.5 text-base font-bold text-white transition hover:bg-brand-hover"
      >
        Mulai Kuis
      </button>

      <Link
        href="/"
        className="mt-3 flex min-h-[44px] items-center justify-center text-sm font-semibold text-slate-600 transition hover:text-brand"
      >
        Kembali ke beranda
      </Link>
    </div>
  );
}
