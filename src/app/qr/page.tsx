import type { Metadata } from 'next';
import QrContent from '@/components/qr-content';

// Opened from the NFC/QR card handed over after a job: review + payment only.
export const metadata: Metadata = {
  title: 'Thank You | Jaqilin Makeover',
  description: 'Leave a Google review or pay Jaqilin Makeover by UPI.',
  alternates: {
    canonical: '/qr',
  },
  // Post-service utility page; keep it out of search results.
  robots: { index: false, follow: false },
};

export default function QrPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 pt-10 pb-28 md:pb-10">
      <QrContent />
    </main>
  );
}
