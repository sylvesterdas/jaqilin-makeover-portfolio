import type { Metadata } from 'next';
import QrContent from '@/components/qr-content';

// URL written to the card's NFC chip. Same review + UPI page as /qr for now;
// kept as its own route so the tap experience can diverge later without
// reprogramming chips.
export const metadata: Metadata = {
  title: 'Thank You | Jaqilin Makeover',
  description: 'Leave a Google review or pay Jaqilin Makeover by UPI.',
  alternates: {
    canonical: '/nfc',
  },
  robots: { index: false, follow: false },
};

export default function NfcPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 pt-10 pb-28 md:pb-10">
      <QrContent />
    </main>
  );
}
