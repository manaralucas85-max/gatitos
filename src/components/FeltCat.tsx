import React from 'react';
import type { CatProfile } from '../data/scenes';

interface FeltCatProps {
  cat: CatProfile;
  scarfColor: string;
  collectedItemIds: string[];
  latestItemId: string | null;
  speaking: boolean;
  sleeping: boolean;
  lookingAtCamera: boolean;
  paused: boolean;
  onTap: (catId: CatProfile['id']) => void;
}

const TORSO = 'M-17,100 C-18,150 -34,260 -38,382 Q0,398 38,382 C34,260 18,150 17,100 Z';
const INK = '#2a2320';

function swayTransform(a: number, cx: number, cy: number, dur: number, begin: number) {
  return (
    <animateTransform
      attributeName="transform"
      type="rotate"
      values={`${-a} ${cx} ${cy};${a} ${cx} ${cy};${-a} ${cx} ${cy}`}
      keyTimes="0;.5;1"
      calcMode="spline"
      keySplines=".45 0 .55 1;.45 0 .55 1"
      dur={`${dur}s`}
      begin={`${begin}s`}
      repeatCount="indefinite"
    />
  );
}

function Toes({ x, y, col }: { x: number; y: number; col: string }) {
  return (
    <path
      d={`M${x - 6},${y} v5 M${x},${y + 1} v5 M${x + 6},${y} v5`}
      stroke={col}
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
    />
  );
}

function Ridge({ x, y, w, n, g }: { x: number; y: number; w: number; n: number; g: number }) {
  let d = '';
  for (let j = 0; j < n; j++) d += `M${x},${y + j * g} h${w} `;
  return <path d={d} stroke="rgba(0,0,0,.2)" strokeWidth="2" strokeLinecap="round" fill="none" />;
}

function Whiskers() {
  return (
    <path
      d="M-34,82 Q-62,72 -86,78 M-34,87 Q-64,89 -88,99 M-34,92 Q-58,104 -78,118 M34,82 Q62,72 86,78 M34,87 Q64,89 88,99 M34,92 Q58,104 78,118"
      stroke="#232020"
      strokeWidth="1.5"
      fill="none"
      strokeLinecap="round"
    />
  );
}

