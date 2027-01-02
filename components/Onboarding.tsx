'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ThemeId } from '@/lib/context/personalization-context';
import LineField from '@/components/motion/LineField';
import OptionArt, { type ArtName } from '@/components/motion/OptionArt';

interface OnboardingProps {
  onComplete: (theme: ThemeId) => void;
}

type Step = 'intro' | 'q1' | 'q2' | 'loading';

// Pointing at an answer gives the background a small hint of its mood
const QUESTIONS: Record<'q1' | 'q2', { title: string; options: { text: string; mood: ThemeId; art: ArtName }[] }> = {
  q1: {
    title: "First things first, what's your current mental state?",
    options: [
      { text: 'Just woke up, need coffee', mood: 'calm', art: 'coffee' },
      { text: 'In the zone, crushing tasks', mood: 'focused', art: 'zone' },
      { text: 'Open to inspiration', mood: 'vibrant', art: 'spark' },
    ],
  },
  q2: {
    title: 'Whatever we do next, how should it feel?',
    options: [
      { text: 'Smooth and calm', mood: 'calm', art: 'calm' },
      { text: 'Energetic and playful', mood: 'vibrant', art: 'vibrant' },
      { text: 'Sharp and professional', mood: 'focused', art: 'focused' },
    ],
  },
};

const LOADING_TEXT: Record<ThemeId, string> = {
  calm: 'Clearing the noise...',
  focused: 'Sharpening the details...',
  vibrant: 'Mixing colors & energy...',
};

const PICK_PAUSE = 200;
const LOADING_TIME = 2400;
const SKIP_TIME = 1300;

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState<Step>('intro');
  const [hint, setHint] = useState<ThemeId | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [loadingText, setLoadingText] = useState('');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const later = (run: () => void, ms: number) => timers.current.push(setTimeout(run, ms));

  const finish = (theme: ThemeId, text: string, ms: number) => {
    setHint(null);
    setLoadingText(text);
    setStep('loading');
    later(() => onComplete(theme), ms);
  };

  const pick = (question: 'q1' | 'q2', option: { text: string; mood: ThemeId }) => {
    if (picked) return;
    setPicked(option.text);
    later(() => {
      setPicked(null);
      setHint(null);
      if (question === 'q1') setStep('q2');
      else finish(option.mood, LOADING_TEXT[option.mood], LOADING_TIME);
    }, PICK_PAUSE);
  };

  const back = () => {
    setHint(null);
    setStep(step === 'q2' ? 'q1' : 'intro');
  };

  const question = step === 'q1' || step === 'q2' ? step : null;

  return (
    <div className="onboarding fixed inset-0 z-50 overflow-x-hidden overflow-y-auto" data-hint={hint ?? undefined}>
      <div className="fixed inset-0">
        <LineField hint={hint} />
      </div>

      <div className="relative min-h-full flex flex-col">
        <header className="flex items-center justify-between h-[72px] lg:h-[96px] px-[12px] lg:px-[44px]">
          {question ? (
            <button type="button" onClick={back} aria-label="Back" className="size-[44px] grid place-items-center rounded-full cursor-pointer hover:bg-current/8 transition-colors">
              <ArrowLeft size={20} />
            </button>
          ) : (
            <span className="size-[44px]" />
          )}
          {question && (
            <div className="flex gap-[6px]" role="img" aria-label={`Question ${question === 'q1' ? 1 : 2} of 2`}>
              {['q1', 'q2'].map((q) => (
                <span key={q} className={`h-[3px] rounded-full bg-current transition-all duration-500 ${q === question ? 'w-[36px]' : 'w-[14px] opacity-30'}`} />
              ))}
            </div>
          )}
          {step !== 'loading' ? (
            <button
              type="button"
              onClick={() => finish('calm', 'Getting things ready...', SKIP_TIME)}
              className="h-[44px] px-[12px] rounded-full text-[15px] font-medium cursor-pointer hover:bg-current/8 transition-colors"
            >
              Skip
            </button>
          ) : (
            <span className="size-[44px]" />
          )}
        </header>

        <div className="flex-1 flex flex-col items-center justify-center px-[20px] pb-[48px] lg:pb-[96px] text-center">
          {step === 'intro' && (
            <div className="flex flex-col items-center">
              <h1 className="text-[clamp(44px,8vw,104px)] leading-[1.02] font-light tracking-[-0.045em] text-balance">
                Hey there, I&apos;m Jenny.
              </h1>
              <p className="mt-[24px] max-w-[30em] text-[17px] lg:text-[20px] leading-[1.55] text-balance" style={{ fontFamily: 'var(--font-inter)' }}>
                To keep things fresh, I designed three ways to view my work. Let&apos;s find yours.
              </p>
              <button
                type="button"
                onClick={() => setStep('q1')}
                className="group bg-[#232c57] text-[#f1f2fb] mt-[40px] h-[60px] pl-[32px] pr-[26px] rounded-full inline-flex items-center gap-[14px] text-[18px] font-medium cursor-pointer"
              >
                Find my vibe
                <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-[5px]" />
              </button>
            </div>
          )}

          {question && (
            <div className="w-full max-w-[1040px] flex flex-col items-center">
              <h2 className="max-w-[18em] text-[clamp(28px,4.2vw,54px)] leading-[1.12] font-light tracking-[-0.03em] text-balance">
                {QUESTIONS[question].title}
              </h2>
              <div className="mt-[32px] lg:mt-[48px] w-full max-w-[440px] lg:max-w-[520px] grid gap-[12px] lg:gap-[14px]" onPointerLeave={() => setHint(null)}>
                {QUESTIONS[question].options.map((option) => (
                  <button
                    key={option.text}
                    type="button"
                    onClick={() => pick(question, option)}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setHint(option.mood)}
                    onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHint(option.mood)}
                    data-picked={picked === option.text}
                    className="option-card flex items-center gap-[20px] lg:gap-[24px] px-[20px] py-[16px] lg:px-[28px] lg:py-[20px] rounded-[24px] lg:rounded-[28px] text-left cursor-pointer"
                  >
                    <span className="block shrink-0 size-[44px] lg:size-[48px]">
                      <OptionArt name={option.art} />
                    </span>
                    <span className="text-[18px] lg:text-[22px] leading-[1.25] font-normal tracking-[-0.015em]">{option.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'loading' && (
            <p
              role="status"
              className="px-[28px] py-[16px] rounded-full text-[clamp(22px,3vw,36px)] font-light tracking-[-0.02em]"
            >
              {loadingText}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
