import React from 'react';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { SampleCurations } from './components/SampleCurations';

export const LandingPage: React.FC = () => {
  return (
    <div className="bg-charis-plain-light min-h-screen text-charis-wine">
      
      {/* 1. Hero Section */}
      <section className="relative px-6 py-12 md:py-20 max-w-7xl mx-auto">
        <Hero />
      </section>

      {/* Subtle Section Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="border-t border-charis-gold/15" />
      </div>

      {/* 2. Side-by-Side Layout: Experience & Sample Curations */}
      <section className="relative px-6 py-16 md:py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: The CHARIS Experience (60% width on Desktop) */}
          <div className="lg:col-span-7 space-y-6">
            <Experience />
          </div>

          {/* Right Column: Sample Curations Preview (40% width on Desktop) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <SampleCurations />
          </div>

        </div>
      </section>

    </div>
  );
};