/** Renders a single head accessory centered near the crown of the head */
function HeadItemArt({ itemId, yOffset, tiltOffset, popClass }: { itemId: string; yOffset: number; tiltOffset: number; popClass: string }) {
  return (
    <g transform={`translate(0, ${yOffset}) rotate(${tiltOffset})`} className={popClass}>
      {itemId === 'coroa-flores' && (
        <g transform="translate(0, 22)">
          <path d="M-42,6 Q0,-6 42,6" fill="none" stroke="#5b8f4e" strokeWidth="5" strokeLinecap="round" />
          {[
            [-32, 2, '#f58aa8'],
            [-16, -2, '#ffe066'],
            [0, -4, '#ffffff'],
            [16, -2, '#f58aa8'],
            [32, 2, '#8ac6f5'],
          ].map(([fx, fy, col], i) => (
            <g key={i} transform={`translate(${fx as number}, ${fy as number})`}>
              {[0, 72, 144, 216, 288].map((deg) => (
                <circle
                  key={deg}
                  cx={Math.cos((deg * Math.PI) / 180) * 6}
                  cy={Math.sin((deg * Math.PI) / 180) * 6}
                  r="4.5"
                  fill={col as string}
                />
              ))}
              <circle cx="0" cy="0" r="3" fill="#f2a628" />
            </g>
          ))}
        </g>
      )}

      {itemId === 'gorro-pompom' && (
        <g transform="translate(0, 22)">
          <path d="M-44,0 C-42,-48 42,-48 44,0 Z" fill="#3f78b5" />
          <rect x="-47" y="-6" width="94" height="16" rx="8" fill="#eef4fa" />
          <circle cx="0" cy="-42" r="11" fill="#eef4fa" />
        </g>
      )}

      {itemId === 'chapeu-palha' && (
        <g transform="translate(0, 20)">
          <ellipse cx="0" cy="4" rx="64" ry="13" fill="#e6c36c" stroke="#c49d46" strokeWidth="2" />
          <path d="M-36,4 C-36,-32 36,-32 36,4 Z" fill="#f2d37c" />
          <rect x="-35" y="-5" width="70" height="8" rx="3" fill="#c0273a" />
        </g>
      )}

      {itemId === 'coroa-real' && (
        <g transform="translate(0, 18)">
          <path d="M-32,8 L-36,-22 L-16,-6 L0,-28 L16,-6 L36,-22 L32,8 Z" fill="#f5c23d" stroke="#c9931c" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="-18" cy="-2" r="4" fill="#d93e4e" />
          <circle cx="0" cy="-4" r="5" fill="#3a9ad9" />
          <circle cx="18" cy="-2" r="4" fill="#d93e4e" />
        </g>
      )}

      {itemId === 'chapeu-junino' && (
        <g transform="translate(0, 18)">
          <ellipse cx="0" cy="6" rx="60" ry="12" fill="#e8bf60" stroke="#ba8e32" strokeWidth="2" />
          <path d="M-28,6 L-20,-34 L20,-34 L28,6 Z" fill="#f5d57d" />
          <rect x="-25" y="-6" width="50" height="8" fill="#d94e3e" />
          {/* Patchwork squares */}
          <rect x="-12" y="-26" width="10" height="10" fill="#4692c9" transform="rotate(-10)" />
          <rect x="4" y="-22" width="9" height="9" fill="#4fb06d" transform="rotate(14)" />
        </g>
      )}

      {itemId === 'gorro-noel' && (
        <g transform="translate(0, 22)">
          <path d="M-40,0 C-30,-48 18,-56 46,-18 L48,-6 L-40,0 Z" fill="#c9293a" />
          <rect x="-44" y="-6" width="88" height="16" rx="8" fill="#ffffff" />
          <circle cx="48" cy="-12" r="10" fill="#ffffff" />
        </g>
      )}

      {itemId === 'orelhas-coelho' && (
        <g transform="translate(0, 18)">
          <g transform="rotate(-14 -24 0)">
            <ellipse cx="-24" cy="-34" rx="12" ry="38" fill="#fffaf5" stroke="#e4d6cc" strokeWidth="2" />
            <ellipse cx="-24" cy="-34" rx="6" ry="26" fill="#f4b0c2" />
          </g>
          <g transform="rotate(14 24 0)">
            <ellipse cx="24" cy="-34" rx="12" ry="38" fill="#fffaf5" stroke="#e4d6cc" strokeWidth="2" />
            <ellipse cx="24" cy="-34" rx="6" ry="26" fill="#f4b0c2" />
          </g>
        </g>
      )}

      {itemId === 'lenco-cabeca' && (
        <g transform="translate(0, 26)">
          <path d="M-48,14 C-48,-36 48,-36 48,14 Z" fill="#f5ede0" stroke="#d8cab4" strokeWidth="2" />
          <path d="M-46,4 Q0,-8 46,4" fill="none" stroke="#c0273a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="38" cy="2" r="4" fill="#e2a323" />
        </g>
      )}
    </g>
  );
}

const HEAD_ITEM_ORDER = [
  'coroa-flores',
  'gorro-pompom',
  'chapeu-palha',
  'coroa-real',
  'chapeu-junino',
  'gorro-noel',
  'orelhas-coelho',
  'lenco-cabeca',
];

