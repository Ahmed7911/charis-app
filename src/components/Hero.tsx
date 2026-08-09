import React from 'react';
import { PrimaryButton } from './PrimaryButton';
import { LuxuryCard } from './LuxuryCard';
import { Heading } from './Heading';
import { useNavigate } from 'react-router-dom';

export const Hero: React.FC = () => {
    const navigate = useNavigate();
  return (
    <section className="relative px-6 py-16 md:py-24 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 bg-wine-dark">
        {/* Left Column: Headline & Action */}
        <div className="flex-1 space-y-6 text-left">
          <Heading level="h1" variant="wine">
            Discover the Art of <br />
            <span className="italic font-light">Meaningful Gifting.</span>
          </Heading>
          
          <p className="text-charis-wine/80 text-lg md:text-xl font-sans max-w-lg leading-relaxed">
            CHARIS is your personal AI concierge, curating exquisite, bespoke gifts that tell a story.
          </p>

          <div className="pt-4">
            <PrimaryButton 
              onClick={() => navigate('/ai-conceirge')} 
              variant="wine"
            >
              Begin Your Consultation
            </PrimaryButton>
          </div>
        </div>

        {/* Right Column: Hero Visual Showcase */}
        <div className="flex-1 w-full max-w-md md:max-w-none">
          <LuxuryCard variant="gold" className="p-2 sm:p-4">
            <img
              src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop"
              alt="Luxury Gift Packaging"
              className="rounded-xl w-full h-80 object-cover shadow-md"
            />
          </LuxuryCard>
        </div>
      </section>
  )};