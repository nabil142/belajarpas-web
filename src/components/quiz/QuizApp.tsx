'use client';

import { useEffect, useReducer, useRef } from 'react';
import { DAFTAR_SOAL, type GayaBelajar, type SoalKuis } from '@/data/soal';
import { hitungHasil, type HasilKuis } from '@/lib/hitungHasil';
import {
  trackCompleteRegistrationOnce,
  trackLeadOnce,
  trackMulaiKuis,
  trackViewContent,
} from '@/lib/pixel';
import { captureUtmFromWindow } from '@/lib/utm';
import {
  normalisasiEmail,
  normalisasiNama,
  validasiEmail,
  validasiNama,
  validasiPersetujuan,
} from '@/lib/validasi';
import { QuizForm } from '@/components/quiz/QuizForm';
import { QuizIntro } from '@/components/quiz/QuizIntro';
import { QuizQuestion } from '@/components/quiz/QuizQuestion';
import { QuizResult } from '@/components/quiz/QuizResult';

type TahapKuis = 'intro' | 'soal' | 'formulir' | 'hasil';

interface StateKuis {
  tahap: TahapKuis;
  indeksSoal: number;
  soal: SoalKuis[];
  jawaban: Partial<Record<number, GayaBelajar>>;
  nama: string;
  email: string;
  setuju: boolean;
  namaTouched: boolean;
  emailTouched: boolean;
  setujuTouched: boolean;
  hasil: HasilKuis | null;
}

type ActionKuis =
  | { type: 'SET_SOAL'; soal: SoalKuis[] }
  | { type: 'MULAI' }
  | { type: 'PILIH_JAWABAN'; indeks: number; gaya: GayaBelajar }
  | { type: 'LANJUT_SETELAH_PILIH'; dariIndeks: number }
  | { type: 'KEMBALI' }
  | { type: 'UBAH_NAMA'; value: string }
  | { type: 'UBAH_EMAIL'; value: string }
  | { type: 'UBAH_SETUJU'; value: boolean }
  | { type: 'TOUCH_NAMA' }
  | { type: 'TOUCH_EMAIL' }
  | { type: 'TOUCH_SEMUA' }
  | { type: 'TAMPILKAN_HASIL'; nama: string; email: string; hasil: HasilKuis }
  | { type: 'ULANGI'; soalBaru: SoalKuis[] };

function acakOpsiSoal(daftar: SoalKuis[]): SoalKuis[] {
  return daftar.map((item) => {
    const opsi = [...item.opsi];
    for (let i = opsi.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [opsi[i], opsi[j]] = [opsi[j], opsi[i]];
    }
    return { ...item, opsi };
  });
}

function reducer(state: StateKuis, action: ActionKuis): StateKuis {
  switch (action.type) {
    case 'SET_SOAL':
      return { ...state, soal: action.soal };
    case 'MULAI':
      return { ...state, tahap: 'soal', indeksSoal: 0 };
    case 'PILIH_JAWABAN':
      return {
        ...state,
        jawaban: { ...state.jawaban, [action.indeks]: action.gaya },
      };
    case 'LANJUT_SETELAH_PILIH':
      if (state.tahap !== 'soal' || state.indeksSoal !== action.dariIndeks) {
        return state;
      }
      if (action.dariIndeks + 1 < state.soal.length) {
        return { ...state, indeksSoal: action.dariIndeks + 1 };
      }
      return { ...state, tahap: 'formulir' };
    case 'KEMBALI':
      if (state.tahap === 'formulir') {
        return { ...state, tahap: 'soal', indeksSoal: state.soal.length - 1 };
      }
      if (state.tahap === 'soal' && state.indeksSoal > 0) {
        return { ...state, indeksSoal: state.indeksSoal - 1 };
      }
      return state;
    case 'UBAH_NAMA':
      return { ...state, nama: action.value };
    case 'UBAH_EMAIL':
      return { ...state, email: action.value };
    case 'UBAH_SETUJU':
      return { ...state, setuju: action.value, setujuTouched: true };
    case 'TOUCH_NAMA':
      return { ...state, namaTouched: true };
    case 'TOUCH_EMAIL':
      return { ...state, emailTouched: true };
    case 'TOUCH_SEMUA':
      return {
        ...state,
        namaTouched: true,
        emailTouched: true,
        setujuTouched: true,
      };
    case 'TAMPILKAN_HASIL':
      return {
        ...state,
        nama: action.nama,
        email: action.email,
        hasil: action.hasil,
        tahap: 'hasil',
      };
    case 'ULANGI':
      // Nama dan email boleh tetap terisi selama sesi (PRD A5 #6)
      return {
        ...state,
        tahap: 'intro',
        indeksSoal: 0,
        soal: action.soalBaru,
        jawaban: {},
        hasil: null,
      };
    default:
      return state;
  }
}

