import { useState } from 'react';

interface StickerProps {
  className?: string;
}

export function TreeSticker({ className = '' }: StickerProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'fallback'>('loading');

  return (
    <span
      className={`inline-flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      {status !== 'fallback' && (
        <img
          src="/assets/sticker-tree.png"
          alt=""
          referrerPolicy="no-referrer"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('fallback')}
          className={`w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(62,18,22,0.18)] transition-opacity duration-150 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0 absolute pointer-events-none'
          }`}
        />
      )}

      {status === 'fallback' && (
        <svg
          viewBox="0 0 120 144"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_6px_10px_rgba(62,18,22,0.18)]"
        >
          {/* Die-cut cream paper silhouette */}
          <path
            d="M60 5L65.5 18.5L78 21L68 29L74 44L84 48L77 56L95 79L85 83L106 112L94 116L109 131H72V139H48V131H11L26 116L14 112L35 83L25 79L43 56L36 48L46 44L52 29L42 21L54.5 18.5L60 5Z"
            fill="#FFFDF9"
            stroke="#E5D8C7"
            strokeWidth="1.5"
          />
          {/* Trunk */}
          <rect x="52" y="121" width="16" height="14" rx="2" fill="#5D3A28" />
          {/* Tree foliage tiers */}
          <path d="M60 66L100 124H20L60 66Z" fill="#1E4631" />
          <path d="M60 44L90 92H30L60 44Z" fill="#25553B" />
          <path d="M60 25L80 62H40L60 25Z" fill="#2E6446" />
          {/* Soft pine highlights */}
          <path d="M60 25L71 62H60V25Z" fill="#377351" opacity="0.55" />
          <path d="M60 44L76 92H60V44Z" fill="#2E6446" opacity="0.45" />
          {/* Delicate gold garland curves */}
          <path
            d="M45 53C55 58 67 56 75 51"
            stroke="#D8B36A"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="2 3"
          />
          <path
            d="M36 82C51 89 69 87 83 78"
            stroke="#D8B36A"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="2 3"
          />
          <path
            d="M28 112C48 120 73 118 92 108"
            stroke="#D8B36A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="2 3.5"
          />
          {/* Crimson & vintage gold ornaments */}
          <circle cx="54" cy="48" r="4" fill="#8E1922" />
          <circle cx="52.8" cy="46.8" r="1.2" fill="#E89FA4" opacity="0.7" />
          <circle cx="67" cy="57" r="3.6" fill="#D5A64E" />
          <circle cx="48" cy="74" r="4.5" fill="#D5A64E" />
          <circle cx="64" cy="79" r="4.8" fill="#8E1922" />
          <circle cx="62.6" cy="77.5" r="1.4" fill="#E89FA4" opacity="0.7" />
          <circle cx="75" cy="88" r="3.8" fill="#A6212C" />
          <circle cx="40" cy="105" r="5" fill="#8E1922" />
          <circle cx="38.5" cy="103.5" r="1.5" fill="#E89FA4" opacity="0.7" />
          <circle cx="59" cy="102" r="4.5" fill="#D5A64E" />
          <circle cx="77" cy="110" r="5" fill="#8E1922" />
          <circle cx="75.5" cy="108.5" r="1.5" fill="#E89FA4" opacity="0.7" />
          <circle cx="50" cy="117" r="3.6" fill="#A6212C" />
          <circle cx="66" cy="117" r="3.8" fill="#D5A64E" />
          {/* Golden star topper */}
          <path
            d="M60 11L62.6 17.5L69.5 18L64.2 22.4L65.9 29L60 25.3L54.1 29L55.8 22.4L50.5 18L57.4 17.5L60 11Z"
            fill="#D9A84E"
            stroke="#A57726"
            strokeWidth="0.8"
          />
        </svg>
      )}
    </span>
  );
}

interface PinStickerProps {
  position?: 'left' | 'right' | 'center';
  className?: string;
}

export function PinSticker({ position = 'left', className = '' }: PinStickerProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'fallback'>('loading');

  const rotationClass =
    position === 'left'
      ? '-rotate-12'
      : position === 'right'
        ? 'rotate-12 scale-x-[-1]'
        : 'rotate-0';

  return (
    <span
      className={`pointer-events-none select-none inline-flex items-center justify-center ${rotationClass} ${className}`}
      aria-hidden="true"
    >
      {status !== 'fallback' && (
        <img
          src="/assets/sticker-pin.png"
          alt=""
          referrerPolicy="no-referrer"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('fallback')}
          className={`w-full h-full object-contain drop-shadow-[0_4px_6px_rgba(45,10,14,0.28)] transition-opacity duration-150 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0 absolute'
          }`}
        />
      )}

      {status === 'fallback' && (
        <svg
          viewBox="0 0 64 68"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Soft shadow on paper */}
          <ellipse cx="29" cy="55" rx="14" ry="5.5" fill="#3D161A" opacity="0.18" />
          {/* Steel pin needle */}
          <path
            d="M27.5 47L24 61.5L29.5 48.5Z"
            fill="url(#pinNeedle)"
          />
          {/* Base translucent ruby flange */}
          <ellipse cx="28" cy="43" rx="14.5" ry="9.5" fill="url(#pinBase)" />
          <ellipse
            cx="28"
            cy="42"
            rx="12"
            ry="7"
            fill="#9E1923"
            opacity="0.72"
          />
          {/* Glossy stem */}
          <path
            d="M24 22L36.5 25L32.5 42C30.5 43.5 25.5 43 23.5 40.5L24 22Z"
            fill="url(#pinStem)"
          />
          {/* Top ruby cap */}
          <ellipse cx="32.5" cy="19.5" rx="11.5" ry="6.8" fill="url(#pinCap)" />
          {/* Specular highlights */}
          <ellipse
            cx="29.5"
            cy="17.8"
            rx="5.5"
            ry="2.2"
            fill="#FFD4D8"
            opacity="0.5"
          />
          <path
            d="M19.5 41C21.5 38.5 25 37.8 27.5 38.2"
            stroke="#FFCAD0"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.55"
          />
          <defs>
            <linearGradient id="pinNeedle" x1="25" y1="47" x2="29" y2="61" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8E949B" />
              <stop offset="0.5" stopColor="#D6DCE2" />
              <stop offset="1" stopColor="#60676E" />
            </linearGradient>
            <radialGradient id="pinBase" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(25 39) rotate(28) scale(18 12)">
              <stop stopColor="#B8222E" />
              <stop offset="0.65" stopColor="#7A111A" />
              <stop offset="1" stopColor="#4A070D" />
            </radialGradient>
            <linearGradient id="pinStem" x1="23" y1="26" x2="36" y2="38" gradientUnits="userSpaceOnUse">
              <stop stopColor="#640B13" />
              <stop offset="0.45" stopColor="#B0202C" />
              <stop offset="1" stopColor="#52080E" />
            </linearGradient>
            <radialGradient id="pinCap" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(29 17) rotate(18) scale(14 8)">
              <stop stopColor="#C92A37" />
              <stop offset="0.6" stopColor="#84121C" />
              <stop offset="1" stopColor="#4F090F" />
            </radialGradient>
          </defs>
        </svg>
      )}
    </span>
  );
}

interface ExclamationStickerProps {
  className?: string;
}

export function ExclamationSticker({ className = '' }: ExclamationStickerProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'fallback'>('loading');

  return (
    <span
      className={`group/priority relative inline-flex items-center justify-center align-middle shrink-0 ${className}`}
      title="Очень хочу!"
      tabIndex={0}
      aria-label="Очень хочу!"
    >
      {status !== 'fallback' && (
        <img
          src="/assets/sticker-exclamation.png"
          alt="Очень хочу!"
          referrerPolicy="no-referrer"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('fallback')}
          className={`w-5 h-7 object-contain drop-shadow-[0_2px_3px_rgba(60,15,20,0.2)] transition-transform duration-150 group-hover/priority:scale-110 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0 absolute pointer-events-none'
          }`}
        />
      )}

      {status === 'fallback' && (
        <svg
          viewBox="0 0 28 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[18px] h-[26px] drop-shadow-[0_1.5px_2.5px_rgba(60,15,20,0.22)] transition-transform duration-150 group-hover/priority:scale-110"
          aria-hidden="true"
        >
          {/* Torn paper white cutout shape */}
          <path
            d="M4 2.5L24.5 2L22 25.5L23.5 34.5L13.5 38.5L4.5 34L6.2 25L4 2.5Z"
            fill="#FFFDF9"
            stroke="#DFD3C3"
            strokeWidth="1"
          />
          {/* Deep red exclamation stroke */}
          <path d="M8.5 6.5L19.8 6.2L17.2 24.2H10.8L8.5 6.5Z" fill="#9B1822" />
          {/* Geometric cut dot */}
          <path d="M13.8 27.6L18.4 30.8L16.5 35.2H11L9.4 30.8L13.8 27.6Z" fill="#9B1822" />
        </svg>
      )}

      {/* Subtle editorial tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 whitespace-nowrap rounded-sm bg-ink-900 px-2.5 py-1 text-[11px] font-medium tracking-wide text-paper-50 opacity-0 shadow-md transition-opacity duration-150 group-hover/priority:opacity-100 group-focus-visible/priority:opacity-100 z-20"
      >
        Очень хочу!
      </span>
    </span>
  );
}
