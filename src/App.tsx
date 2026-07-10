/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Logos from './components/Logos';
import WhySubscription from './components/WhySubscription';
import ConvertsSection from './components/ConvertsSection';
import AboutDrew from './components/AboutDrew';
import WhyTrustMe from './components/WhyTrustMe';
import Pricing from './components/Pricing';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Comparison from './components/Comparison';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import FooterCTA from './components/FooterCTA';
import Footer from './components/Footer';

import { PricingPlan } from './types';
import drewPortrait from './assets/images/drew_portrait_uploaded_1783694652630.jpg';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

  // Smooth scroll handler
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Offsets sticky header height
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // When a user selects a subscription tier
  const handleSelectPlan = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    handleScrollTo('contact');
  };

  return (
    <div className="min-h-screen bg-[#d2e5be] text-black selection:bg-black selection:text-white flex flex-col">
      {/* 1. Header Navigation */}
      <Header onScrollTo={handleScrollTo} />
      
      <main className="flex-grow">
        {/* 2. Hero Section */}
        <Hero onScrollTo={handleScrollTo} portraitPath={drewPortrait} />
        
        {/* 3. Partner Logos (Social Proof) */}
        <Logos />
        
        {/* 4. Why Copywriting Subscription */}
        <WhySubscription />
        
        {/* 5. Copy That Converts Like Crazy */}
        <ConvertsSection onScrollTo={handleScrollTo} />
        
        {/* 6. Who The Heck Is Drew? */}
        <AboutDrew onScrollTo={handleScrollTo} portraitPath={drewPortrait} />
        
        {/* 7. 3 Reasons Why Finance Trust Drew */}
        <WhyTrustMe onScrollTo={handleScrollTo} />
        
        {/* 8. Copywriting Subscriptions Pricing Cards */}
        <Pricing onSelectPlan={handleSelectPlan} />
        
        {/* 9. Cloud-Style Features & Workflow */}
        <HowItWorks />
        
        {/* 10. Past Clients Testimonials */}
        <Testimonials />
        
        {/* 11. Comparison Table Matrix */}
        <Comparison onScrollTo={handleScrollTo} />
        
        {/* 12. Expandable FAQ Accordion */}
        <FAQ />
        
        {/* 13. Send Me A Message (Intake Form) */}
        <ContactForm selectedPlan={selectedPlan} portraitPath={drewPortrait} />
        
        {/* 14. Pre-Footer Benefit Checklist CTA */}
        <FooterCTA onScrollTo={handleScrollTo} />
      </main>
      
      {/* 15. Footnotes & Copyrights & Connections */}
      <Footer onScrollTo={handleScrollTo} />
    </div>
  );
}
