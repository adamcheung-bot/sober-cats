import React from 'react';

interface SvgProps {
  className?: string;
}

export type BlackCatMood = 'sober' | 'tipsy' | 'peek' | 'zen' | 'cheer';

/**
 * ============================================================================
 * [3D RENDERED BLACK CAT PNG REPLACEMENT SLOT]
 * Replace the Inline SVG inside DesignerBlackCatSvg with:
 *   <img src={`/assets/cat-${mood}.png`} alt="Sober Cats 3D Mascot" className={className} />
 * when your 3D vinyl toy renders are ready!
 * ============================================================================
 */
export const DesignerBlackCatSvg: React.FC<{
  mood: BlackCatMood;
  className?: string;
}> = ({ mood, className = 'w-44 h-44' }) => {
  const uid = `cat-${mood}`;

  return (
    <svg viewBox="0 0 220 220" fill="none" className={className} aria-hidden="true">
      <defs>
        {/* Glossy vinyl-toy black radial gradients */}
        <radialGradient id={`${uid}-head`} cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#4A4A52" />
          <stop offset="42%" stopColor="#1D1D22" />
          <stop offset="100%" stopColor="#08080A" />
        </radialGradient>
        <linearGradient id={`${uid}-body`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B3B42" />
          <stop offset="55%" stopColor="#141417" />
          <stop offset="100%" stopColor="#050507" />
        </linearGradient>
        <linearGradient id={`${uid}-ear-inner`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FF7A59" />
          <stop offset="100%" stopColor="#FF4D1C" />
        </linearGradient>
        <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF4D1C" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FF4D1C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ground shadow (skip on peek) */}
      {mood !== 'peek' && (
        <ellipse cx="110" cy="202" rx="54" ry="10" fill="#0D0D0D" opacity="0.14" />
      )}

      {/* Body (shown for sober, tipsy, zen, cheer) */}
      {mood !== 'peek' && (
        <g>
          {/* Tail */}
          <path
            d={
              mood === 'zen'
                ? 'M148 182C176 178 190 154 176 134'
                : 'M146 184C172 176 182 152 172 132'
            }
            stroke="#0D0D0D"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d={
              mood === 'zen'
                ? 'M148 182C176 178 190 154 176 134'
                : 'M146 184C172 176 182 152 172 132'
            }
            stroke="#3B3B42"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Rounded vinyl torso */}
          <path
            d={
              mood === 'zen'
                ? 'M62 192C62 150 82 134 110 134C138 134 158 150 158 192C158 198 150 200 140 200H80C70 200 62 198 62 192Z'
                : 'M68 196C68 154 84 132 110 132C136 132 152 154 152 196C152 200 146 202 138 202H82C74 202 68 200 68 196Z'
            }
            fill={`url(#${uid}-body)`}
          />
          {/* Glossy torso highlight */}
          <ellipse cx="94" cy="158" rx="12" ry="20" fill="#FFFFFF" opacity="0.09" transform="rotate(-14 94 158)" />

          {/* Coral collar tag / bow tie */}
          {mood === 'sober' && (
            <g>
              <path d="M94 134L110 142L94 150V134Z" fill="#FF4D1C" />
              <path d="M126 134L110 142L126 150V134Z" fill="#FF4D1C" />
              <circle cx="110" cy="142" r="5" fill="#FFD400" />
            </g>
          )}
          {mood === 'tipsy' && (
            <path d="M84 138C98 145 122 145 136 138" stroke="#FFD400" strokeWidth="7" strokeLinecap="round" />
          )}

          {/* Raised cheering paws for cheer */}
          {mood === 'cheer' && (
            <g>
              <path d="M74 156C52 140 44 118 52 100C56 91 68 93 71 104C74 116 78 130 85 140" fill={`url(#${uid}-body)`} />
              <path d="M146 156C168 140 176 118 168 100C164 91 152 93 149 104C146 116 142 130 135 140" fill={`url(#${uid}-body)`} />
              <circle cx="58" cy="103" r="4" fill="#FF4D1C" />
              <circle cx="162" cy="103" r="4" fill="#FF4D1C" />
            </g>
          )}

          {/* Zen herbal cup */}
          {mood === 'zen' && (
            <g>
              <rect x="90" y="160" width="40" height="36" rx="8" fill="#4E7A5B" stroke="#0D0D0D" strokeWidth="2.5" />
              <path d="M90 174H130" stroke="#FFD400" strokeWidth="3" />
              <path d="M101 153C99 147 104 143 101 138M110 151C108 145 113 141 110 136M119 153C117 147 122 143 119 138" stroke="#0D0D0D" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="86" cy="176" rx="10" ry="8" fill={`url(#${uid}-body)`} />
              <ellipse cx="134" cy="176" rx="10" ry="8" fill={`url(#${uid}-body)`} />
            </g>
          )}

          {/* Tipsy raised glass */}
          {mood === 'tipsy' && (
            <g>
              <path d="M156 106H188L181 132C178 140 166 140 163 132L156 106Z" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2.8" strokeLinejoin="round" />
              <path d="M159 118H185L181 132C178 139 166 139 163 132L159 118Z" fill="#FF4D1C" />
              <path d="M172 138V162M161 162H183" stroke="#0D0D0D" strokeWidth="2.8" strokeLinecap="round" />
              <ellipse cx="158" cy="150" rx="11" ry="9" fill={`url(#${uid}-body)`} />
            </g>
          )}
        </g>
      )}

      {/* Head Group (slight tilt for tipsy) */}
      <g transform={mood === 'tipsy' ? 'rotate(-7 110 90)' : mood === 'peek' ? 'translate(0, 26)' : ''}>
        {/* Left & Right Sculpted Ears */}
        <path
          d="M64 82L54 28C53 23 59 20 63 23L96 52Z"
          fill={`url(#${uid}-head)`}
        />
        <path d="M65 72L60 39L86 58Z" fill={`url(#${uid}-ear-inner)`} />
        <path
          d="M156 82L166 28C167 23 161 20 157 23L124 52Z"
          fill={`url(#${uid}-head)`}
        />
        <path d="M155 72L160 39L134 58Z" fill={`url(#${uid}-ear-inner)`} />

        {/* Glossy 3D Head Sphere */}
        <ellipse cx="110" cy="92" rx="52" ry="43" fill={`url(#${uid}-head)`} />

        {/* Specular Vinyl Toy Shine on Forehead */}
        <ellipse
          cx="88"
          cy="64"
          rx="18"
          ry="8"
          fill="#FFFFFF"
          opacity="0.22"
          transform="rotate(-18 88 64)"
        />
        <circle cx="72" cy="74" r="3.5" fill="#FFFFFF" opacity="0.25" />

        {/* Rosy Blush Glow */}
        <ellipse
          cx="76"
          cy="102"
          rx={mood === 'tipsy' ? '14' : '10'}
          ry={mood === 'tipsy' ? '9' : '6'}
          fill={`url(#${uid}-blush)`}
        />
        <ellipse
          cx="144"
          cy="102"
          rx={mood === 'tipsy' ? '14' : '10'}
          ry={mood === 'tipsy' ? '9' : '6'}
          fill={`url(#${uid}-blush)`}
        />

        {/* Eyes by Mood */}
        {(mood === 'sober' || mood === 'peek') && (
          <g>
            {/* Large glossy designer-toy eyes */}
            <ellipse cx="88" cy="90" rx="10" ry="11.5" fill="#FFD400" />
            <ellipse cx="89" cy="90" rx="5.5" ry="7.5" fill="#0D0D0D" />
            <circle cx="85.5" cy="85.5" r="3.2" fill="#FFFFFF" />
            <circle cx="92" cy="93.5" r="1.4" fill="#FFFFFF" />

            <ellipse cx="132" cy="90" rx="10" ry="11.5" fill="#FFD400" />
            <ellipse cx="131" cy="90" rx="5.5" ry="7.5" fill="#0D0D0D" />
            <circle cx="127.5" cy="85.5" r="3.2" fill="#FFFFFF" />
            <circle cx="134" cy="93.5" r="1.4" fill="#FFFFFF" />
          </g>
        )}

        {mood === 'tipsy' && (
          <g>
            {/* Left eye: joyful wink */}
            <path d="M77 91C82 82 94 82 98 91" stroke="#FFD400" strokeWidth="4.2" strokeLinecap="round" />
            {/* Right eye: half-lidded tipsy yellow eye */}
            <ellipse cx="132" cy="90" rx="10" ry="10.5" fill="#FFD400" />
            <path d="M121 85H143" stroke="#18181B" strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="131" cy="92" rx="4.8" ry="5.5" fill="#0D0D0D" />
            <circle cx="128" cy="90" r="2.2" fill="#FFFFFF" />
          </g>
        )}

        {(mood === 'zen' || mood === 'cheer') && (
          <g>
            <path d="M77 92C82 83 94 83 98 92" stroke="#FFD400" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M122 92C127 83 139 83 143 92" stroke="#FFD400" strokeWidth="4.2" strokeLinecap="round" />
          </g>
        )}

        {/* Nose & Mouth */}
        <polygon points="110,104 105.5,99 114.5,99" fill="#FF4D1C" />
        {mood === 'tipsy' ? (
          <g>
            <path d="M98 109C102 114 110 113 110 106C110 113 118 114 122 109" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
            {/* Cheeky pink/coral tongue sticking out */}
            <path d="M106 111C106 121 117 121 117 111Z" fill="#FF4D1C" stroke="#0D0D0D" strokeWidth="1.8" />
          </g>
        ) : mood === 'cheer' ? (
          <path d="M99 107C102 119 118 119 121 107H99Z" fill="#FF4D1C" />
        ) : (
          <path
            d="M110 104C110 109 103 111 99 108M110 104C110 109 117 111 121 108"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        )}

        {/* Crisp white whiskers */}
        <path
          d="M44 92L64 95M42 102L64 101M176 92L156 95M178 102L156 101"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Peeking paws resting on box edge */}
        {mood === 'peek' && (
          <g>
            <ellipse cx="76" cy="134" rx="14" ry="10" fill={`url(#${uid}-body)`} stroke="#0D0D0D" strokeWidth="2" />
            <ellipse cx="144" cy="134" rx="14" ry="10" fill={`url(#${uid}-body)`} stroke="#0D0D0D" strokeWidth="2" />
            <circle cx="76" cy="134" r="3" fill="#FF4D1C" opacity="0.7" />
            <circle cx="144" cy="134" r="3" fill="#FF4D1C" opacity="0.7" />
          </g>
        )}
      </g>

      {/* Celebration sparkles for cheer */}
      {mood === 'cheer' && (
        <g>
          <path d="M36 52L39 43L42 52L51 55L42 58L39 67L36 58L27 55L36 52Z" fill="#FF4D1C" />
          <path d="M180 46L183 38L186 46L194 49L186 52L183 60L180 52L172 49L180 46Z" fill="#FFD400" />
        </g>
      )}
    </svg>
  );
};

