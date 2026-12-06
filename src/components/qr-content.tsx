'use client';

import { useState } from 'react';
import { Check, Copy, IndianRupee, Star } from 'lucide-react';
import { useLocale } from '@/components/locale-provider';
import { isMalayalam } from '@/lib/locale';
import { event } from '@/lib/events';
import { GOOGLE_REVIEW_URL, UPI_ID, getUpiPaymentUrl } from '@/lib/contact-links';

export default function QrContent() {
  const { locale, setLocale } = useLocale();
  const inMalayalam = isMalayalam(locale);
  const [copied, setCopied] = useState(false);

  const track = (action: string) =>
    event({ action, category: 'post_service', label: 'qr_card', placement: 'qr_card', locale });

  // Fallback for when the UPI link doesn't open an app (desktop, some iPhones)
  // or the app refuses link payments: paste the ID into any UPI app instead.
  const copyUpiId = async () => {
    track('copy_upi_id');
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the ID is still shown on screen to type manually.
    }
  };

  return (
    <div className="w-full max-w-sm text-center">
      {/* Malayalam by default; the choice is remembered site-wide via LocaleProvider. */}
      <div
        role="group"
        aria-label="Language"
        className="mb-6 inline-flex rounded-full border border-border bg-card/60 p-1 text-sm"
      >
        {([
          ['ml-IN', 'മലയാളം'],
          ['en-IN', 'English'],
        ] as const).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={locale === value}
            onClick={() => {
              setLocale(value);
              event({ action: 'switch_language', category: 'post_service', label: value, placement: 'qr_card' });
            }}
            className={`rounded-full px-4 py-1.5 font-medium transition-colors ${
              locale === value ? 'bg-primary text-primary-foreground' : 'text-foreground/70'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="font-headline text-lg text-primary">Jaqilin Makeover</p>
      <h1 className="mt-2 font-headline text-2xl sm:text-3xl text-foreground">
        {inMalayalam ? 'നന്ദി! 🙏' : 'Thank you! 🙏'}
      </h1>
      <p className="mt-2 text-sm sm:text-base text-foreground/80">
        {inMalayalam
          ? 'മേക്കപ്പ് ഇഷ്ടപ്പെട്ടെങ്കിൽ ഒരു റിവ്യൂ ഇടാമോ?'
          : 'If you liked the makeup, please leave a review.'}
      </p>

      <div className="mt-8 flex flex-col gap-4">
        <a
          href={GOOGLE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('click_google_review')}
          className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-sm transition-transform active:scale-95"
        >
          <Star className="h-5 w-5 fill-current" />
          {inMalayalam ? 'Google-ൽ റിവ്യൂ ഇടാം' : 'Review on Google'}
        </a>

        <a
          href={getUpiPaymentUrl()}
          onClick={() => track('click_upi_pay')}
          className="flex items-center justify-center gap-2 rounded-full border-2 border-primary bg-card px-6 py-4 text-base font-semibold text-foreground shadow-sm transition-transform active:scale-95"
        >
          <IndianRupee className="h-5 w-5 text-primary" />
          {inMalayalam ? 'UPI വഴി പണം അടയ്ക്കാം' : 'Pay with UPI'}
        </a>
      </div>

      <div className="mt-6 rounded-xl border border-border bg-card/60 p-4 text-sm">
        <p className="text-foreground/70">UPI ID (GPay / PhonePe / Paytm)</p>
        <button
          type="button"
          onClick={copyUpiId}
          className="mt-2 inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-base font-semibold text-foreground hover:bg-primary/10"
          aria-label={inMalayalam ? 'UPI ID കോപ്പി ചെയ്യുക' : 'Copy UPI ID'}
        >
          {UPI_ID}
          {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4 text-primary" />}
        </button>
        <p className="mt-1 text-xs text-foreground/60">
          {copied
            ? inMalayalam ? 'കോപ്പി ചെയ്തു' : 'Copied'
            : inMalayalam ? 'കോപ്പി ചെയ്യാൻ ടാപ്പ് ചെയ്യൂ' : 'Tap to copy'}
        </p>
      </div>
    </div>
  );
}
