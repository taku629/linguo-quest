'use client'
import React from 'react'
import type { CharacterEmotion } from '@/types'

interface Props {
  characterId: string
  emotion?: CharacterEmotion
  size?: number
  className?: string
  animate?: boolean
}

// ────────────────────────────────────────────
// Shared expression helpers
// ────────────────────────────────────────────
const Eyes = {
  normal: (cx: number, cy: number) => (
    <>
      <circle cx={cx - 8} cy={cy} r={4} fill="#1F2937" />
      <circle cx={cx + 8} cy={cy} r={4} fill="#1F2937" />
      <circle cx={cx - 6} cy={cy - 2} r={1.5} fill="white" />
      <circle cx={cx + 10} cy={cy - 2} r={1.5} fill="white" />
    </>
  ),
  happy: (cx: number, cy: number) => (
    <>
      <path d={`M ${cx - 12} ${cy} q 4 -7 8 0`} stroke="#1F2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d={`M ${cx + 4} ${cy} q 4 -7 8 0`} stroke="#1F2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </>
  ),
  excited: (cx: number, cy: number) => (
    <>
      <circle cx={cx - 8} cy={cy} r={5.5} fill="#1F2937" />
      <circle cx={cx + 8} cy={cy} r={5.5} fill="#1F2937" />
      <circle cx={cx - 5} cy={cy - 2} r={2} fill="white" />
      <circle cx={cx + 11} cy={cy - 2} r={2} fill="white" />
    </>
  ),
  sad: (cx: number, cy: number) => (
    <>
      <circle cx={cx - 8} cy={cy} r={4} fill="#1F2937" />
      <circle cx={cx + 8} cy={cy} r={4} fill="#1F2937" />
      <path d={`M ${cx - 12} ${cy - 8} q 4 4 8 0`} stroke="#1F2937" strokeWidth="1.5" fill="none" />
      <path d={`M ${cx + 4} ${cy - 8} q 4 4 8 0`} stroke="#1F2937" strokeWidth="1.5" fill="none" />
    </>
  ),
  thinking: (cx: number, cy: number) => (
    <>
      <circle cx={cx - 8} cy={cy} r={4} fill="#1F2937" />
      <circle cx={cx + 8} cy={cy + 2} r={4} fill="#1F2937" />
      <path d={`M ${cx - 14} ${cy - 5} q 3 -4 8 0`} stroke="#1F2937" strokeWidth="1.5" fill="none" />
    </>
  ),
  surprised: (cx: number, cy: number) => (
    <>
      <circle cx={cx - 8} cy={cy} r={6} fill="#1F2937" />
      <circle cx={cx + 8} cy={cy} r={6} fill="#1F2937" />
      <circle cx={cx - 5} cy={cy - 2} r={2.5} fill="white" />
      <circle cx={cx + 11} cy={cy - 2} r={2.5} fill="white" />
    </>
  ),
  proud: (cx: number, cy: number) => (
    <>
      <path d={`M ${cx - 14} ${cy + 2} q 6 -8 13 0`} stroke="#1F2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d={`M ${cx + 1} ${cy + 2} q 6 -8 13 0`} stroke="#1F2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </>
  ),
}

