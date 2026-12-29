import React from 'react';
import { IngredientItem } from '../../types';

interface BotanicalIconProps {
  id: IngredientItem['id'];
  className?: string;
}

export const BotanicalIconSvg: React.FC<BotanicalIconProps> = ({
  id,
  className = 'w-12 h-12',
}) => {
  switch (id) {
    case 'milk-thistle':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 56V32" stroke="#0D0D0D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 48C22 48 16 42 18 36C24 38 29 42 32 48Z" fill="#4E7A5B" stroke="#0D0D0D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 46C42 46 48 40 46 34C40 36 35 40 32 46Z" fill="#4E7A5B" stroke="#0D0D0D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M22 28C22 35 26 39 32 39C38 39 42 35 42 28H22Z" fill="#4E7A5B" stroke="#0D0D0D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M21 28L17 18L24 22L28 11L32 20L36 11L40 22L47 18L43 28H21Z" fill="#FF4D1C" stroke="#0D0D0D" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'artichoke':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 56V46" stroke="#0D0D0D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 12C22 18 17 28 19 39C22 45 27 48 32 48C37 48 42 45 45 39C47 28 42 18 32 12Z" fill="#4E7A5B" stroke="#0D0D0D" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M20 35C25 32 29 36 32 44C35 36 39 32 44 35" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M22 25C27 23 30 27 32 34C34 27 37 23 42 25" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M27 18L32 26L37 18" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'dandelion':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 36V56" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 43L23 49M32 47L42 52M32 51L25 56" stroke="#0D0D0D" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="23" r="13" fill="#FFD400" fillOpacity="0.45" stroke="#0D0D0D" strokeWidth="2.2" strokeDasharray="3 3" />
          <circle cx="32" cy="23" r="4.5" fill="#FFD400" stroke="#0D0D0D" strokeWidth="2.2" />
          <path d="M32 10V16M32 30V36M19 23H25M39 23H45M23 14L27 18M41 14L37 18" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" />
          <path d="M51 14L55 10M52 9L56 13" stroke="#0D0D0D" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'saw-palmetto':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 54V36" stroke="#0D0D0D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 38L12 28L18 22L32 34Z" fill="#4E7A5B" stroke="#0D0D0D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 36L20 14L28 12L32 33Z" fill="#4E7A5B" stroke="#0D0D0D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 33L36 12L44 14L32 36Z" fill="#4E7A5B" stroke="#0D0D0D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 34L46 22L52 28L32 38Z" fill="#4E7A5B" stroke="#0D0D0D" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="27" cy="44" r="3.2" fill="#FF4D1C" stroke="#0D0D0D" strokeWidth="2" />
          <circle cx="37" cy="45" r="3.2" fill="#FF4D1C" stroke="#0D0D0D" strokeWidth="2" />
        </svg>
      );
    case 'choline':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M22 22L34 32L46 20M34 32L44 44M34 32L18 42" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="34" cy="32" r="8" fill="#FFD400" stroke="#0D0D0D" strokeWidth="2.3" />
          <circle cx="21" cy="21" r="5" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2.2" />
          <circle cx="47" cy="19" r="5.5" fill="#4E7A5B" stroke="#0D0D0D" strokeWidth="2.2" />
          <circle cx="45" cy="45" r="5" fill="#FF4D1C" stroke="#0D0D0D" strokeWidth="2.2" />
          <circle cx="17" cy="43" r="4.5" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2.2" />
        </svg>
      );
  }
};