export const FeltCat: React.FC<FeltCatProps> = ({
  cat,
  scarfColor,
  collectedItemIds,
  latestItemId,
  speaking,
  sleeping,
  lookingAtCamera,
  paused,
  onTap,
}) => {
  const has = (id: string) => collectedItemIds.includes(id);
  const pop = (id: string) => (latestItemId === id ? 'item-pop' : '');

  const headItems = collectedItemIds.filter((id) => HEAD_ITEM_ORDER.includes(id));

  const { id, base: b, alt: a, cream: cr = '#f7ecd6', earIn } = cat;

  // Tail
  let tail: React.ReactNode = null;
  if (id === 'pipoca') {
    tail = (
      <g>
        {!paused && swayTransform(4, -20, 370, 3.2, 0)}
        <path d="M-20,370 C-95,372 -135,345 -128,298" stroke={b} strokeWidth="20" strokeLinecap="round" fill="none" />
        <path d="M-20,370 C-95,372 -135,345 -128,298" stroke={a} strokeWidth="20" strokeDasharray="14 20" strokeDashoffset="-6" fill="none" />
        <circle cx="-128" cy="298" r="10" fill={a} />
      </g>
    );
  } else if (id === 'fumaca') {
    tail = (
      <g>
        {!paused && swayTransform(5, 20, 372, 3.6, 0.4)}
        <path d="M20,372 C85,372 118,400 110,455 C106,485 96,505 98,522" stroke={b} strokeWidth="22" strokeLinecap="round" fill="none" />
      </g>
    );
  } else {
    tail = (
      <g>
        {!paused && swayTransform(5, 20, 372, 2.9, 0.8)}
        <path d="M20,372 C100,382 150,372 168,330 C176,310 172,292 160,288" stroke={b} strokeWidth="22" strokeLinecap="round" fill="none" />
        <path d="M20,372 C100,382 150,372 168,330 C176,310 172,292 160,288" stroke={cr} strokeWidth="22" strokeDasharray="12 18" strokeDashoffset="-4" fill="none" />
        <circle cx="160" cy="288" r="11" fill={cr} />
      </g>
    );
  }

  // Legs
  const renderLeg = (x: number, sign: number, delay: number, upper: string, extra: React.ReactNode, footFill: string, footExtra: React.ReactNode) => (
    <g>
      {!paused && !sleeping && swayTransform(3.6 * sign, x, 372, 3.4, delay)}
      <rect x={x - 11} y="372" width="22" height="192" rx="11" fill={upper} />
      {extra}
      <ellipse cx={x} cy="566" rx="21" ry="13" fill={footFill} />
      {footExtra}
    </g>
  );

  let legs: React.ReactNode = null;
  if (id === 'pipoca') {
    legs = (
      <>
        {renderLeg(-29, 1, 0, b, <rect x="-40" y="480" width="22" height="30" fill={a} />, b, <Toes x={-29} y={568} col={INK} />)}
        {renderLeg(29, -1, 0, b, <rect x="18" y="440" width="22" height="28" fill={a} />, b, <><ellipse cx="38" cy="568" rx="8" ry="9" fill={a} /><Toes x={29} y={568} col={INK} /></>)}
      </>
    );
  } else if (id === 'fumaca') {
    const pad = '#ee98ad';
    const footPad = (x: number) => (
      <>
        <ellipse cx={x} cy="569" rx="8" ry="6" fill={pad} />
        <circle cx={x - 11} cy="560" r="3.2" fill={pad} />
        <circle cx={x} cy="557" r="3.2" fill={pad} />
        <circle cx={x + 11} cy="560" r="3.2" fill={pad} />
      </>
    );
    legs = (
      <>
        {renderLeg(-29, 1, 0.3, b, null, b, footPad(-29))}
        {renderLeg(29, -1, 0.3, b, null, b, footPad(29))}
      </>
    );
  } else {
    const sock = (x: number) => (
      <>
        <rect x={x - 11} y="512" width="22" height="52" rx="11" fill={cr} />
        <rect x={x - 11} y="400" width="22" height="8" fill={a} />
        <rect x={x - 11} y="428" width="22" height="8" fill={a} />
        <rect x={x - 11} y="456" width="22" height="8" fill={a} />
      </>
    );
    legs = (
      <>
        {renderLeg(-29, 1, 0.6, b, sock(-29), cr, <Toes x={-29} y={568} col={INK} />)}
        {renderLeg(29, -1, 0.6, b, sock(29), cr, <Toes x={29} y={568} col={INK} />)}
      </>
    );
  }

  // Torso
  const torso = (
    <g>
      <clipPath id={`tc-${id}`}>
        <path d={TORSO} />
      </clipPath>
      <path d={TORSO} fill={b} />
      {id === 'pipoca' && (
        <g clipPath={`url(#tc-${id})`}>
          <ellipse cx="24" cy="262" rx="14" ry="38" fill={a} />
          <ellipse cx="-26" cy="336" rx="12" ry="22" fill={a} />
        </g>
      )}
      {id === 'caramelo' && (
        <g clipPath={`url(#tc-${id})`}>
          {[168, 196, 224, 252, 280, 308, 336].map((y2) => (
            <rect key={y2} x="-40" y={y2} width="80" height="9" fill={a} />
          ))}
          <rect x="-11" y="100" width="22" height="290" rx="8" fill={cr} />
        </g>
      )}
    </g>
  );

  // Arms
  const renderArm = (x: number, extra: React.ReactNode, paw: string, pawCol: string) => (
    <g>
      <rect x={x - 10} y="168" width="20" height="214" rx="10" fill={b} />
      {extra}
      <ellipse cx={x} cy="385" rx="15" ry="10" fill={paw} />
      <Toes x={x} y={383} col={pawCol} />
      {has('luvas') && (
        <g className={pop('luvas')}>
          <ellipse cx={x} cy="385" rx="17" ry="13" fill="#d93e4e" />
          <rect x={x - 16} y="370" width="32" height="8" rx="4" fill="#ffffff" />
          <circle cx={x + (x < 0 ? 12 : -12)} cy="382" r="6" fill="#d93e4e" />
        </g>
      )}
    </g>
  );

  const armBands = (x: number) => (
    <>
      {[196, 222, 248, 274, 300, 326].map((q) => (
        <rect key={q} x={x - 10} y={q} width="20" height="8" fill={a} />
      ))}
    </>
  );

  // Ears
  const earCol = id === 'pipoca' ? a : b;
  const ears = (
    <>
      <path d="M-48,52 L-44,-8 L-8,24 Z" fill={earCol} stroke={earCol} strokeWidth="6" strokeLinejoin="round" />
      <path d="M-41,40 L-39,8 L-19,28 Z" fill={earIn} stroke={earIn} strokeWidth="4" strokeLinejoin="round" />
      <path d="M48,52 L44,-8 L8,24 Z" fill={earCol} stroke={earCol} strokeWidth="6" strokeLinejoin="round" />
      <path d="M41,40 L39,8 L19,28 Z" fill={earIn} stroke={earIn} strokeWidth="4" strokeLinejoin="round" />
    </>
  );

  // Eyes (Closed peaceful sleep overrides)
  let eyes: React.ReactNode = null;
  if (sleeping) {
    eyes = (
      <path
        d="M-31,72 q11,9 22,0 M9,72 q11,9 22,0"
        stroke={id === 'fumaca' ? '#eef0f5' : '#3a2418'}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    );
  } else if (id === 'pipoca') {
    const pxShift = lookingAtCamera ? 0 : 1.5;
    eyes = (
      <>
        {[-20, 20].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="69" rx="10.5" ry="11.5" fill="#b6da92" stroke="#26331d" strokeWidth="1.6" />
            <ellipse cx={x + pxShift} cy="69" rx="5" ry="9" fill="#14110e" />
            <circle cx={x + 3.5} cy="64" r="2.6" fill="#fff" />
            {!paused && (
              <ellipse cx={x} cy="69" rx="12" ry="0" fill={b}>
                <animate attributeName="ry" values="0;0;13.5;0;0" keyTimes="0;.9;.94;.98;1" dur="5.2s" begin="1.1s" repeatCount="indefinite" />
              </ellipse>
            )}
          </g>
        ))}
      </>
    );
  } else if (id === 'fumaca') {
    const pxShift = lookingAtCamera ? 0 : -4;
    eyes = (
      <>
        {[-20, 20].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="66" rx="13" ry="14" fill="#f3a91e" stroke="#161616" strokeWidth="2.6" />
            <ellipse cx={x + pxShift} cy="66" rx="4" ry="10" fill="#111" />
            <circle cx={x - 1} cy="60" r="2.8" fill="#fff" />
            {!paused && (
              <ellipse cx={x} cy="66" rx="15" ry="0" fill={b}>
                <animate attributeName="ry" values="0;0;16.5;0;0" keyTimes="0;.9;.94;.98;1" dur="5.2s" begin="2.3s" repeatCount="indefinite" />
              </ellipse>
            )}
          </g>
        ))}
      </>
    );
  } else {
    eyes = (
      <>
        <path d="M-31,70 q11,-11 22,0 M9,70 q11,-11 22,0" stroke="#3a2418" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <circle cx="-32" cy="82" r="6" fill="#f08aa0" opacity=".4" />
        <circle cx="32" cy="82" r="6" fill="#f08aa0" opacity=".4" />
      </>
    );
  }

  const faceBase = id === 'caramelo' ? cr : b;

  return (
    <g
      className={`cat-group ${speaking ? 'cat-speak' : ''}`}
      transform={`translate(${cat.x}, 183) scale(0.72)`}
      tabIndex={0}
      role="button"
      aria-label={`${cat.name}, gato ${cat.desc}. Toque para ouvir um miau.`}
      onClick={() => onTap(cat.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onTap(cat.id);
        }
      }}
    >
      <rect
        className="cat-focus-ring"
        x="-118"
        y="-48"
        width="236"
        height="680"
        rx="28"
        fill="none"
        stroke="var(--focus)"
        strokeWidth="4"
        strokeDasharray="10 8"
      />

      {/* Main animated body */}
      <g className="cat-motion">
        <g filter="url(#felt)">
          <g className="cat-bob">
            {/* 1. BACK COSTUMES (Capa & Mochilinhas) */}
            {has('capa') && (
              <path
                className={pop('capa')}
                d="M-30,126 L-76,396 Q0,418 76,396 L30,126 Z"
                fill="#9c2934"
                stroke="#f5c23d"
                strokeWidth="4"
              />
            )}
            {has('mochilinha') && (
              <g className={pop('mochilinha')}>
                <rect x="-56" y="176" width="32" height="86" rx="14" fill="#c97b3e" />
                <rect x="24" y="176" width="32" height="86" rx="14" fill="#c97b3e" />
              </g>
            )}
            {has('mochilinha-escolar') && (
              <g className={pop('mochilinha-escolar')}>
                <rect x="-64" y="160" width="34" height="96" rx="14" fill="#3a82b5" />
                <rect x="30" y="160" width="34" height="96" rx="14" fill="#3a82b5" />
              </g>
            )}

            {/* 2. Tail, Legs, Torso */}
            {tail}
            {legs}
            {torso}

            {/* 3. BODY COSTUMES (Pijama, Capinha, Avental) */}
            {has('pijama') && (
              <g className={pop('pijama')} clipPath={`url(#tc-${id})`}>
                <path d={TORSO} fill="#7094b8" />
                {[148, 200, 252, 304, 354].map((py, i) => (
                  <g key={py} fill="#ffe485">
                    <circle cx={-16 + (i % 2) * 18} cy={py} r="5" />
                    <circle cx={18 - (i % 2) * 14} cy={py + 14} r="3.5" />
                  </g>
                ))}
              </g>
            )}
            {has('capinha') && (
              <g className={pop('capinha')}>
                <path d="M-24,118 C-34,190 -48,290 -52,386 Q0,404 52,386 C48,290 34,190 24,118 Z" fill="#f5c93d" opacity="0.92" />
                <line x1="0" y1="126" x2="0" y2="394" stroke="#d4a01c" strokeWidth="3" />
                {[170, 224, 278, 332].map((by) => (
                  <circle key={by} cx="0" cy={by} r="5" fill="#d4a01c" />
                ))}
              </g>
            )}
            {has('avental') && (
              <g className={pop('avental')}>
                <path d="M-22,190 L22,190 L38,376 Q0,388 -38,376 Z" fill="#fffaf0" stroke="#e4d9c8" strokeWidth="2.5" />
                <rect x="-24" y="294" width="48" height="38" rx="6" fill="#f5ede0" stroke="#d9cbb4" strokeWidth="2" />
                <path d="M-22,190 L-12,130 M22,190 L12,130" stroke="#fffaf0" strokeWidth="5" />
              </g>
            )}

            {/* 4. Default Scarf (Cachecol) */}
            <g>
              <ellipse cx="0" cy="128" rx="28" ry="15" fill={scarfColor} />
              {id === 'pipoca' && (
                <>
                  <rect x="-21" y="132" width="20" height="112" rx="7" fill={scarfColor} />
                  <rect x="-3" y="138" width="18" height="84" rx="7" fill={scarfColor} />
                  <rect x="-3" y="138" width="18" height="84" rx="7" fill="rgba(0,0,0,.14)" />
                  <Ridge x={-17} y={146} w={12} n={9} g={11} />
                  <Ridge x={0} y={150} w={10} n={6} g={11} />
                </>
              )}
              {id === 'fumaca' && (
                <>
                  <rect x="-2" y="132" width="22" height="126" rx="7" fill={scarfColor} />
                  <rect x="-16" y="136" width="16" height="64" rx="7" fill={scarfColor} />
                  <rect x="-16" y="136" width="16" height="64" rx="7" fill="rgba(0,0,0,.14)" />
                  <Ridge x={1} y={140} w={16} n={10} g={11} />
                  <Ridge x={-13} y={144} w={10} n={5} g={11} />
                </>
              )}
              {id === 'caramelo' && (
                <>
                  <rect x="6" y="136" width="12" height="46" rx="5" fill={scarfColor} transform="rotate(14 12 138)" />
                  <rect x="14" y="134" width="12" height="36" rx="5" fill={scarfColor} transform="rotate(-10 20 136)" />
                  <circle cx="12" cy="134" r="12" fill={scarfColor} />
                  <Ridge x={7} y={130} w={10} n={3} g={5} />
                </>
              )}
              <path d="M-22,124 q22,9 44,0" stroke="rgba(0,0,0,.2)" strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>

            {/* 5. Extra Neck Items (Lenço xadrez, Gravata borboleta) */}
            {has('lenco-xadrez') && (
              <g className={pop('lenco-xadrez')}>
                <path d="M-30,118 Q0,148 30,118 L24,158 Q0,180 -24,158 Z" fill="#c95b38" />
                <line x1="-14" y1="126" x2="-14" y2="162" stroke="#f5d57d" strokeWidth="4" opacity="0.8" />
                <line x1="8" y1="126" x2="8" y2="162" stroke="#f5d57d" strokeWidth="4" opacity="0.8" />
                <line x1="-22" y1="142" x2="22" y2="142" stroke="#2f523a" strokeWidth="4" opacity="0.7" />
              </g>
            )}
            {has('gravata-borboleta') && (
              <g className={pop('gravata-borboleta')} transform="translate(0, 126)">
                <polygon points="0,0 -24,-13 -24,13" fill="#e03f52" />
                <polygon points="0,0 24,-13 24,13" fill="#e03f52" />
                <circle cx="0" cy="0" r="7" fill="#b82436" />
              </g>
            )}

            {/* 6. Arms + Mittens */}
            {id === 'pipoca' && (
              <>
                {renderArm(-33, null, b, INK)}
                {renderArm(33, <rect x="23" y="250" width="20" height="46" fill={a} />, b, INK)}
              </>
            )}
            {id === 'fumaca' && (
              <>
                {renderArm(-33, null, b, '#22252d')}
                {renderArm(33, null, b, '#22252d')}
              </>
            )}
            {id === 'caramelo' && (
              <>
                {renderArm(-33, armBands(-33), cr, INK)}
                {renderArm(33, armBands(33), cr, INK)}
              </>
            )}

            {/* 7. Scarf pins / pom-poms */}
            {id === 'pipoca' && (
              <g>
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <circle
                    key={deg}
                    cx={-12 + Math.cos((deg * Math.PI) / 180) * 8}
                    cy={174 + Math.sin((deg * Math.PI) / 180) * 8}
                    r="6.5"
                    fill="#fff"
                    stroke="#e4ddd0"
                    strokeWidth="1"
                  />
                ))}
                <circle cx="-12" cy="174" r="4.5" fill="#f2b630" />
              </g>
            )}
            {id === 'fumaca' && (
              <g>
                {[
                  [-27, 134], [24, 146], [24, 168], [24, 190], [24, 212], [24, 234],
                ].map(([px, py], i) => (
                  <g key={i}>
                    <circle cx={px} cy={py} r="6.5" fill={scarfColor} />
                    <circle cx={px - 2} cy={py - 2} r="2.6" fill="rgba(255,255,255,.28)" />
                  </g>
                ))}
              </g>
            )}

            {/* 8. Hand items (Guarda-chuva, Balão) */}
            {has('guarda-chuva') && (
              <g className={pop('guarda-chuva')} transform="translate(-44, 384)">
                <path d="M0,0 L0,-332" stroke="#634832" strokeWidth="6" strokeLinecap="round" />
                <path d="M0,0 q0,18 -14,18" fill="none" stroke="#634832" strokeWidth="6" strokeLinecap="round" />
                <path d="M-84,-306 Q0,-396 84,-306 Q42,-320 0,-306 Q-42,-320 -84,-306 Z" fill="#4692c9" />
                <path d="M-28,-306 Q0,-396 28,-306 Z" fill="#70b9eb" />
              </g>
            )}
            {has('balao-mao') && (
              <g className={pop('balao-mao')} transform="translate(46, 384)">
                <path d="M0,0 Q18,-130 -6,-260" fill="none" stroke="#ffffff" strokeWidth="3" />
                <g className="ambient-drift" style={{ ['--dx' as string]: '6px', ['--dy' as string]: '-8px', ['--dur' as string]: '3.4s' }}>
                  <ellipse cx="-6" cy="-294" rx="28" ry="35" fill={id === 'pipoca' ? '#f05a7e' : id === 'fumaca' ? '#ffcf40' : '#4eb3d9'} />
                  <ellipse cx="-16" cy="-306" rx="7" ry="11" fill="rgba(255,255,255,0.45)" transform="rotate(-18 -16 -306)" />
                </g>
              </g>
            )}

            {/* 9. HEAD */}
            <g transform={`rotate(${cat.tilt} 0 112)`}>
              <g>
                {!paused && !sleeping && swayTransform(1.6, 0, 112, 7, 0.5)}
                {ears}
                <ellipse cx="0" cy="68" rx="52" ry="42" fill={faceBase} />
                {id === 'pipoca' && (
                  <>
                    <clipPath id="fc-pipoca">
                      <ellipse cx="0" cy="68" rx="52" ry="42" />
                    </clipPath>
                    <g clipPath="url(#fc-pipoca)">
                      <ellipse cx="-34" cy="36" rx="27" ry="24" fill={a} />
                      <ellipse cx="32" cy="32" rx="11" ry="9" fill={a} />
                    </g>
                  </>
                )}
                {id === 'caramelo' && (
                  <path
                    d="M-7,28 q-2,9 1,15 M0,26 v17 M7,28 q2,9 -1,15 M-48,62 l10,2 M-49,71 l10,-1 M48,62 l-10,2 M49,71 l10,-1"
                    stroke={a}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                )}
                {eyes}

                {/* Nose & Smile */}
                <path d="M-5,79 L5,79 L0,86 Z" fill="#e88aa0" stroke="#e88aa0" strokeWidth="2" strokeLinejoin="round" />
                <path
                  d={id === 'caramelo' ? 'M0,86 q-7,9 -15,3 M0,86 q7,9 15,3' : 'M0,86 q-5,6 -11,2 M0,86 q5,6 11,2'}
                  stroke="#2a1f1c"
                  strokeWidth={id === 'caramelo' ? '2' : '1.8'}
                  strokeLinecap="round"
                  fill="none"
                />
                <ellipse className="cat-mouth-open" cx="0" cy="94" rx="6" ry="5" fill="#6e2433" />
                <Whiskers />

                {/* 10. FACE ITEMS (Óculos, Máscara de mergulho, Nariz de palhaço) */}
                {has('oculos-sol') && (
                  <g className={pop('oculos-sol')} transform="translate(0, 68)">
                    <rect x="-38" y="-12" width="32" height="24" rx="8" fill="#1e2229" />
                    <rect x="6" y="-12" width="32" height="24" rx="8" fill="#1e2229" />
                    <line x1="-6" y1="-2" x2="6" y2="-2" stroke="#1e2229" strokeWidth="4" />
                    <line x1="-30" y1="-6" x2="-20" y2="4" stroke="rgba(255,255,255,0.45)" strokeWidth="3" strokeLinecap="round" />
                    <line x1="14" y1="-6" x2="24" y2="4" stroke="rgba(255,255,255,0.45)" strokeWidth="3" strokeLinecap="round" />
                  </g>
                )}
                {has('mascara-mergulho') && (
                  <g className={pop('mascara-mergulho')} transform="translate(0, 68)">
                    <rect x="-42" y="-18" width="84" height="36" rx="14" fill="rgba(130, 224, 245, 0.34)" stroke="#f5c23d" strokeWidth="6" />
                    <rect x="44" y="-26" width="12" height="42" rx="5" fill="#e04f3e" />
                  </g>
                )}
                {has('nariz-palhaco') && (
                  <g className={pop('nariz-palhaco')}>
                    <circle cx="0" cy="82" r="11" fill="#e03030" />
                    <circle cx="-3.5" cy="78.5" r="3.5" fill="rgba(255,255,255,0.55)" />
                  </g>
                )}

                {/* 11. STACKED HEAD ITEMS (Growing hilarious hat tower!) */}
                {headItems.map((hId, idx) => (
                  <HeadItemArt
                    key={hId}
                    itemId={hId}
                    yOffset={-idx * 22}
                    tiltOffset={idx === 0 ? 0 : (idx % 2 === 0 ? 5 : -5)}
                    popClass={pop(hId)}
                  />
                ))}

                {/* 12. Astronaut Glass Helmet wraps transparently around the head! */}
                {has('capacete-astronauta') && (
                  <g className={pop('capacete-astronauta')}>
                    <circle cx="0" cy="64" r="64" fill="rgba(210, 235, 255, 0.22)" stroke="#e6eef5" strokeWidth="7" />
                    <path d="M-38,24 A52,52 0 0,1 -6,12" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="6" strokeLinecap="round" />
                  </g>
                )}
              </g>
            </g>
          </g>
        </g>

        {/* Speech bubble (miau!) */}
        <g transform={`translate(0, ${-34 - Math.min(headItems.length, 4) * 16})`}>
          <g className="cat-bubble">
            <rect x="-46" y="-36" width="92" height="36" rx="18" fill="var(--bubble)" />
            <path d="M-7,0 L0,11 L7,0 Z" fill="var(--bubble)" />
            <text
              x="0"
              y="-11.5"
              textAnchor="middle"
              fontFamily="Fredoka, sans-serif"
              fontWeight="600"
              fontSize="20"
              fill="var(--bubble-fg)"
            >
              miau!
            </text>
          </g>
        </g>
      </g>
    </g>
  );
};
