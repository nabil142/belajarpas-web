'use client';

import { ArrowLeft, Check } from 'lucide-react';
import type { GayaBelajar, SoalKuis } from '@/data/soal';

interface QuizQuestionProps {
  soal: SoalKuis;
  index: number;
  total: number;
  jawabanTerpilih: GayaBelajar | undefined;
  onSelect: (gaya: GayaBelajar) => void;
  onBack: () => void;
}

export function QuizQuestion({
  soal,
  index,
  total,
  jawabanTerpilih,
  onSelect,
  onBack,
}: QuizQuestionProps) {
  const persen = Math.round(((index + 1) / total) * 100);

  return (
    <div className="flex flex-col items-stretch">
      <div className="flex items-center justify-between text-sm">
        <span className="font-bold text-brand">
          Soal {index + 1} dari {total}
        </span>
        <span className="font-semibold text-slate-500">{persen}%</span>
      </div>

      <div
        className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-label="Progres kuis"
        aria-valuenow={persen}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-brand transition-all duration-300"
          style={{ width: `${persen}%` }}
        />
      </div>

      <h2 className="mt-7 text-[22px] font-bold leading-snug text-slate-900">
        {soal.pertanyaan}
      </h2>

      <div className="mt-6 space-y-3" role="radiogroup" aria-label={soal.pertanyaan}>
        {soal.opsi.map((opsi) => {
          const terpilih = jawabanTerpilih === opsi.gaya;
          return (
            <button
              key={opsi.id}
              type="button"
              role="radio"
              aria-checked={terpilih}
              onClick={() => onSelect(opsi.gaya)}
              className={`flex min-h-[60px] w-full items-center gap-3.5 rounded-2xl border px-4 py-4 text-left transition ${
                terpilih
                  ? 'border-2 border-brand bg-brand-soft text-brand'
                  : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span
                className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 ${
                  terpilih
                    ? 'border-brand bg-brand text-white'
                    : 'border-slate-300 bg-transparent'
                }`}
              >
                {terpilih && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </span>
              <span className={`text-base leading-snug ${terpilih ? 'font-bold' : 'font-medium'}`}>
                {opsi.teks}
              </span>
            </button>
          );
        })}
      </div>

      {index > 0 && (
        <div className="mt-7">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-2.5 text-[15px] font-semibold text-brand transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali</span>
          </button>
        </div>
      )}
    </div>
  );
}
