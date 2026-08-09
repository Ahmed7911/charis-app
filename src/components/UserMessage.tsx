import { CharisDiamondLogo2 } from './CharisAvatarLogo2';

export const UserMessage = ({ message }: { message: string }) => {
  return (
    <div className="flex items-start gap-3 my-4">
      {/* AI Logo Avatar */}
      <div className="flex-shrink-0 pt-0.5">
        <CharisDiamondLogo2 className="w-8 h-8 rounded-full shadow-sm border border-[#D4AF37]/30" />
      </div>

      {/* Message Content */}
      <div className="bg-wine/5 border border-[#2B0913]/10 text-[#ffff] p-3.5 rounded-2xl rounded-tl-none max-w-lg text-sm leading-relaxed">
        {message}
      </div>
    </div>
  );
};