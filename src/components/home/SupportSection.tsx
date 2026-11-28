import React, { useState } from 'react';
import { Check, Coffee, Copy, Heart } from 'lucide-react';
import { SUPPORT_QR_IMAGE_PATH, SUPPORT_UPI_ID } from '../../config/support';

export const SupportSection: React.FC = () => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopyUpiId = async () => {
    if (!navigator.clipboard?.writeText) {
      console.error('Clipboard access is unavailable in this browser.');
      setCopyStatus('error');
      return;
    }

    try {
      await navigator.clipboard.writeText(SUPPORT_UPI_ID);
      setCopyStatus('copied');
    } catch (error) {
      console.error('Unable to copy the StudyZone UPI ID.', error);
      setCopyStatus('error');
    }
  };

  const scrollToPayment = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById('support-payment')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  return (
    <section
      id="support-studyzone"
      aria-labelledby="support-studyzone-title"
      className="scroll-mt-24"
    >
      <div className="grid gap-8 rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-10">
        <div className="max-w-xl space-y-4">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
            <Coffee className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Support StudyZone
            </p>
            <h2
              id="support-studyzone-title"
              className="font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Help us keep StudyZone growing.
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              StudyZone is built to make learning easier for every student. If you&apos;ve found it
              useful, consider supporting our work. Every contribution helps us maintain, improve,
              and keep StudyZone accessible to everyone.
            </p>
          </div>
          <a
            href="#support-payment"
            onClick={scrollToPayment}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Heart className="h-4 w-4" aria-hidden="true" />
            Support Us
          </a>
          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            <Heart className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
            Every contribution is appreciated.
          </p>
          <p className="text-xs font-medium text-slate-600">
            StudyZone will always remain free for everyone.
          </p>
        </div>

        <section
          id="support-payment"
          aria-labelledby="support-payment-title"
          className="flex scroll-mt-24 flex-col items-center rounded-xl border border-slate-200 bg-slate-50/80 p-5 text-center sm:p-6"
        >
          <h3 id="support-payment-title" className="text-sm font-semibold text-slate-900">
            Scan to contribute
          </h3>
          <p className="mt-1 text-xs text-slate-500">Use any UPI app to scan the QR code.</p>
          <img
            src={SUPPORT_QR_IMAGE_PATH}
            alt="StudyZone UPI payment QR code"
            className="mt-4 h-auto max-h-80 w-full max-w-[220px] rounded-lg border border-slate-200 bg-white object-contain"
          />
          <div className="mt-4 w-full max-w-sm">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Or use UPI ID
            </p>
            <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
              <span className="min-w-0 break-all text-left font-mono text-xs text-slate-700">
                {SUPPORT_UPI_ID}
              </span>
              <button
                type="button"
                onClick={handleCopyUpiId}
                aria-label="Copy UPI ID"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
              >
                {copyStatus === 'copied' ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copyStatus === 'copied' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p aria-live="polite" className="mt-2 min-h-4 text-xs text-slate-500">
              {copyStatus === 'copied' && 'UPI ID copied to clipboard.'}
              {copyStatus === 'error' && 'Could not copy the UPI ID. Please select and copy it.'}
            </p>
          </div>
        </section>
      </div>
    </section>
  );
};
