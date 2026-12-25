'use client';

import type { FormEvent } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import {
  validasiEmail,
  validasiNama,
  validasiPersetujuan,
} from '@/lib/validasi';

interface QuizFormProps {
  nama: string;
  email: string;
  setuju: boolean;
  namaTouched: boolean;
  emailTouched: boolean;
  setujuTouched: boolean;
  onNamaChange: (val: string) => void;
  onEmailChange: (val: string) => void;
  onSetujuChange: (val: boolean) => void;
  onNamaBlur: () => void;
  onEmailBlur: () => void;
  onSubmit: () => void;
  onBack: () => void;
}

export function QuizForm({
  nama,
  email,
  setuju,
  namaTouched,
  emailTouched,
  setujuTouched,
  onNamaChange,
  onEmailChange,
  onSetujuChange,
  onNamaBlur,
  onEmailBlur,
  onSubmit,
  onBack,
}: QuizFormProps) {
  const errNama = validasiNama(nama);
  const errEmail = validasiEmail(email);
  const errSetuju = validasiPersetujuan(setuju);
  const valid = !errNama && !errEmail && !errSetuju;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col items-stretch">
      <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-visual-border bg-brand-soft text-brand">
        <Sparkles className="h-6 w-6" />
      </div>

      <h2 className="mt-5 text-[26px] font-extrabold tracking-tight text-slate-900">
        Hasilmu sudah siap!
      </h2>
      <p className="mt-1.5 text-base text-slate-600">
        Isi nama dan email untuk melihat hasil
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="input-nama"
            className="mb-1.5 block text-[15px] font-semibold text-slate-900"
          >
            Nama
          </label>
          <input
            id="input-nama"
            name="nama"
            type="text"
            autoComplete="given-name"
            placeholder="Contoh: Raka"
            value={nama}
            onChange={(e) => onNamaChange(e.target.value)}
            onBlur={onNamaBlur}
            aria-invalid={namaTouched && Boolean(errNama)}
            aria-describedby={namaTouched && errNama ? 'error-nama' : undefined}
            className={`min-h-[48px] w-full rounded-xl border bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 ${
              namaTouched && errNama ? 'border-red-600' : 'border-slate-300'
            }`}
          />
          {namaTouched && errNama && (
            <p
              id="error-nama"
              aria-live="polite"
              className="mt-1.5 text-[13px] font-semibold text-red-600"
            >
              {errNama}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="input-email"
            className="mb-1.5 block text-[15px] font-semibold text-slate-900"
          >
            Email
          </label>
          <input
            id="input-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="contoh: nama@email.com"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            onBlur={onEmailBlur}
            aria-invalid={emailTouched && Boolean(errEmail)}
            aria-describedby={emailTouched && errEmail ? 'error-email' : undefined}
            className={`min-h-[48px] w-full rounded-xl border bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 ${
              emailTouched && errEmail ? 'border-red-600' : 'border-slate-300'
            }`}
          />
          {emailTouched && errEmail && (
            <p
              id="error-email"
              aria-live="polite"
              className="mt-1.5 text-[13px] font-semibold text-red-600"
            >
              {errEmail}
            </p>
          )}
        </div>

        <div>
          <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-1">
            <input
              type="checkbox"
              checked={setuju}
              onChange={(e) => onSetujuChange(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-brand"
            />
            <span className="text-[15px] font-medium leading-snug text-slate-900">
              Saya paham ini data contoh dan tidak disimpan
            </span>
          </label>
          {setujuTouched && errSetuju && (
            <p
              aria-live="polite"
              className="mt-1 text-[13px] font-semibold text-red-600"
            >
              {errSetuju}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={!valid}
        className="mt-6 min-h-[54px] w-full rounded-2xl bg-brand px-6 py-3.5 text-base font-bold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
      >
        Lihat Hasil
      </button>

      <button
        type="button"
        onClick={onBack}
        className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-brand"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Kembali ke soal terakhir</span>
      </button>
    </form>
  );
}
