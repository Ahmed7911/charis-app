import React from 'react';
import { SampleCurationCard } from './SampleCurationCard';
import { AccentButton } from './AccentButton';

interface SampleCurationItem {
  img: string;
  title: string;
  price: number;
}

const samplesData: SampleCurationItem[] = [
  {
    img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop',
    title: 'Bespoke Leather Watch Roll',
    price: 150,
  },
  {
    img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=600&auto=format&fit=crop',
    title: 'Artisanal Crystal Decanter',
    price: 200,
  },
  {
    img: 'https://images.unsplash.com/photo-1606760227091-3dd850d97f1d?q=80&w=600&auto=format&fit=crop',
    title: 'Limited-Edition Silk Scarf',
    price: 300,
  },
];

export const SampleCurations: React.FC = () => {
  return (
    <div className="bg-charis-cream-card/80 backdrop-blur-md border border-charis-gold/25 rounded-3xl p-6 sm:p-8 shadow-xl shadow-charis-wine/5 space-y-6">
      {/* Header Badge */}
      <div className="text-center pb-2 border-b border-charis-gold/15">
        <h2 className="text-2xl font-serif text-charis-wine tracking-tight">
          Sample Curations
        </h2>
        <span className="text-xs font-sans uppercase tracking-widest text-charis-gold-dark font-medium">
          Handpicked AI Recommendations
        </span>
      </div>

      {/* Grid of Curated Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {samplesData.map((item, index) => (
          <SampleCurationCard
            key={index}
            variant="plain"
            className="flex flex-col justify-between h-full group"
          >
            {/* Image Container with Price Pill overlay */}
            <div className="relative overflow-hidden rounded-xl mb-3 aspect-square">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2 right-2 bg-charis-cream/90 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-xs font-sans font-semibold text-charis-wine border border-charis-gold/20 shadow-sm">
                ${item.price}
              </span>
            </div>

            {/* Content Details */}
            <div className="space-y-3 flex-grow flex flex-col justify-between">
              <h3 className="text-xs font-serif font-medium text-charis-wine line-clamp-2 min-h-[2rem]">
                {item.title}
              </h3>

              <AccentButton
                variant="gold"
                onClick={() => console.log(`View Details for ${item.title}`)}
                className="w-full !py-1.5 !px-3 text-xs"
              >
                View Details
              </AccentButton>
            </div>
          </SampleCurationCard>
        ))}
      </div>
    </div>
  );
};