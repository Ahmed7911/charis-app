import React from 'react';


export const ChattingBubble: React.FC = () => {
  return (
    <div className="w-full h-full bg-charis-wine-light rounded-2xl p-4 flex flex-col justify-center items-center">
      <div className="flex-grow flex flex-col justify-center items-center">
        <div className="text-charis-wine font-serif font-medium text-sm">
          <span className="text-charis-gold">CHARIS</span>
          <span className="text-charis-wine-dark">:</span>
        </div>
        <div className="text-charis-wine font-serif font-medium text-sm">
          <span className="text-charis-gold">CHARIS</span>
          <span className="text-charis-wine-dark">:</span>
        </div>
      </div>
    </div>
  );
};