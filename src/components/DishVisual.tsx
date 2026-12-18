import { useState } from 'react';
import type { FoodCategory } from '../types/menu';

interface DishVisualProps {
  image?: string;
  alt: string;
  variant: FoodCategory extends infer C ? (C extends 'burgers' ? 'burger' : C extends 'sandwiches' ? 'sandwich' : C extends 'drinks' ? 'drink' : C extends 'desserts' ? 'dessert' : C) : never;
  title?: string;
  tastingNotes?: string[];
  className?: string;
  imgClassName?: string;
}

function CulinaryLineArt({ variant }: { variant: DishVisualProps['variant'] }) {
  const stroke = '#D8C3A5';
  const accent = '#B65335';

  switch (variant) {
    case 'burger':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28" fill="none" aria-hidden="true">
          <path d="M40 52C40 28 140 28 140 52H40Z" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="70" cy="39" r="2" fill={stroke} />
          <circle cx="92" cy="35" r="2" fill={stroke} />
          <circle cx="114" cy="40" r="2" fill={stroke} />
          <path d="M35 61C45 55 58 67 70 61C82 55 96 67 110 61C124 55 136 67 145 61" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <rect x="38" y="69" width="104" height="12" rx="6" stroke={stroke} strokeWidth="2.5" />
          <path d="M44 88H136C136 96 128 100 116 100H64C52 100 44 96 44 88Z" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'pizza':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28" fill="none" aria-hidden="true">
          <circle cx="90" cy="60" r="46" stroke={stroke} strokeWidth="2.5" />
          <circle cx="90" cy="60" r="37" stroke={accent} strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="90" y1="14" x2="90" y2="106" stroke={stroke} strokeWidth="1.5" opacity="0.55" />
          <line x1="44" y1="60" x2="136" y2="60" stroke={stroke} strokeWidth="1.5" opacity="0.55" />
          <circle cx="73" cy="42" r="5" fill={accent} />
          <circle cx="108" cy="46" r="5" fill={accent} />
          <circle cx="74" cy="76" r="5" fill={accent} />
          <circle cx="105" cy="75" r="5" fill={accent} />
          <circle cx="90" cy="60" r="4" fill={stroke} />
        </svg>
      );
    case 'sandwich':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28" fill="none" aria-hidden="true">
          <path d="M42 86L90 22L138 86H42Z" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M56 86L90 40L124 86" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
          <path d="M50 74H130" stroke={stroke} strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="78" cy="62" r="3" fill={stroke} />
          <circle cx="102" cy="64" r="3" fill={accent} />
        </svg>
      );
    case 'pasta':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28" fill="none" aria-hidden="true">
          <path d="M36 62H144C144 88 120 102 90 102C60 102 36 88 36 62Z" stroke={stroke} strokeWidth="2.5" />
          <path d="M52 54C56 36 74 36 78 52C82 36 100 36 104 52C108 36 126 36 130 54" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M74 28C74 20 82 20 82 14" stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <path d="M98 28C98 20 106 20 106 14" stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        </svg>
      );
    case 'drink':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28" fill="none" aria-hidden="true">
          <path d="M62 28H118L110 100H70L62 28Z" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="65" y1="54" x2="115" y2="54" stroke={accent} strokeWidth="2.5" />
          <circle cx="116" cy="28" r="12" stroke={accent} strokeWidth="2.5" />
          <rect x="78" y="64" width="16" height="16" rx="2" stroke={stroke} strokeWidth="2" opacity="0.7" transform="rotate(-12 86 72)" />
        </svg>
      );
    case 'dessert':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28" fill="none" aria-hidden="true">
          <path d="M40 94H140" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M54 94V58C54 44 126 44 126 58V94" stroke={stroke} strokeWidth="2.5" />
          <path d="M54 64C64 74 74 58 84 68C94 78 104 60 114 70C120 75 123 70 126 64" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="90" cy="36" r="11" stroke={stroke} strokeWidth="2.5" />
          <circle cx="90" cy="36" r="3" fill={accent} />
        </svg>
      );
  }
}

export function DishVisual({
  image,
  alt,
  variant,
  title,
  tastingNotes,
  className = '',
  imgClassName = '',
}: DishVisualProps) {
  const [failed, setFailed] = useState(false);

  if (image && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#2B1E17] ${className}`}>
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden flex flex-col items-center justify-center p-5 text-center select-none ${className}`}
      style={{
        background:
          'radial-gradient(circle at 30% 25%, rgba(182, 83, 53, 0.28), transparent 58%), radial-gradient(circle at 80% 80%, rgba(216, 195, 165, 0.16), transparent 52%), linear-gradient(155deg, #563F31 0%, #2B1E17 100%)',
      }}
      role="img"
      aria-label={alt}
    >
      <div className="absolute inset-3 rounded-xl border border-[#D8C3A5]/20 pointer-events-none" />
      <CulinaryLineArt variant={variant} />
      {title && (
        <span className="mt-1 text-xs text-[#D8C3A5]/80 tracking-wider">
          Chef&apos;s House Pairing
        </span>
      )}
      {tastingNotes && tastingNotes.length > 0 && (
        <p className="mt-1.5 text-[11px] text-[#D8C3A5]/70 max-w-[90%] truncate">
          {tastingNotes.join(' · ')}
        </p>
      )}
    </div>
  );
}
