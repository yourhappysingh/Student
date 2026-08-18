import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';

interface OfficialSourceBadgeProps {
  name: string;
  url: string;
  lastChecked?: string;
  className?: string;
}

export const OfficialSourceBadge: React.FC<OfficialSourceBadgeProps> = ({
  name,
  url,
  lastChecked = 'February 2025',
  className = ''
}) => {
  return (
    <div 
      id={`source-badge-${name.replace(/\s+/g, '-').toLowerCase()}`}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E9F0E6] border border-[#CDE0C8] text-[#2D2926] text-xs font-medium ${className}`}
    >
      <ShieldCheck className="w-4 h-4 text-[#4A6741] shrink-0" />
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[#706C61]">Official Source:</span>
        <span className="font-semibold text-[#4A6741]">{name}</span>
        <span className="text-[#8C867A] text-[11px]">• Verified: {lastChecked}</span>
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-0.5 text-[#4A6741] hover:text-[#3D5535] underline font-semibold ml-1 shrink-0"
        title="Open official GOV.UK / UK Authority Source"
      >
        Verify <ExternalLink className="w-3 h-3" />
      </a>
    </div>
  );
};