export const LogoCatSvg: React.FC<SvgProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="logo-cat-grad" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#4A4A52" />
        <stop offset="50%" stopColor="#1A1A1E" />
        <stop offset="100%" stopColor="#08080A" />
      </radialGradient>
    </defs>
    <path d="M14 30L11 10L27 19Z" fill="url(#logo-cat-grad)" />
    <path d="M50 30L53 10L37 19Z" fill="url(#logo-cat-grad)" />
    <path d="M15 26L14 14L24 20Z" fill="#FF4D1C" />
    <path d="M49 26L50 14L40 20Z" fill="#FF4D1C" />
    <ellipse cx="32" cy="36" rx="22" ry="18" fill="url(#logo-cat-grad)" />
    <ellipse cx="24" cy="25" rx="7" ry="3" fill="#FFFFFF" opacity="0.22" transform="rotate(-16 24 25)" />
    <circle cx="23" cy="35" r="4.2" fill="#FFD400" />
    <circle cx="23" cy="35" r="2.2" fill="#0D0D0D" />
    <circle cx="21.8" cy="33.8" r="1.2" fill="#FFFFFF" />
    <circle cx="41" cy="35" r="4.2" fill="#FFD400" />
    <circle cx="41" cy="35" r="2.2" fill="#0D0D0D" />
    <circle cx="39.8" cy="33.8" r="1.2" fill="#FFFFFF" />
    <ellipse cx="18" cy="41" rx="4.5" ry="2.5" fill="#FF4D1C" opacity="0.7" />
    <ellipse cx="46" cy="41" rx="4.5" ry="2.5" fill="#FF4D1C" opacity="0.7" />
    <polygon points="32,41 29.5,38.5 34.5,38.5" fill="#FF4D1C" />
  </svg>
);