const INITIAL_STATE: StateKuis = {
  tahap: 'intro',
  indeksSoal: 0,
  soal: DAFTAR_SOAL,
  jawaban: {},
  nama: '',
  email: '',
  setuju: false,
  namaTouched: false,
  emailTouched: false,
  setujuTouched: false,
  hasil: null,
};

export function QuizApp() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const introTrackedRef = useRef(false);

  useEffect(() => {
    captureUtmFromWindow();
    // Acak urutan opsi di sisi klien agar tidak terjadi hydration mismatch (FR-03)
    dispatch({ type: 'SET_SOAL', soal: acakOpsiSoal(DAFTAR_SOAL) });

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (state.tahap === 'intro' && !introTrackedRef.current) {
      introTrackedRef.current = true;
      trackViewContent();
    }
  }, [state.tahap]);

  const clearPendingTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleStart = () => {
    clearPendingTimer();
    trackMulaiKuis();
    dispatch({ type: 'MULAI' });
  };

  const handleSelectOption = (gaya: GayaBelajar) => {
    clearPendingTimer();
    const indeksSaatIni = state.indeksSoal;
    dispatch({ type: 'PILIH_JAWABAN', indeks: indeksSaatIni, gaya });
    timerRef.current = setTimeout(() => {
      dispatch({ type: 'LANJUT_SETELAH_PILIH', dariIndeks: indeksSaatIni });
    }, 300);
  };

  const handleBack = () => {
    clearPendingTimer();
    dispatch({ type: 'KEMBALI' });
  };

  const handleSubmitForm = () => {
    dispatch({ type: 'TOUCH_SEMUA' });
    const namaBersih = normalisasiNama(state.nama);
    const emailBersih = normalisasiEmail(state.email);

    if (
      validasiNama(namaBersih) ||
      validasiEmail(emailBersih) ||
      validasiPersetujuan(state.setuju)
    ) {
      return;
    }

    const daftarJawaban: GayaBelajar[] = [];
    for (let i = 0; i < 8; i += 1) {
      const jawab = state.jawaban[i];
      if (!jawab) return;
      daftarJawaban.push(jawab);
    }

    const hasil = hitungHasil(daftarJawaban);
    trackLeadOnce();
    dispatch({
      type: 'TAMPILKAN_HASIL',
      nama: namaBersih,
      email: emailBersih,
      hasil,
    });
    trackCompleteRegistrationOnce(hasil.dominan);
  };

  const handleRetake = () => {
    clearPendingTimer();
    introTrackedRef.current = false;
    dispatch({ type: 'ULANGI', soalBaru: acakOpsiSoal(DAFTAR_SOAL) });
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto min-h-screen w-full max-w-[480px] px-5 py-6">
        {state.tahap === 'intro' && <QuizIntro onStart={handleStart} />}
        {state.tahap === 'soal' && state.soal[state.indeksSoal] && (
          <QuizQuestion
            soal={state.soal[state.indeksSoal]}
            index={state.indeksSoal}
            total={state.soal.length}
            jawabanTerpilih={state.jawaban[state.indeksSoal]}
            onSelect={handleSelectOption}
            onBack={handleBack}
          />
        )}
        {state.tahap === 'formulir' && (
          <QuizForm
            nama={state.nama}
            email={state.email}
            setuju={state.setuju}
            namaTouched={state.namaTouched}
            emailTouched={state.emailTouched}
            setujuTouched={state.setujuTouched}
            onNamaChange={(value) => dispatch({ type: 'UBAH_NAMA', value })}
            onEmailChange={(value) => dispatch({ type: 'UBAH_EMAIL', value })}
            onSetujuChange={(value) => dispatch({ type: 'UBAH_SETUJU', value })}
            onNamaBlur={() => dispatch({ type: 'TOUCH_NAMA' })}
            onEmailBlur={() => dispatch({ type: 'TOUCH_EMAIL' })}
            onSubmit={handleSubmitForm}
            onBack={handleBack}
          />
        )}
        {state.tahap === 'hasil' && state.hasil && (
          <QuizResult
            nama={normalisasiNama(state.nama)}
            hasil={state.hasil}
            onRetake={handleRetake}
          />
        )}
      </div>
    </main>
  );
}
