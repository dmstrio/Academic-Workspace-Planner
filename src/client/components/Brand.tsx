import React from 'react';

export const Brand: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-2xl bg-[#fae6ee] text-[#b34e77] flex items-center justify-center shadow-xs flex-shrink-0">
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 7.5c-1.7-2.2-5.1-.6-4.2 2.1.5 1.5 2.5 2.8 4.2 4 1.7-1.2 3.7-2.5 4.2-4 .9-2.7-2.5-4.3-4.2-2.1Z" />
          <path d="M3.5 5.5C6.7 4 9.4 4.5 12 6c2.6-1.5 5.3-2 8.5-.5v14c-3.2-1.5-5.9-1-8.5.5-2.6-1.5-5.3-2-8.5-.5v-14Z" />
        </svg>
      </div>
      {!compact && (
        <div>
          <div className="font-extrabold text-[16px] tracking-tight text-[#433343]">
            Aulia's academy <span className="text-[#d8759b]">♡</span>
          </div>
          <div className="text-[11px] text-[#8f7d8a] font-medium tracking-tight">
            your academic sanctuary
          </div>
        </div>
      )}
    </div>
  );
};
