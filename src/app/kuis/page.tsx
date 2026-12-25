import type { Metadata } from 'next';
import { QuizApp } from '@/components/quiz/QuizApp';

export const metadata: Metadata = {
  title: 'Kuis Gaya Belajar — BelajarPas',
  description:
    'Jawab 8 soal singkat (±2 menit) untuk mengetahui gaya belajarmu: Visual, Auditori, atau Kinestetik beserta 4 tips praktis.',
};

export default function QuizPage() {
  return <QuizApp />;
}
