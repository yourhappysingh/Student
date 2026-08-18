import React from 'react';
import { AlertCircle, ExternalLink, ShieldAlert } from 'lucide-react';

interface DisclaimerBoxProps {
  type?: 'visa' | 'finance' | 'general';
  customText?: string;
  govUkUrl?: string;
}

export const DisclaimerBox: React.FC<DisclaimerBoxProps> = ({
  type = 'visa',
  customText,
  govUkUrl = 'https://www.gov.uk/student-visa'
}) => {
  return (
    <div 
      id="platform-disclaimer-box"
      className="p-4 my-4 rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] text-[#2D2926] text-xs leading-relaxed flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs"
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-[#2D2926] mb-0.5">
            {type === 'visa' 
              ? 'Official Immigration & Legal Disclaimer' 
              : type === 'finance'
              ? 'Financial & Currency Information Notice'
              : 'Informational Planning Notice'}
          </p>
          <p className="text-[#706C61]">
            {customText || (
              type === 'visa'
                ? 'Immigration rules and visa fees change periodically. UK Student Journey provides educational and procedural guidance for Indian students. This is not a substitute for official UK Visas and Immigration (UKVI) guidance or regulated OISC immigration advice.'
                : 'Tuition fees, maintenance living costs, and foreign exchange rates fluctuate. Always cross-verify exact requirements directly with your UK university sponsor and authorized financial institutions.'
            )}
          </p>
        </div>
      </div>
      {govUkUrl && (
        <a
          href={govUkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E5E2D9] hover:bg-[#D9C5B2] text-[#2D2926] font-medium shrink-0 transition-colors shadow-2xs text-xs"
        >
          Verify on GOV.UK <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
};