const Mouths = {
  smile: (cx: number, cy: number) => (
    <path d={`M ${cx - 10} ${cy} q 10 12 20 0`} stroke="#1F2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  ),
  big_smile: (cx: number, cy: number) => (
    <>
      <path d={`M ${cx - 12} ${cy} q 12 16 24 0`} stroke="#1F2937" strokeWidth="2.5" fill="#FBBF24" strokeLinecap="round" />
    </>
  ),
  sad: (cx: number, cy: number) => (
    <path d={`M ${cx - 10} ${cy + 6} q 10 -10 20 0`} stroke="#1F2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  ),
  open: (cx: number, cy: number) => (
    <ellipse cx={cx} cy={cy + 4} rx={8} ry={6} fill="#1F2937" />
  ),
  flat: (cx: number, cy: number) => (
    <line x1={cx - 8} y1={cy + 4} x2={cx + 8} y2={cy + 4} stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
  ),
  smirk: (cx: number, cy: number) => (
    <path d={`M ${cx - 8} ${cy + 6} q 8 -4 16 -2`} stroke="#1F2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  ),
}

// ────────────────────────────────────────────
// Character SVGs
// ────────────────────────────────────────────
function LunaSVG({ e }: { e: CharacterEmotion }) {
  return (
    <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Glow */}
      <ellipse cx="50" cy="110" rx="25" ry="6" fill="#7C3AED" opacity="0.15" />
      {/* Body dress */}
      <ellipse cx="50" cy="95" rx="22" ry="18" fill="#C4B5FD" />
      <ellipse cx="50" cy="95" rx="16" ry="14" fill="#7C3AED" opacity="0.4" />
      {/* Crescent moon halo */}
      <path d="M 22 28 A 30 30 0 0 1 78 28 A 22 22 0 0 0 22 28 Z" fill="#F59E0B" opacity="0.8" />
      {/* Head */}
      <circle cx="50" cy="48" r="28" fill="#EDE9FE" />
      <circle cx="50" cy="48" r="28" fill="url(#luna_grad)" opacity="0.6" />
      {/* Hair */}
      <ellipse cx="50" cy="24" rx="24" ry="10" fill="#4C1D95" />
      <ellipse cx="32" cy="35" rx="7" ry="14" fill="#4C1D95" />
      <ellipse cx="68" cy="35" rx="7" ry="14" fill="#4C1D95" />
      {/* Star pins in hair */}
      <polygon points="35,18 36.2,21.5 40,21.5 37,23.5 38.2,27 35,25 31.8,27 33,23.5 30,21.5 33.8,21.5" fill="#F59E0B" />
      <polygon points="65,18 66.2,21.5 70,21.5 67,23.5 68.2,27 65,25 61.8,27 63,23.5 60,21.5 63.8,21.5" fill="#F59E0B" />
      {/* Cheeks */}
      <circle cx="33" cy="54" r="6" fill="#F9A8D4" opacity="0.5" />
      <circle cx="67" cy="54" r="6" fill="#F9A8D4" opacity="0.5" />
      {/* Eyes */}
      {e === 'happy' || e === 'proud' ? Eyes.happy(50, 46) :
       e === 'excited' ? Eyes.excited(50, 46) :
       e === 'sad' ? Eyes.sad(50, 46) :
       e === 'thinking' ? Eyes.thinking(50, 46) :
       e === 'surprised' ? Eyes.surprised(50, 46) :
       Eyes.normal(50, 46)}
      {/* Mouth */}
      {e === 'excited' ? Mouths.big_smile(50, 58) :
       e === 'sad' ? Mouths.sad(50, 58) :
       e === 'surprised' ? Mouths.open(50, 58) :
       e === 'thinking' ? Mouths.flat(50, 60) :
       Mouths.smile(50, 58)}
      {/* Moon wand */}
      <line x1="75" y1="70" x2="88" y2="45" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 85 38 A 10 10 0 0 1 95 48 A 7 7 0 0 0 85 38 Z" fill="#F59E0B" />
      <defs>
        <radialGradient id="luna_grad" cx="50%" cy="30%">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

function RyuuSVG({ e }: { e: CharacterEmotion }) {
  return (
    <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="112" rx="24" ry="5" fill="#0891B2" opacity="0.15" />
      {/* Wings */}
      <polygon points="18,55 5,30 28,48" fill="#164E63" opacity="0.8" />
      <polygon points="82,55 95,30 72,48" fill="#164E63" opacity="0.8" />
      {/* Body */}
      <rect x="32" y="82" width="36" height="28" rx="12" fill="#0E7490" />
      <rect x="38" y="86" width="24" height="20" rx="8" fill="#06B6D4" opacity="0.4" />
      {/* Tail */}
      <path d="M 60 108 Q 75 118 72 105" stroke="#0E7490" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* Head — diamond shape */}
      <polygon points="50,16 78,42 50,68 22,42" fill="#CFFAFE" />
      <polygon points="50,16 78,42 50,68 22,42" fill="url(#ryuu_grad)" />
      {/* Scales pattern */}
      <polygon points="50,22 62,36 50,50 38,36" fill="#A5F3FC" opacity="0.5" />
      {/* Eyes */}
      {e === 'happy' || e === 'proud' ? (
        <>
          <path d="M 33 38 q 5 -6 10 0" stroke="#1E3A5F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M 57 38 q 5 -6 10 0" stroke="#1E3A5F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      ) : e === 'sad' ? (
        <>
          <ellipse cx="38" cy="40" rx="5" ry="4" fill="#1E3A5F" />
          <ellipse cx="62" cy="40" rx="5" ry="4" fill="#1E3A5F" />
          <path d="M 32 34 q 3 4 12 0" stroke="#1E3A5F" strokeWidth="1.5" fill="none" />
          <path d="M 56 34 q 3 4 12 0" stroke="#1E3A5F" strokeWidth="1.5" fill="none" />
        </>
      ) : (
        <>
          <polygon points="32,36 38,32 44,36 44,44 38,48 32,44" fill="#1E3A5F" />
          <polygon points="56,36 62,32 68,36 68,44 62,48 56,44" fill="#1E3A5F" />
          <circle cx="36" cy="39" r="2" fill="#67E8F9" />
          <circle cx="60" cy="39" r="2" fill="#67E8F9" />
        </>
      )}
      {/* Mouth */}
      {e === 'excited' || e === 'happy'
        ? Mouths.big_smile(50, 54)
        : e === 'sad'
        ? Mouths.sad(50, 54)
        : Mouths.smirk(50, 54)}
      {/* Lightning bolt emblem */}
      <polygon points="52,82 48,92 52,90 48,100 56,88 52,90 56,80" fill="#F59E0B" />
      <defs>
        <linearGradient id="ryuu_grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0891B2" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#164E63" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function HanaSVG({ e }: { e: CharacterEmotion }) {
  const petalColor = '#FDE68A'
  const centerColor = '#F59E0B'
  return (
    <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="112" rx="24" ry="5" fill="#D97706" opacity="0.15" />
      {/* Body */}
      <ellipse cx="50" cy="97" rx="24" ry="18" fill="#FEF3C7" />
      <ellipse cx="50" cy="97" rx="16" ry="12" fill="#FDE68A" opacity="0.6" />
      {/* Flower petals around head */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <ellipse
          key={i}
          cx={50 + 30 * Math.cos((angle * Math.PI) / 180)}
          cy={42 + 30 * Math.sin((angle * Math.PI) / 180)}
          rx="8" ry="12"
          fill={petalColor}
          opacity="0.7"
          transform={`rotate(${angle}, ${50 + 30 * Math.cos((angle * Math.PI) / 180)}, ${42 + 30 * Math.sin((angle * Math.PI) / 180)})`}
        />
      ))}
      {/* Head */}
      <circle cx="50" cy="42" r="28" fill="#FEF3C7" />
      <circle cx="50" cy="42" r="26" fill="#FFFBEB" />
      {/* Center flower */}
      <circle cx="50" cy="42" r="4" fill={centerColor} />
      {/* Cheeks */}
      <circle cx="34" cy="48" r="7" fill="#FCA5A5" opacity="0.4" />
      <circle cx="66" cy="48" r="7" fill="#FCA5A5" opacity="0.4" />
      {/* Eyes */}
      {e === 'happy' || e === 'excited' || e === 'proud' ? Eyes.happy(50, 40) :
       e === 'sad' ? Eyes.sad(50, 40) :
       e === 'thinking' ? Eyes.thinking(50, 40) :
       e === 'surprised' ? Eyes.surprised(50, 40) :
       Eyes.normal(50, 40)}
      {/* Eyelashes */}
      <line x1="38" y1="35" x2="40" y2="32" stroke="#78350F" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="62" y1="35" x2="60" y2="32" stroke="#78350F" strokeWidth="1.5" strokeLinecap="round" />
      {/* Mouth */}
      {e === 'sad' ? Mouths.sad(50, 52) :
       e === 'surprised' ? Mouths.open(50, 52) :
       e === 'excited' ? Mouths.big_smile(50, 52) :
       Mouths.smile(50, 52)}
      {/* Book */}
      <rect x="34" y="105" width="32" height="10" rx="3" fill="#D97706" />
      <line x1="50" y1="105" x2="50" y2="115" stroke="#92400E" strokeWidth="1" />
    </svg>
  )
}

function PikaSVG({ e }: { e: CharacterEmotion }) {
  return (
    <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Energy sparks */}
      {e !== 'sad' && (
        <>
          <line x1="15" y1="20" x2="22" y2="30" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
          <line x1="85" y1="20" x2="78" y2="30" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="18" r="3" fill="#F59E0B" opacity="0.8" />
          <circle cx="88" cy="18" r="3" fill="#F59E0B" opacity="0.8" />
          {e === 'excited' && (
            <>
              <line x1="8" y1="50" x2="18" y2="50" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
              <line x1="92" y1="50" x2="82" y2="50" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
              <circle cx="6" cy="50" r="4" fill="#F59E0B" opacity="0.8" />
              <circle cx="94" cy="50" r="4" fill="#F59E0B" opacity="0.8" />
            </>
          )}
        </>
      )}
      <ellipse cx="50" cy="112" rx="24" ry="5" fill="#DB2777" opacity="0.15" />
      {/* Body — bouncy irregular shape */}
      <ellipse cx="50" cy="96" rx="26" ry="20" fill="#FBCFE8" />
      <ellipse cx="50" cy="94" rx="18" ry="14" fill="#F472B6" opacity="0.5" />
      {/* Lightning bolt */}
      <polygon points="46,80 42,92 49,90 44,104 58,88 51,90 57,78" fill="#F59E0B" />
      {/* Head — slightly irregular for bounciness */}
      <ellipse cx="50" cy="46" rx="28" ry="30" fill="#FECDD3" />
      <ellipse cx="50" cy="44" rx="26" ry="28" fill="#FEE2E2" />
      {/* Ears/antennae */}
      <ellipse cx="28" cy="20" rx="8" ry="14" fill="#FB7185" transform="rotate(-20, 28, 20)" />
      <ellipse cx="72" cy="20" rx="8" ry="14" fill="#FB7185" transform="rotate(20, 72, 20)" />
      <ellipse cx="28" cy="20" rx="5" ry="9" fill="#FECDD3" transform="rotate(-20, 28, 20)" />
      <ellipse cx="72" cy="20" rx="5" ry="9" fill="#FECDD3" transform="rotate(20, 72, 20)" />
      {/* Cheeks */}
      <circle cx="32" cy="52" r="8" fill="#F472B6" opacity="0.4" />
      <circle cx="68" cy="52" r="8" fill="#F472B6" opacity="0.4" />
      {/* Eyes */}
      {e === 'happy' || e === 'proud' ? Eyes.happy(50, 44) :
       e === 'excited' ? Eyes.excited(50, 44) :
       e === 'sad' ? Eyes.sad(50, 44) :
       e === 'thinking' ? Eyes.thinking(50, 44) :
       e === 'surprised' ? Eyes.surprised(50, 44) :
       Eyes.normal(50, 44)}
      {/* Mouth */}
      {e === 'excited' ? Mouths.big_smile(50, 58) :
       e === 'sad' ? Mouths.sad(50, 58) :
       e === 'surprised' ? Mouths.open(50, 58) :
       e === 'happy' ? Mouths.big_smile(50, 58) :
       Mouths.smile(50, 58)}
    </svg>
  )
}

function AtlasSVG({ e }: { e: CharacterEmotion }) {
  return (
    <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="112" rx="24" ry="5" fill="#059669" opacity="0.15" />
      {/* Body — compact rectangular */}
      <rect x="26" y="76" width="48" height="34" rx="12" fill="#064E3B" />
      <rect x="30" y="80" width="40" height="26" rx="8" fill="#065F46" />
      {/* Compass badge */}
      <circle cx="50" cy="94" r="10" fill="#059669" />
      <circle cx="50" cy="94" r="8" fill="#ECFDF5" />
      <line x1="50" y1="87" x2="50" y2="101" stroke="#DC2626" strokeWidth="2" />
      <line x1="43" y1="94" x2="57" y2="94" stroke="#1F2937" strokeWidth="1.5" />
      <polygon points="50,87 48,91 50,90 52,91" fill="#DC2626" />
      {/* Head */}
      <rect x="22" y="18" width="56" height="60" rx="20" fill="#A7F3D0" />
      <rect x="24" y="20" width="52" height="56" rx="18" fill="#D1FAE5" />
      {/* Glasses */}
      <rect x="28" y="40" width="18" height="13" rx="5" fill="none" stroke="#1F2937" strokeWidth="2.5" />
      <rect x="54" y="40" width="18" height="13" rx="5" fill="none" stroke="#1F2937" strokeWidth="2.5" />
      <line x1="46" y1="46" x2="54" y2="46" stroke="#1F2937" strokeWidth="2" />
      <line x1="22" y1="46" x2="28" y2="46" stroke="#1F2937" strokeWidth="2" />
      <line x1="72" y1="46" x2="78" y2="46" stroke="#1F2937" strokeWidth="2" />
      {/* Eyes behind glasses */}
      {e === 'happy' || e === 'excited' || e === 'proud' ? (
        <>
          <path d="M 30 48 q 7 -6 14 0" stroke="#1F2937" strokeWidth="2" fill="none" />
          <path d="M 56 48 q 7 -6 14 0" stroke="#1F2937" strokeWidth="2" fill="none" />
        </>
      ) : e === 'sad' ? (
        <>
          <circle cx="37" cy="46" r="3.5" fill="#1F2937" />
          <circle cx="63" cy="46" r="3.5" fill="#1F2937" />
          <path d="M 32 42 q 2 3 10 0" stroke="#1F2937" strokeWidth="1.5" fill="none" />
          <path d="M 58 42 q 2 3 10 0" stroke="#1F2937" strokeWidth="1.5" fill="none" />
        </>
      ) : (
        <>
          <circle cx="37" cy="46" r="3.5" fill="#1F2937" />
          <circle cx="63" cy="46" r="3.5" fill="#1F2937" />
          <circle cx="39" cy="44" r="1.5" fill="white" />
          <circle cx="65" cy="44" r="1.5" fill="white" />
        </>
      )}
      {/* Mouth */}
      {e === 'sad' ? Mouths.sad(50, 60) :
       e === 'excited' || e === 'happy' ? Mouths.smile(50, 60) :
       e === 'surprised' ? Mouths.open(50, 60) :
       e === 'thinking' ? Mouths.flat(50, 62) :
       Mouths.flat(50, 62)}
      {/* Hair — neat side part */}
      <path d="M 22 32 Q 50 10 78 32" fill="#064E3B" />
    </svg>
  )
}

function StellaSVG({ e }: { e: CharacterEmotion }) {
  return (
    <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer glow rays */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
        <line
          key={i}
          x1={50 + 38 * Math.cos((angle * Math.PI) / 180)}
          y1={50 + 38 * Math.sin((angle * Math.PI) / 180)}
          x2={50 + 48 * Math.cos((angle * Math.PI) / 180)}
          y2={50 + 48 * Math.sin((angle * Math.PI) / 180)}
          stroke="#F59E0B"
          strokeWidth={i % 2 === 0 ? 2.5 : 1.5}
          opacity={e === 'excited' ? 1 : 0.6}
          strokeLinecap="round"
        />
      ))}
      {/* Star body */}
      <polygon
        points="50,6 61,34 92,34 67,52 76,82 50,64 24,82 33,52 8,34 39,34"
        fill="#FEF3C7"
        stroke="#F59E0B"
        strokeWidth="2"
      />
      <polygon
        points="50,14 59,36 84,36 64,50 72,75 50,60 28,75 36,50 16,36 41,36"
        fill="#FFFBEB"
      />
      {/* Inner glow */}
      <circle cx="50" cy="44" r="18" fill="#FEF3C7" opacity="0.8" />
      {/* Eyes */}
      {e === 'happy' || e === 'excited' || e === 'proud' ? (
        <>
          <path d="M 38 40 q 5 -6 10 0" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M 52 40 q 5 -6 10 0" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      ) : e === 'sad' ? (
        <>
          <ellipse cx="43" cy="42" rx="4" ry="4.5" fill="#78350F" />
          <ellipse cx="57" cy="42" rx="4" ry="4.5" fill="#78350F" />
          <path d="M 37 38 q 3 4 12 0" stroke="#78350F" strokeWidth="1.5" fill="none" />
          <path d="M 51 38 q 3 4 12 0" stroke="#78350F" strokeWidth="1.5" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx="43" cy="42" rx="4" ry="5" fill="#78350F" />
          <ellipse cx="57" cy="42" rx="4" ry="5" fill="#78350F" />
          <ellipse cx="45" cy="40" rx="1.5" ry="2" fill="white" />
          <ellipse cx="59" cy="40" rx="1.5" ry="2" fill="white" />
        </>
      )}
      {/* Mouth */}
      {e === 'sad' ? Mouths.sad(50, 52) :
       e === 'excited' ? Mouths.big_smile(50, 52) :
       e === 'surprised' ? Mouths.open(50, 52) :
       Mouths.smile(50, 52)}
      {/* Crown */}
      <polygon points="35,18 40,8 45,16 50,6 55,16 60,8 65,18" fill="#F59E0B" />
      <circle cx="50" cy="7" r="3" fill="#FEF3C7" />
      <circle cx="40" cy="9" r="2" fill="#FEF3C7" />
      <circle cx="60" cy="9" r="2" fill="#FEF3C7" />
    </svg>
  )
}