/** 1–5 Morning Black Cat Face Ratings for Check-In Step 3 */
export const MoodCatFaceSvg: React.FC<{ level: number; className?: string }> = ({
  level,
  className = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M14 27L11 10L26 19Z" fill="#18181B" />
    <path d="M50 27L53 10L38 19Z" fill="#18181B" />
    <ellipse cx="32" cy="36" rx="21" ry="18" fill="#18181B" />
    <ellipse cx="24" cy="25" rx="6" ry="2.5" fill="#FFFFFF" opacity="0.18" transform="rotate(-14 24 25)" />
    {level === 1 && (
      <>
        <path d="M20 34C20 30 26 30 26 34C26 36 22 36 22 34" stroke="#FFD400" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M38 34C38 30 44 30 44 34C44 36 40 36 40 34" stroke="#FFD400" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M26 44C29 41 35 41 38 44" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </>
    )}
    {level === 2 && (
      <>
        <path d="M19 35H27M37 35H45" stroke="#FFD400" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M27 43C29 41 35 41 37 43" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </>
    )}
    {level === 3 && (
      <>
        <circle cx="23" cy="35" r="3" fill="#FFD400" />
        <circle cx="41" cy="35" r="3" fill="#FFD400" />
        <path d="M27 43H37" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </>
    )}
    {level === 4 && (
      <>
        <circle cx="23" cy="34" r="3.4" fill="#FFD400" />
        <circle cx="41" cy="34" r="3.4" fill="#FFD400" />
        <ellipse cx="18" cy="40" rx="3.8" ry="2.2" fill="#FF4D1C" opacity="0.7" />
        <ellipse cx="46" cy="40" rx="3.8" ry="2.2" fill="#FF4D1C" opacity="0.7" />
        <path d="M26 41C29 45 35 45 38 41" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
      </>
    )}
    {level === 5 && (
      <>
        <path d="M19 35L23 29L27 35" stroke="#FFD400" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M37 35L41 29L45 35" stroke="#FFD400" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="18" cy="40" rx="4.2" ry="2.5" fill="#FF4D1C" opacity="0.85" />
        <ellipse cx="46" cy="40" rx="4.2" ry="2.5" fill="#FF4D1C" opacity="0.85" />
        <path d="M26 40C28 47 36 47 38 40H26Z" fill="#FF4D1C" />
      </>
    )}
  </svg>
);

/** 404 Easter Egg Glossy Black Cat hugging glass of water */
export const LostCat404Svg: React.FC<SvgProps> = ({ className = 'w-40 h-40' }) => (
  <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
    <circle cx="90" cy="96" r="68" fill="#FFD400" />
    <ellipse cx="90" cy="30" rx="26" ry="7" stroke="#FF4D1C" strokeWidth="2.8" strokeDasharray="6 4" />
    <path d="M56 74L50 40L77 56Z" fill="#18181B" />
    <path d="M124 74L130 40L103 56Z" fill="#18181B" />
    <ellipse cx="90" cy="86" rx="38" ry="32" fill="#18181B" />
    <ellipse cx="75" cy="65" rx="12" ry="5" fill="#FFFFFF" opacity="0.2" transform="rotate(-16 75 65)" />
    <path d="M70 84C70 79 78 79 78 84C78 88 73 88 73 84" stroke="#FFD400" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M102 84C102 79 110 79 110 84C110 88 105 88 105 84" stroke="#FFD400" strokeWidth="2.5" strokeLinecap="round" />
    <ellipse cx="64" cy="94" rx="7" ry="4" fill="#FF4D1C" opacity="0.75" />
    <ellipse cx="116" cy="94" rx="7" ry="4" fill="#FF4D1C" opacity="0.75" />
    <path d="M84 99C87 96 93 96 96 99" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    {/* Glass of water */}
    <path d="M72 118H108L104 158H76L72 118Z" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2.8" strokeLinejoin="round" />
    <path d="M74 131H106L104 156H76L74 131Z" fill="#60A5FA" opacity="0.65" />
    <ellipse cx="68" cy="138" rx="10" ry="7" fill="#18181B" />
    <ellipse cx="112" cy="138" rx="10" ry="7" fill="#18181B" />
  </svg>
);

/** Flat geometric drifting silhouettes for Hero yellow stage */
export const CloverSilhouetteSvg: React.FC<SvgProps> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="18" r="12" fill="#0D0D0D" />
    <circle cx="32" cy="46" r="12" fill="#0D0D0D" />
    <circle cx="18" cy="32" r="12" fill="#0D0D0D" />
    <circle cx="46" cy="32" r="12" fill="#0D0D0D" />
    <circle cx="32" cy="32" r="6" fill="#FFD400" />
  </svg>
);

export const HeartSilhouetteSvg: React.FC<SvgProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 54C32 54 10 39 10 23C10 15.5 16 10 23 10C27.5 10 30.5 12.2 32 15C33.5 12.2 36.5 10 41 10C48 10 54 15.5 54 23C54 39 32 54 32 54Z"
      fill="#FF4D1C"
    />
  </svg>
);

export const WineGlassSilhouetteSvg: React.FC<SvgProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M18 10H46L42 29C40 36 24 36 22 29L18 10Z" fill="#0D0D0D" />
    <rect x="30" y="33" width="4" height="19" fill="#0D0D0D" />
    <rect x="21" y="51" width="22" height="4" rx="2" fill="#0D0D0D" />
  </svg>
);
