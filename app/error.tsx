'use client';

import { useEffect } from 'react';
import { portfolioData } from '@/lib/data';

// Shown instead of a blank page if something breaks
export default function ErrorScreen({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center gap-[16px] px-[24px] text-center"
      style={{ background: 'linear-gradient(to bottom, #E6E9FA 0%, #F6F6F8 55%, #F9F9FB 100%)' }}
    >
      <h1 className="text-[24px] font-semibold text-sky-800" style={{ fontFamily: 'var(--font-heading)' }}>
        Something went wrong
      </h1>
      <p className="text-[16px] text-gray-600" style={{ fontFamily: 'var(--font-inter)' }}>
        Sorry about that. Trying again usually helps.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-[16px] px-[32px] py-[12px] rounded-[6px] text-[16px] font-medium text-white bg-slate-700 cursor-pointer"
        style={{ fontFamily: 'var(--font-inter)' }}
      >
        Try again
      </button>
      <a
        href={portfolioData.social.email.url}
        className="p-[12px] text-[14px] text-gray-600 underline"
        style={{ fontFamily: 'var(--font-inter)' }}
      >
        Email me
      </a>
    </main>
  );
}