function MochiSVG({ e }: { e: CharacterEmotion }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="74" rx="20" ry="4" fill="#6EE7B7" opacity="0.2" />
      {/* Body — very round */}
      <circle cx="40" cy="38" r="32" fill="#D1FAE5" />
      <circle cx="40" cy="36" r="30" fill="#ECFDF5" />
      {/* Subtle highlight */}
      <ellipse cx="32" cy="26" rx="10" ry="7" fill="white" opacity="0.5" />
      {/* Tiny ears */}
      <ellipse cx="20" cy="12" rx="7" ry="10" fill="#A7F3D0" />
      <ellipse cx="60" cy="12" rx="7" ry="10" fill="#A7F3D0" />
      <ellipse cx="20" cy="12" rx="4.5" ry="6.5" fill="#D1FAE5" />
      <ellipse cx="60" cy="12" rx="4.5" ry="6.5" fill="#D1FAE5" />
      {/* Cheeks */}
      <circle cx="26" cy="44" r="6" fill="#6EE7B7" opacity="0.4" />
      <circle cx="54" cy="44" r="6" fill="#6EE7B7" opacity="0.4" />
      {/* Eyes — tiny and cute */}
      {e === 'happy' || e === 'excited' || e === 'proud' ? (
        <>
          <path d="M 30 36 q 4 -5 8 0" stroke="#1F2937" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 42 36 q 4 -5 8 0" stroke="#1F2937" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      ) : e === 'sad' ? (
        <>
          <circle cx="34" cy="38" r="3" fill="#1F2937" />
          <circle cx="46" cy="38" r="3" fill="#1F2937" />
          <path d="M 28 34 q 3 3 12 0" stroke="#1F2937" strokeWidth="1.5" fill="none" />
          <path d="M 40 34 q 3 3 12 0" stroke="#1F2937" strokeWidth="1.5" fill="none" />
          {/* Tear */}
          <ellipse cx="30" cy="44" rx="2" ry="3" fill="#93C5FD" opacity="0.7" />
        </>
      ) : (
        <>
          <circle cx="34" cy="38" r="3.5" fill="#1F2937" />
          <circle cx="46" cy="38" r="3.5" fill="#1F2937" />
          <circle cx="35" cy="37" r="1.5" fill="white" />
          <circle cx="47" cy="37" r="1.5" fill="white" />
        </>
      )}
      {/* Mouth */}
      {e === 'sad' ? Mouths.sad(40, 50) :
       e === 'excited' || e === 'happy' ? Mouths.big_smile(40, 49) :
       e === 'surprised' ? Mouths.open(40, 50) :
       Mouths.smile(40, 50)}
    </svg>
  )
}

// ────────────────────────────────────────────
// Main component
// ────────────────────────────────────────────
export default function CharacterAvatar({
  characterId,
  emotion = 'default',
  size = 80,
  className = '',
  animate = false,
}: Props) {
  const svgMap: Record<string, (e: CharacterEmotion) => React.ReactElement> = {
    luna: (e) => <LunaSVG e={e} />,
    ryuu: (e) => <RyuuSVG e={e} />,
    hana: (e) => <HanaSVG e={e} />,
    pika: (e) => <PikaSVG e={e} />,
    atlas: (e) => <AtlasSVG e={e} />,
    stella: (e) => <StellaSVG e={e} />,
    mochi: (e) => <MochiSVG e={e} />,
  }

  const renderFn = svgMap[characterId] ?? svgMap['luna']

  return (
    <div
      className={`inline-block select-none ${animate ? 'animate-float' : ''} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {renderFn(emotion)}
    </div>
  )
}
