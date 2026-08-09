import React from 'react';
import { NormalCard } from './NormalCard';

interface ExperienceItem {
  img: string;
  title: string;
  description: string;
}

const experienceData: ExperienceItem[] = [
  {
    img: 'https://api.iconify.design/lucide:messages-square.svg?color=%233d0c1a',
    title: 'Conversational Insight',
    description: 'Share your story; our AI understands relationship, sentiment, and occasion.',
  },
  {
    img: 'https://api.iconify.design/lucide:gift.svg?color=%233d0c1a',
    title: 'Curated Selection',
    description: 'Forget endless browsing. Receive 3–5 handpicked luxury recommendations.',
  },
  {
    img: 'https://api.iconify.design/lucide:moon-star.svg?color=%233d0c1a',
    title: 'Emotional Resonance',
    description: 'Every gift includes an AI-crafted message explaining its symbolic meaning.',
  },
];

export const Experience: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Section Title */}
      <div>
        <h2 className="text-3xl sm:text-4xl font-serif text-charis-wine tracking-tight">
          The CHARIS Experience
        </h2>
        <p className="text-charis-wine/70 text-sm mt-2 font-sans">
          Curated intelligence meets luxury gifting in three simple steps.
        </p>
      </div>

      {/* Feature Cards Stack */}
      <div className="space-y-4">
        {experienceData.map((item, index) => (
          <NormalCard
            key={index}
            variant="plain-border"
            className="p-6 transition-all duration-300 hover:shadow-md"
          >
            <div className="flex items-start space-x-5">
              <div className="p-3 rounded-xl bg-charis-cream-card border border-charis-gold/20 flex-shrink-0">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-7 h-7 object-contain"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-serif font-medium text-charis-wine">
                  {item.title}
                </h3>
                <p className="text-charis-wine/80 text-sm leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            </div>
          </NormalCard>
        ))}
      </div>
    </div>
  );
};