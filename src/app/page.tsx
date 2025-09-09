'use client';

import { useState } from 'react';
import Header from '@/components/landing/header';
import Challenges from '@/components/landing/challenges';
import Solution from '@/components/landing/solution';
import InvestmentCta from '@/components/landing/investment-cta';
import ThankYou from '@/components/landing/thank-you';
import Footer from '@/components/landing/footer';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  const [showThankYou, setShowThankYou] = useState(false);

  return (
    <div className="bg-gray-50 text-gray-800">
      <Header />
      <main className="container mx-auto px-6 py-16 md:py-24">
        <Challenges />
        <Solution />
        <InvestmentCta onFormSubmit={() => setShowThankYou(true)} />
        {showThankYou && <ThankYou />}
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
