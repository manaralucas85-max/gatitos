import React, { useMemo } from 'react';

interface SceneBackdropProps {
  sceneId: number;
}

function seededRandom(seedStart: number) {
  let s = seedStart;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Shared handcrafted bench inspired by the original Gatos de Feltro HTML */
function Bench({
  wood = '#c98b52',
  woodSh = '#a26a38',
  cushion = '#cfc1a9',
  cushionHi = '#ddd0ba',
  cushionSh = '#b5a68d',
}: {
  wood?: string;
  woodSh?: string;
  cushion?: string;
  cushionHi?: string;
  cushionSh?: string;
}) {
  return (
    <g id="shared-bench">
      {/* legs */}
      <path d="M294,548 L322,548 L328,676 L302,676 Z" fill={woodSh} />
      <path d="M958,548 L986,548 L992,676 L966,676 Z" fill={woodSh} />
      {/* wood plank */}
      <rect x="260" y="522" width="760" height="28" rx="7" fill={wood} />
      <rect x="260" y="541" width="760" height="9" rx="4" fill={woodSh} opacity="0.45" />
      {/* cushion */}
      <rect x="272" y="458" width="736" height="68" rx="22" fill={cushion} />
      <rect x="272" y="458" width="736" height="14" rx="7" fill={cushionHi} />
      <rect x="272" y="508" width="736" height="18" rx="9" fill={cushionSh} />
      {/* subtle stitched tufts */}
      <circle cx="385" cy="491" r="3" fill={cushionSh} opacity="0.7" />
      <circle cx="640" cy="491" r="3" fill={cushionSh} opacity="0.7" />
      <circle cx="895" cy="491" r="3" fill={cushionSh} opacity="0.7" />
    </g>
  );
}

/** Cozy living room vase, shelf plant, picture frame, blanket */
function LivingRoomProps({ evening = false }: { evening?: boolean }) {
  const twigs = useMemo(() => {
    const rnd = seededRandom(11);
    const items: { x1: number; y1: number; buds: { x: number; y: number; r: number }[] }[] = [];
    for (let i = 0; i < 9; i++) {
      const ang = -32 + i * 8 + (rnd() * 6 - 3);
      const len = 148 + rnd() * 58;
      const x1 = 132 + Math.sin((ang * Math.PI) / 180) * len;
      const y1 = 414 - Math.cos((ang * Math.PI) / 180) * len;
      const buds = [];
      for (let k = 0; k < 7; k++) {
        const t = 0.36 + k * 0.095 + rnd() * 0.04;
        buds.push({
          x: 132 + (x1 - 132) * t + (rnd() * 12 - 6),
          y: 414 + (y1 - 414) * t + (rnd() * 10 - 5),
          r: 3 + rnd() * 2.5,
        });
      }
      items.push({ x1, y1, buds });
    }
    return items;
  }, []);

  const vaseDots = useMemo(() => {
    const rnd = seededRandom(29);
    return Array.from({ length: 14 }, () => ({
      x: 110 + rnd() * 44,
      y: 432 + rnd() * 40,
    }));
  }, []);

  const blanketColor = evening ? '#e5d4be' : '#f0e8d9';
  const blanketSh = evening ? '#c2ad91' : '#d7c9b1';
  const wood = evening ? '#aa6f3c' : '#c98b52';
  const woodSh = evening ? '#845229' : '#a26a38';

  return (
    <g>
      {/* Window */}
      <g transform="translate(86, 62)">
        <rect x="0" y="0" width="166" height="196" rx="10" fill={evening ? '#855f52' : '#c9a77c'} />
        <rect x="10" y="10" width="146" height="176" rx="6" fill={evening ? '#f5b076' : '#cbe6f2'} />
        {evening ? (
          <>
            <circle cx="84" cy="112" r="34" fill="#ffe29c" opacity="0.9" />
            <path d="M10,145 Q60,125 110,142 T156,136 L156,186 L10,186 Z" fill="#915f5c" opacity="0.7" />
          </>
        ) : (
          <>
            <circle cx="116" cy="52" r="22" fill="#fff6d6" />
            <ellipse cx="62" cy="70" rx="28" ry="12" fill="#ffffff" opacity="0.82" />
          </>
        )}
        <rect x="79" y="10" width="8" height="176" fill={evening ? '#855f52' : '#c9a77c'} />
        <rect x="10" y="92" width="146" height="8" fill={evening ? '#855f52' : '#c9a77c'} />
      </g>

      {/* Picture frame */}
      <g transform="translate(590, 48)">
        <rect x="0" y="0" width="102" height="90" rx="4" fill={evening ? '#8e6b4a' : '#c9a77c'} />
        <rect x="8" y="8" width="86" height="74" fill={evening ? '#dfcaa8' : '#eee4d3'} />
        <path
          d="M16,74 q17,-48 34,0 M36,74 q17,-32 34,0 M56,74 q12,-22 24,0"
          stroke={evening ? '#7c5f43' : '#9a8466'}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="72" cy="28" r="7" fill={evening ? '#d98a52' : '#9a8466'} />
      </g>

      {/* Shelf + Plant */}
      <rect x="1044" y="188" width="150" height="10" rx="3" fill={wood} />
      <rect x="1062" y="198" width="10" height="22" rx="2" fill={woodSh} />
      <rect x="1166" y="198" width="10" height="22" rx="2" fill={woodSh} />
      <path d="M1102,188 L1097,158 L1141,158 L1136,188 Z" fill="#b98558" />
      {[-50, -28, -8, 14, 34, 52].map((deg, idx) => (
        <ellipse
          key={deg}
          cx="1119"
          cy="126"
          rx="9"
          ry={30 + (idx % 3) * 4}
          transform={`rotate(${deg} 1119 158)`}
          fill={evening ? '#4b6e4a' : '#5f8a5a'}
        />
      ))}

      {/* Side table + Vase */}
      {twigs.map((tw, i) => (
        <g key={i}>
          <line x1="132" y1="414" x2={tw.x1} y2={tw.y1} stroke={evening ? '#7a5f42' : '#9a8466'} strokeWidth="2" strokeLinecap="round" />
          {tw.buds.map((b, j) => (
            <circle key={j} cx={b.x} cy={b.y} r={b.r} fill={evening ? '#f7e5cc' : '#f8f2e8'} />
          ))}
        </g>
      ))}
      <rect x="74" y="492" width="116" height="12" rx="3" fill={wood} />
      <rect x="88" y="504" width="12" height="148" fill={woodSh} />
      <rect x="164" y="504" width="12" height="148" fill={woodSh} />
      <ellipse cx="132" cy="452" rx="38" ry="42" fill={evening ? '#e5d4be' : '#f1e8dc'} />
      <rect x="120" y="402" width="24" height="16" rx="4" fill={evening ? '#e5d4be' : '#f1e8dc'} />
      {vaseDots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="2" fill={evening ? '#9b8265' : '#bba88d'} />
      ))}

      {/* Knitted clock on right wall for scene 1 / 20 */}
      <g transform="translate(950, 96)">
        <circle cx="0" cy="0" r="34" fill="#c9a77c" />
        <circle cx="0" cy="0" r="28" fill="#f8f3e9" />
        <line x1="0" y1="0" x2="0" y2="-17" stroke="#3c3028" strokeWidth="3" strokeLinecap="round" />
        <line x1="0" y1="0" x2={evening ? '-13' : '14'} y2={evening ? '8' : '-6'} stroke="#3c3028" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="0" cy="0" r="3.5" fill="#b8323f" />
      </g>

      {/* Bench */}
      <Bench wood={wood} woodSh={woodSh} />

      {/* Blanket draped on right side of bench */}
      <g>
        <clipPath id="blanketClipStage">
          <path d="M908,456 C944,444 1018,444 1038,470 L1046,634 L936,634 C930,564 920,504 908,456 Z" />
        </clipPath>
        <g clipPath="url(#blanketClipStage)">
          <rect x="896" y="438" width="160" height="210" fill={blanketColor} />
          {Array.from({ length: 12 }, (_, r) => {
            const ry = 458 + r * 16;
            let d = `M910,${ry}`;
            for (let xx = 910; xx < 1054; xx += 12) d += ' l6,-7 l6,7';
            return <path key={r} d={d} stroke={blanketSh} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />;
          })}
        </g>
        {Array.from({ length: 13 }, (_, idx) => (
          <path
            key={idx}
            d={`M${940 + idx * 8},632 q${(idx % 3) - 1},10 ${(idx % 2) * 2 - 1},20`}
            stroke={blanketColor}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Scene 20 extra cozy pillows and milk bowls */}
      {evening && (
        <g>
          {/* Extra pillows */}
          <ellipse cx="144" cy="636" rx="54" ry="26" fill="#d98a7c" />
          <ellipse cx="144" cy="628" rx="44" ry="18" fill="#e6a396" opacity="0.6" />
          <ellipse cx="1144" cy="638" rx="52" ry="24" fill="#6f90a8" />
          {/* Milk bowls */}
          {[470, 640, 810].map((bx) => (
            <g key={bx} transform={`translate(${bx}, 662)`}>
              <ellipse cx="0" cy="4" rx="28" ry="10" fill="#e8e2d8" />
              <path d="M-28,4 L-22,22 Q0,30 22,22 L28,4 Z" fill="#c97b63" />
              <ellipse cx="0" cy="4" rx="22" ry="6.5" fill="#fffdf7" />
            </g>
          ))}
          {/* Warm late-afternoon sunbeam overlay */}
          <polygon points="86,62 252,62 780,720 340,720" fill="#ffb86b" opacity="0.14" />
        </g>
      )}
    </g>
  );
}

export const SceneBackdrop: React.FC<SceneBackdropProps> = ({ sceneId }) => {
  switch (sceneId) {
    /* 1. Sala de casa */
    case 1:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="632" fill="#dde6e8" />
          <rect x="0" y="618" width="1280" height="16" fill="#cbd8dc" />
          <rect x="0" y="632" width="1280" height="88" fill="#d8bb90" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x="0" y={640 + i * 10} width="1280" height="4" fill={i % 2 ? '#c29a68' : '#ecd9b6'} />
          ))}
          <LivingRoomProps />
        </g>
      );

    /* 2. Jardim de flores */
    case 2:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="490" fill="#cfe9f7" />
          <circle cx="1090" cy="112" r="54" fill="#ffe47a" />
          <g fill="#ffffff" opacity="0.9">
            <ellipse cx="220" cy="110" rx="68" ry="26" />
            <ellipse cx="268" cy="96" rx="46" ry="22" />
            <ellipse cx="640" cy="84" rx="58" ry="22" />
            <ellipse cx="688" cy="76" rx="36" ry="18" />
          </g>
          {/* Distant bushes */}
          <path d="M0,455 Q120,375 260,445 Q420,365 560,440 Q740,360 920,440 Q1120,365 1280,435 L1280,520 L0,520 Z" fill="#6ea562" />
          {/* Wooden picket fence */}
          <rect x="0" y="425" width="1280" height="12" fill="#f3ebd9" />
          <rect x="0" y="468" width="1280" height="12" fill="#f3ebd9" />
          {Array.from({ length: 22 }, (_, i) => (
            <path key={i} d={`M${i * 60 + 12},496 L${i * 60 + 12},392 L${i * 60 + 28},372 L${i * 60 + 44},392 L${i * 60 + 44},496 Z`} fill="#fbf5e8" stroke="#dfd2b9" strokeWidth="2" />
          ))}
          {/* Grass ground */}
          <rect x="0" y="490" width="1280" height="230" fill="#89bd68" />
          <rect x="0" y="490" width="1280" height="28" fill="#9ccb7c" opacity="0.6" />
          {/* Flowers in grass */}
          {[80, 180, 290, 420, 560, 740, 880, 1020, 1140, 1220].map((fx, i) => (
            <g key={i} transform={`translate(${fx}, ${628 + (i % 3) * 26})`}>
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <circle
                  key={deg}
                  cx={Math.cos((deg * Math.PI) / 180) * 8}
                  cy={Math.sin((deg * Math.PI) / 180) * 8}
                  r="5.5"
                  fill={i % 3 === 0 ? '#f69eb0' : i % 3 === 1 ? '#ffffff' : '#ffcf5c'}
                />
              ))}
              <circle cx="0" cy="0" r="4.5" fill="#e89a2c" />
            </g>
          ))}
          {/* Birdhouse on left */}
          <g transform="translate(120, 265)">
            <rect x="26" y="88" width="14" height="260" fill="#a26a38" />
            <rect x="0" y="24" width="66" height="72" rx="4" fill="#f2c47d" />
            <path d="M-14,32 L33,-8 L80,32 Z" fill="#c95b48" />
            <circle cx="33" cy="56" r="13" fill="#4f3322" />
            <rect x="24" y="72" width="18" height="6" rx="3" fill="#a26a38" />
          </g>
          {/* Watering can on right */}
          <g transform="translate(1090, 565)">
            <ellipse cx="44" cy="60" rx="38" ry="12" fill="rgba(25,50,20,0.18)" />
            <path d="M-8,12 L22,26" stroke="#3f85a8" strokeWidth="9" strokeLinecap="round" />
            <ellipse cx="-12" cy="8" rx="9" ry="12" fill="#2e6785" />
            <rect x="18" y="4" width="64" height="58" rx="10" fill="#4e9bc2" />
            <path d="M82,16 C106,12 106,48 82,48" fill="none" stroke="#3f85a8" strokeWidth="8" strokeLinecap="round" />
          </g>
          {/* Butterflies */}
          <g className="ambient-drift" style={{ ['--dx' as string]: '24px', ['--dy' as string]: '-18px', ['--dur' as string]: '4.6s' }}>
            <ellipse cx="320" cy="182" rx="11" ry="7" fill="#f58aa8" transform="rotate(-24 320 182)" />
            <ellipse cx="338" cy="182" rx="11" ry="7" fill="#ffcf5c" transform="rotate(24 338 182)" />
          </g>
          <g className="ambient-drift" style={{ ['--dx' as string]: '-20px', ['--dy' as string]: '14px', ['--dur' as string]: '5.4s' }}>
            <ellipse cx="965" cy="146" rx="10" ry="6" fill="#7ec8e3" transform="rotate(-20 965 146)" />
            <ellipse cx="980" cy="146" rx="10" ry="6" fill="#b79ced" transform="rotate(20 980 146)" />
          </g>
          <Bench wood="#b58657" woodSh="#8f663e" cushion="#d8c8a8" cushionHi="#e8dbc0" cushionSh="#bca886" />
        </g>
      );

    /* 3. Praia */
    case 3:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="360" fill="#9bd8ec" />
          <circle cx="1060" cy="110" r="62" fill="#ffd95a" />
          <g fill="#fffdf6" opacity="0.88">
            <ellipse cx="260" cy="96" rx="64" ry="22" />
            <ellipse cx="310" cy="84" rx="44" ry="18" />
          </g>
          {/* Sea */}
          <rect x="0" y="340" width="1280" height="175" fill="#2b9ec2" />
          <path d="M0,378 Q160,362 320,378 T640,378 T960,378 T1280,378" fill="none" stroke="#85d7ec" strokeWidth="6" />
          <path d="M0,432 Q160,418 320,432 T640,432 T960,432 T1280,432" fill="none" stroke="#b9edf9" strokeWidth="5" />
          {/* Distant sailboat */}
          <g className="ambient-drift" style={{ ['--dx' as string]: '20px', ['--dy' as string]: '-4px', ['--dur' as string]: '6.2s' }}>
            <path d="M220,336 L290,336 L278,354 L232,354 Z" fill="#c95b48" />
            <path d="M254,334 L254,280 L284,334 Z" fill="#fffaf0" />
            <path d="M250,334 L250,294 L228,334 Z" fill="#f0d9b5" />
          </g>
          {/* Sand beach */}
          <path d="M0,492 Q320,470 640,490 T1280,484 L1280,720 L0,720 Z" fill="#f3d99e" />
          <path d="M0,502 Q320,482 640,502 T1280,496 L1280,520 L0,520 Z" fill="#fff7e2" opacity="0.7" />
          {/* Umbrella on right */}
          <g transform="translate(1065, 250)">
            <line x1="25" y1="88" x2="2" y2="365" stroke="#a26a38" strokeWidth="10" strokeLinecap="round" />
            <path d="M-92,102 Q20,-18 134,102 Z" fill="#e05656" />
            <path d="M-36,102 Q20,-18 76,102 Z" fill="#fff7eb" />
            <circle cx="21" cy="36" r="8" fill="#ffd95a" />
          </g>
          {/* Bucket and crab on left */}
          <g transform="translate(96, 560)">
            <path d="M0,12 L10,66 Q36,74 62,66 L72,12 Z" fill="#3a9ad9" />
            <ellipse cx="36" cy="12" rx="36" ry="9" fill="#63b6eb" />
            <path d="M6,14 Q36,-24 66,14" fill="none" stroke="#f6cf56" strokeWidth="4" />
          </g>
          {/* Shells */}
          <circle cx="380" cy="656" r="10" fill="#f6c7b4" />
          <circle cx="940" cy="662" r="9" fill="#ffe5d9" />
          {/* Cute crab */}
          <g transform="translate(1105, 646)" className="ambient-drift" style={{ ['--dx' as string]: '18px', ['--dy' as string]: '0px', ['--dur' as string]: '3.8s' }}>
            <ellipse cx="0" cy="0" rx="26" ry="16" fill="#e04f3e" />
            <circle cx="-11" cy="-18" r="5" fill="#e04f3e" />
            <circle cx="11" cy="-18" r="5" fill="#e04f3e" />
            <circle cx="-11" cy="-18" r="2.2" fill="#1e1614" />
            <circle cx="11" cy="-18" r="2.2" fill="#1e1614" />
            <path d="M-24,-6 L-36,-18 M24,-6 L36,-18" stroke="#e04f3e" strokeWidth="6" strokeLinecap="round" />
          </g>
          <Bench wood="#c79f6b" woodSh="#9c794a" cushion="#e8d4b0" cushionHi="#f6e7ca" cushionSh="#c8b087" />
        </g>
      );

    /* 4. Neve */
    case 4:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="540" fill="#d7e7f5" />
          {/* Mountains */}
          <polygon points="0,490 220,160 440,490" fill="#9fb5cb" />
          <polygon points="220,160 156,256 206,240 232,262 284,256" fill="#ffffff" />
          <polygon points="480,490 760,120 1040,490" fill="#8ca4bd" />
          <polygon points="760,120 676,232 742,216 774,242 844,232" fill="#ffffff" />
          <polygon points="900,490 1120,210 1300,490" fill="#a8bed4" />
          {/* Pine trees */}
          {[100, 195, 1080, 1185].map((px, i) => (
            <g key={px} transform={`translate(${px}, ${320 + (i % 2) * 28})`}>
              <rect x="-8" y="130" width="16" height="50" fill="#70513c" />
              <polygon points="0,-24 -52,60 52,60" fill="#3a6b54" />
              <polygon points="0,24 -64,114 64,114" fill="#2d5944" />
              <polygon points="0,68 -74,154 74,154" fill="#3a6b54" />
              <polygon points="0,-24 -24,14 0,4 24,14" fill="#ffffff" />
            </g>
          ))}
          {/* Snow ground */}
          <path d="M0,486 Q320,456 640,486 T1280,478 L1280,720 L0,720 Z" fill="#f7fbff" />
          <path d="M0,620 Q360,596 720,622 T1280,612 L1280,720 L0,720 Z" fill="#e6f0fa" />
          {/* Snowman on left */}
          <g transform="translate(148, 520)">
            <circle cx="0" cy="48" r="46" fill="#ffffff" stroke="#d9e6f2" strokeWidth="2" />
            <circle cx="0" cy="-14" r="34" fill="#ffffff" stroke="#d9e6f2" strokeWidth="2" />
            <circle cx="0" cy="-62" r="24" fill="#ffffff" stroke="#d9e6f2" strokeWidth="2" />
            <polygon points="0,-60 28,-54 0,-48" fill="#eb7d2d" />
            <circle cx="-8" cy="-68" r="3" fill="#222a33" />
            <circle cx="8" cy="-68" r="3" fill="#222a33" />
            <rect x="-24" y="-42" width="48" height="10" rx="5" fill="#c0273a" />
            <rect x="6" y="-42" width="10" height="32" rx="4" fill="#c0273a" />
          </g>
          {/* Sled on right */}
          <g transform="translate(1038, 594)">
            <path d="M0,38 L126,38 Q144,38 148,18" fill="none" stroke="#8a5a35" strokeWidth="8" strokeLinecap="round" />
            <rect x="10" y="14" width="114" height="12" rx="4" fill="#c03a3a" />
            <line x1="28" y1="26" x2="28" y2="38" stroke="#8a5a35" strokeWidth="6" />
            <line x1="104" y1="26" x2="104" y2="38" stroke="#8a5a35" strokeWidth="6" />
          </g>
          <Bench wood="#9b785c" woodSh="#755942" cushion="#d8e3ec" cushionHi="#eef4f9" cushionSh="#b6c6d4" />
        </g>
      );

    /* 5. Fazenda */
    case 5:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="495" fill="#cde8f5" />
          <circle cx="220" cy="116" r="52" fill="#ffe175" />
          {/* Rolling hills */}
          <path d="M0,450 Q320,340 680,440 T1280,410 L1280,520 L0,520 Z" fill="#a8c969" />
          {/* Red barn */}
          <g transform="translate(92, 232)">
            <rect x="0" y="88" width="210" height="170" fill="#b83838" />
            <polygon points="-14,94 105,0 224,94" fill="#852626" />
            <rect x="64" y="152" width="82" height="106" fill="#9c2c2c" stroke="#f7eedf" strokeWidth="6" />
            <line x1="64" y1="152" x2="146" y2="258" stroke="#f7eedf" strokeWidth="5" />
            <line x1="146" y1="152" x2="64" y2="258" stroke="#f7eedf" strokeWidth="5" />
            <rect x="82" y="82" width="46" height="40" fill="#632020" stroke="#f7eedf" strokeWidth="5" />
          </g>
          {/* Windmill on right */}
          <g transform="translate(1110, 175)">
            <polygon points="-28,310 -12,60 12,60 28,310" fill="#c98b52" />
            <g transform="translate(0, 68)">
              <g className="ambient-spin" style={{ ['--dur' as string]: '18s' }}>
                <rect x="-6" y="-88" width="12" height="176" rx="4" fill="#f5ead4" />
                <rect x="-88" y="-6" width="176" height="12" rx="4" fill="#f5ead4" />
              </g>
              <circle cx="0" cy="0" r="12" fill="#8c582b" />
            </g>
          </g>
          {/* Fence */}
          <rect x="0" y="446" width="1280" height="10" fill="#a26a38" />
          <rect x="0" y="476" width="1280" height="10" fill="#a26a38" />
          {/* Dirt/straw ground */}
          <rect x="0" y="495" width="1280" height="225" fill="#d9b377" />
          <ellipse cx="140" cy="610" rx="88" ry="44" fill="#e8c35a" />
          <ellipse cx="140" cy="602" rx="76" ry="30" fill="#f4d476" />
          {/* Chicken */}
          <g transform="translate(1062, 594)">
            <ellipse cx="0" cy="10" rx="28" ry="20" fill="#fffaf0" />
            <circle cx="20" cy="-8" r="14" fill="#fffaf0" />
            <polygon points="32,-10 46,-4 32,0" fill="#e88a2c" />
            <path d="M12,-22 q4,-10 8,-2 q4,-10 8,-2" fill="#d93e3e" />
            <circle cx="24" cy="-10" r="2.5" fill="#2b201a" />
          </g>
          {/* Milk bucket */}
          <g transform="translate(1152, 588)">
            <path d="M0,10 L6,56 Q28,62 50,56 L56,10 Z" fill="#b8c6cf" />
            <ellipse cx="28" cy="10" rx="28" ry="7" fill="#fffdf7" />
          </g>
          <Bench wood="#b57a44" woodSh="#8c5b2f" cushion="#e2cba2" cushionHi="#f0dec0" cushionSh="#c2a77b" />
        </g>
      );

    /* 6. Floresta */
    case 6:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="530" fill="#355c47" />
          {/* Light rays */}
          <polygon points="180,0 320,0 520,720 300,720" fill="#b9e3a8" opacity="0.11" />
          <polygon points="620,0 740,0 980,720 790,720" fill="#d8f2be" opacity="0.09" />
          {/* Tall trees */}
          {[70, 210, 440, 820, 1060, 1210].map((tx, i) => (
            <g key={tx}>
              <rect x={tx - 24 - (i % 2) * 8} y="0" width={48 + (i % 2) * 16} height="560" fill={i % 2 ? '#594230' : '#4a3626'} />
              <ellipse cx={tx} cy="80" rx="110" ry="70" fill={i % 2 ? '#294a38' : '#3a6e4c'} />
            </g>
          ))}
          {/* Forest floor */}
          <rect x="0" y="510" width="1280" height="210" fill="#4f6642" />
          {/* Fallen leaves */}
          {[120, 280, 480, 680, 920, 1120].map((lx, i) => (
            <ellipse key={i} cx={lx} cy={636 + (i % 3) * 20} rx="18" ry="8" fill={i % 2 ? '#d98a3b' : '#b85c38'} transform={`rotate(${(i % 3) * 20 - 15} ${lx} 640)`} />
          ))}
          {/* Log on right */}
          <g transform="translate(1042, 570)">
            <rect x="0" y="12" width="142" height="52" rx="18" fill="#6b4b32" />
            <ellipse cx="14" cy="38" rx="14" ry="26" fill="#a67c52" />
          </g>
          {/* Red mushrooms */}
          {[112, 168, 1168].map((mx, i) => (
            <g key={mx} transform={`translate(${mx}, ${578 + (i % 2) * 24})`}>
              <rect x="-8" y="0" width="16" height="36" rx="6" fill="#f3e6d0" />
              <path d="M-28,6 Q0,-34 28,6 Z" fill="#c94136" />
              <circle cx="-10" cy="-6" r="4" fill="#fff6eb" />
              <circle cx="8" cy="-12" r="5" fill="#fff6eb" />
            </g>
          ))}
          {/* Fireflies */}
          {[
            [240, 260, 0],
            [520, 180, 0.8],
            [780, 210, 1.4],
            [980, 290, 0.4],
            [1150, 220, 1.9],
          ].map(([fx, fy, del], i) => (
            <circle
              key={i}
              cx={fx}
              cy={fy}
              r="6"
              fill="#fff38f"
              className="ambient-flicker"
              style={{ ['--dur' as string]: '2.4s', ['--delay' as string]: `${del}s` }}
            />
          ))}
          <Bench wood="#8a623c" woodSh="#634529" cushion="#a39379" cushionHi="#b8a88e" cushionSh="#82735b" />
        </g>
      );

    /* 7. Fundo do mar */
    case 7:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="720" fill="#1f6f91" />
          {/* Underwater light beams */}
          <polygon points="180,0 320,0 500,720 260,720" fill="#63d2eb" opacity="0.14" />
          <polygon points="740,0 880,0 1080,720 820,720" fill="#63d2eb" opacity="0.12" />
          {/* Seaweed */}
          {[90, 140, 1140, 1190].map((sx, i) => (
            <path
              key={sx}
              d={`M${sx},600 Q${sx + (i % 2 ? 22 : -22)},480 ${sx},380 T${sx},220`}
              fill="none"
              stroke={i % 2 ? '#2c8f73' : '#3ca882'}
              strokeWidth="18"
              strokeLinecap="round"
            />
          ))}
          {/* Ocean floor */}
          <path d="M0,520 Q340,492 640,518 T1280,508 L1280,720 L0,720 Z" fill="#d9be86" />
          {/* Coral */}
          <g transform="translate(1110, 515)">
            <path d="M0,80 L0,0 M0,40 L-28,12 M0,32 L26,4" stroke="#e86f68" strokeWidth="16" strokeLinecap="round" />
            <path d="M56,86 L56,22 M56,50 L80,26" stroke="#f09b5e" strokeWidth="13" strokeLinecap="round" />
          </g>
          {/* Treasure chest on left */}
          <g transform="translate(96, 540)">
            <rect x="0" y="24" width="112" height="66" rx="6" fill="#7a4c28" />
            <path d="M0,26 Q56,-14 112,26 Z" fill="#996136" />
            <rect x="46" y="18" width="20" height="22" rx="3" fill="#f2c44d" />
          </g>
          {/* Starfish */}
          <path
            d="M360,628 l9,22 24,2 -18,15 6,23 -21,-13 -21,13 6,-23 -18,-15 24,-2 Z"
            fill="#f27a5c"
          />
          {/* Little fish */}
          <g className="ambient-drift" style={{ ['--dx' as string]: '28px', ['--dy' as string]: '-8px', ['--dur' as string]: '5.2s' }}>
            <ellipse cx="280" cy="210" rx="28" ry="15" fill="#ff9f43" />
            <polygon points="252,210 232,196 232,224" fill="#ff9f43" />
            <circle cx="294" cy="206" r="3" fill="#1f2a2e" />
          </g>
          <g className="ambient-drift" style={{ ['--dx' as string]: '-24px', ['--dy' as string]: '10px', ['--dur' as string]: '4.8s' }}>
            <ellipse cx="990" cy="180" rx="24" ry="13" fill="#ffe066" />
            <polygon points="1014,180 1032,168 1032,192" fill="#ffe066" />
            <circle cx="976" cy="176" r="2.8" fill="#1f2a2e" />
          </g>
          <Bench wood="#8d6e4c" woodSh="#685035" cushion="#84c3ce" cushionHi="#a8dce5" cushionSh="#609ea9" />
        </g>
      );

    /* 8. Espaço */
    case 8:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="720" fill="#1d2240" />
          {/* Stars */}
          {[
            [80, 70], [210, 140], [340, 62], [490, 120], [640, 50], [820, 100], [980, 60], [1160, 130], [140, 310], [1080, 290], [610, 240],
          ].map(([sx, sy], i) => (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={i % 3 === 0 ? 4.5 : 2.8}
              fill="#fff7d6"
              className="ambient-flicker"
              style={{ ['--dur' as string]: `${2 + (i % 3)}s`, ['--delay' as string]: `${i * 0.25}s` }}
            />
          ))}
          {/* Saturn-like planet */}
          <g transform="translate(210, 165)">
            <ellipse cx="0" cy="0" rx="92" ry="20" fill="none" stroke="#e6c48a" strokeWidth="10" transform="rotate(-18)" />
            <circle cx="0" cy="0" r="52" fill="#e08f5a" />
            <path d="M-48,-12 Q0,10 48,-12" fill="none" stroke="#c46b3b" strokeWidth="8" />
          </g>
          {/* Moon surface */}
          <path d="M0,505 Q320,475 640,500 T1280,492 L1280,720 L0,720 Z" fill="#b4bac9" />
          <ellipse cx="220" cy="616" rx="44" ry="15" fill="#949bad" />
          <ellipse cx="1040" cy="638" rx="56" ry="18" fill="#949bad" />
          {/* Rocket */}
          <g transform="translate(1060, 290)">
            <path d="M36,0 Q70,56 64,136 L8,136 Q2,56 36,0 Z" fill="#f0f4f8" />
            <path d="M36,0 Q56,30 60,48 L12,48 Q16,30 36,0 Z" fill="#d94e4e" />
            <circle cx="36" cy="84" r="16" fill="#52b6d9" stroke="#9aa5b5" strokeWidth="5" />
            <polygon points="8,110 -16,154 12,138" fill="#d94e4e" />
            <polygon points="64,110 88,154 60,138" fill="#d94e4e" />
            <polygon points="22,136 36,178 50,136" fill="#ffb84d" />
          </g>
          {/* Flag */}
          <g transform="translate(120, 410)">
            <line x1="0" y1="0" x2="0" y2="160" stroke="#e4e8f0" strokeWidth="6" />
            <rect x="3" y="4" width="66" height="42" rx="3" fill="#4f94d4" />
            <circle cx="36" cy="25" r="9" fill="#ffe169" />
          </g>
          <Bench wood="#6f788c" woodSh="#505769" cushion="#cfd6e6" cushionHi="#e6ebf5" cushionSh="#a3acc2" />
        </g>
      );

    /* 9. Circo */
    case 9:
      return (
        <g>
          {/* Circus stripes */}
          {Array.from({ length: 16 }, (_, i) => (
            <rect key={i} x={i * 80} y="0" width="80" height="530" fill={i % 2 ? '#a82f3c' : '#f4e3c1'} />
          ))}
          {/* Top curtain scallops */}
          <path d="M0,0 L1280,0 L1280,96 Q1200,148 1120,96 T960,96 T800,96 T640,96 T480,96 T320,96 T160,96 T0,96 Z" fill="#85202b" />
          {/* Sawdust ring */}
          <rect x="0" y="510" width="1280" height="210" fill="#e8c78a" />
          <ellipse cx="640" cy="600" rx="580" ry="70" fill="#f5dca8" stroke="#c93e3e" strokeWidth="10" />
          {/* Circus ball on left */}
          <g transform="translate(148, 560)">
            <circle cx="0" cy="0" r="56" fill="#3a89c9" />
            <path d="M-56,0 A56,56 0 0,1 56,0 Z" fill="#f5c946" />
            <circle cx="0" cy="0" r="14" fill="#d93e3e" />
          </g>
          {/* Unicycle on right */}
          <g transform="translate(1090, 520)">
            <circle cx="32" cy="84" r="38" fill="none" stroke="#363230" strokeWidth="8" />
            <line x1="32" y1="84" x2="32" y2="12" stroke="#c93e3e" strokeWidth="7" />
            <ellipse cx="32" cy="10" rx="22" ry="8" fill="#8a4b2a" />
          </g>
          <Bench wood="#b83b3b" woodSh="#8a2828" cushion="#f4c754" cushionHi="#ffe085" cushionSh="#c99c30" />
        </g>
      );

    /* 10. Cozinha */
    case 10:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="535" fill="#f4e7cf" />
          {/* Upper cabinets */}
          <rect x="80" y="42" width="260" height="170" rx="8" fill="#8eb4ab" />
          <rect x="96" y="58" width="110" height="138" rx="4" fill="#a2c7be" />
          <rect x="216" y="58" width="110" height="138" rx="4" fill="#a2c7be" />
          <rect x="940" y="42" width="260" height="170" rx="8" fill="#8eb4ab" />
          <rect x="956" y="58" width="110" height="138" rx="4" fill="#a2c7be" />
          <rect x="1076" y="58" width="110" height="138" rx="4" fill="#a2c7be" />
          {/* Center window */}
          <rect x="550" y="48" width="180" height="156" rx="8" fill="#c9a77c" />
          <rect x="562" y="60" width="156" height="132" rx="4" fill="#cde8f5" />
          {/* Counter back & shelf */}
          <rect x="0" y="440" width="1280" height="96" fill="#d8cbb2" />
          {/* Checkered floor */}
          <rect x="0" y="535" width="1280" height="185" fill="#faf4e8" />
          {Array.from({ length: 4 }, (_, row) =>
            Array.from({ length: 16 }, (_, col) =>
              (row + col) % 2 === 0 ? (
                <rect key={`${row}-${col}`} x={col * 80} y={535 + row * 48} width="80" height="48" fill="#8aa39d" opacity="0.55" />
              ) : null
            )
          )}
          {/* Cooking pot on left */}
          <g transform="translate(88, 520)">
            <rect x="0" y="20" width="110" height="72" rx="14" fill="#d96b4e" />
            <ellipse cx="55" cy="20" rx="55" ry="12" fill="#e8876b" />
            <rect x="38" y="4" width="34" height="12" rx="5" fill="#5e544d" />
          </g>
          {/* Milk bowl on right */}
          <g transform="translate(1090, 586)">
            <path d="M0,0 L12,38 Q50,48 88,38 L100,0 Z" fill="#5698b8" />
            <ellipse cx="50" cy="0" rx="50" ry="12" fill="#fffdf7" />
          </g>
          <Bench wood="#c9935b" woodSh="#9c6f3e" cushion="#e8d8be" cushionHi="#f6ebd9" cushionSh="#c7b292" />
        </g>
      );

    /* 11. Chuva na rua */
    case 11:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="510" fill="#788d9c" />
          {/* Dark clouds */}
          <g fill="#5b6f7e">
            <ellipse cx="220" cy="90" rx="120" ry="44" />
            <ellipse cx="640" cy="70" rx="160" ry="52" />
            <ellipse cx="1050" cy="96" rx="130" ry="46" />
          </g>
          {/* Low buildings */}
          <rect x="0" y="250" width="220" height="270" fill="#586978" />
          <rect x="240" y="300" width="180" height="220" fill="#637887" />
          <rect x="860" y="290" width="190" height="230" fill="#637887" />
          <rect x="1060" y="230" width="220" height="290" fill="#526270" />
          {/* Warm glowing windows */}
          {[42, 114, 1094, 1168].map((wx) => (
            <rect key={wx} x={wx} y="305" width="38" height="48" rx="4" fill="#ffe194" opacity="0.82" />
          ))}
          {/* Wet sidewalk */}
          <rect x="0" y="510" width="1280" height="210" fill="#596670" />
          <ellipse cx="280" cy="645" rx="90" ry="18" fill="#89a8bf" opacity="0.7" />
          <ellipse cx="980" cy="660" rx="108" ry="20" fill="#89a8bf" opacity="0.7" />
          {/* Street lamp */}
          <g transform="translate(150, 175)">
            <rect x="0" y="48" width="12" height="330" fill="#2d3840" />
            <circle cx="6" cy="36" r="28" fill="#ffe799" opacity="0.32" />
            <circle cx="6" cy="36" r="14" fill="#fff3c4" />
          </g>
          {/* Mailbox */}
          <g transform="translate(1090, 495)">
            <rect x="26" y="44" width="12" height="90" fill="#4f3d33" />
            <path d="M0,46 L0,20 Q32,-12 64,20 L64,46 Z" fill="#c9463e" />
            <rect x="16" y="24" width="32" height="8" rx="2" fill="#7a2420" />
          </g>
          <Bench wood="#7d6452" woodSh="#594638" cushion="#a9b7c2" cushionHi="#c2d0db" cushionSh="#8594a1" />
        </g>
      );

    /* 12. Outono no parque */
    case 12:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="510" fill="#f0d1a8" />
          {/* Autumn trees */}
          {[140, 1140].map((tx, i) => (
            <g key={tx}>
              <rect x={tx - 24} y="220" width="48" height="310" fill="#6b4428" />
              <circle cx={tx} cy="190" r="120" fill={i === 0 ? '#d96b27' : '#e0892c'} />
              <circle cx={tx - 60} cy="230" r="76" fill="#c94c24" />
              <circle cx={tx + 60} cy="220" r="72" fill="#ebad34" />
            </g>
          ))}
          {/* Ground full of dry leaves */}
          <rect x="0" y="510" width="1280" height="210" fill="#c97a3e" />
          <ellipse cx="640" cy="645" rx="520" ry="60" fill="#d9964e" opacity="0.6" />
          {/* Leaning bicycle on right */}
          <g transform="translate(1010, 508)">
            <circle cx="30" cy="70" r="32" fill="none" stroke="#362c26" strokeWidth="6" />
            <circle cx="122" cy="70" r="32" fill="none" stroke="#362c26" strokeWidth="6" />
            <path d="M30,70 L66,28 L108,28 L122,70 M66,28 L76,70 L30,70" fill="none" stroke="#b83b3b" strokeWidth="6" strokeLinecap="round" />
          </g>
          <Bench wood="#9c6132" woodSh="#734521" cushion="#d8b489" cushionHi="#ebd0aa" cushionSh="#b59065" />
        </g>
      );

    /* 13. Castelo */
    case 13:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="515" fill="#897a99" />
          {/* Towers */}
          <rect x="80" y="130" width="140" height="390" fill="#cfc7d4" />
          <polygon points="62,135 150,24 238,135" fill="#5e437a" />
          <rect x="1060" y="130" width="140" height="390" fill="#cfc7d4" />
          <polygon points="1042,135 1130,24 1218,135" fill="#5e437a" />
          {/* Flags */}
          <polygon points="150,24 210,40 150,56" fill="#d9a13b" />
          <polygon points="1130,24 1190,40 1130,56" fill="#d9a13b" />
          {/* Castle courtyard stone */}
          <rect x="0" y="515" width="1280" height="205" fill="#9c96a3" />
          {/* Shield */}
          <g transform="translate(150, 320)">
            <path d="M-36,0 L36,0 L36,44 Q0,88 -36,44 Z" fill="#b8323f" stroke="#e8c254" strokeWidth="6" />
          </g>
          {/* Torch */}
          <g transform="translate(1130, 300)">
            <rect x="-6" y="0" width="12" height="54" fill="#593f2e" />
            <path d="M0,-28 Q16,-8 0,6 Q-16,-8 0,-28 Z" fill="#ffad33" className="ambient-flicker" />
          </g>
          {/* Little sleeping dragon */}
          <g transform="translate(1070, 610)">
            <ellipse cx="0" cy="0" rx="54" ry="30" fill="#6aa368" />
            <circle cx="-38" cy="-12" r="20" fill="#6aa368" />
            <path d="M-46,-14 q6,-5 12,0" stroke="#1e2d1e" strokeWidth="2.5" fill="none" />
            <path d="M48,2 q30,-10 38,-32" stroke="#6aa368" strokeWidth="14" strokeLinecap="round" fill="none" />
          </g>
          <Bench wood="#7d6754" woodSh="#574638" cushion="#a9708e" cushionHi="#c28ba8" cushionSh="#85526d" />
        </g>
      );

    /* 14. Festa junina */
    case 14:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="515" fill="#2e3a59" />
          <circle cx="1090" cy="112" r="46" fill="#fff2ba" />
          {/* Paper lantern balloon */}
          <g transform="translate(210, 185)" className="ambient-drift" style={{ ['--dy' as string]: '-16px', ['--dur' as string]: '6s' }}>
            <polygon points="0,-58 40,0 0,58 -40,0" fill="#f08a38" />
            <polygon points="0,-58 20,0 0,58 -20,0" fill="#ffd95a" />
            <rect x="-12" y="58" width="24" height="12" fill="#b8323f" />
          </g>
          {/* Bunting flags */}
          {[90, 190].map((fy, row) => (
            <g key={fy}>
              <path d={`M0,${fy} Q640,${fy + 78} 1280,${fy}`} fill="none" stroke="#f3e9d2" strokeWidth="3" />
              {Array.from({ length: 18 }, (_, i) => {
                const bx = i * 72 + 12;
                const t = bx / 1280;
                const by = fy + 4 * 78 * t * (1 - t);
                const cols = ['#e04f3e', '#f5c23d', '#4fb06d', '#3e92cc', '#e87ca0'];
                return <polygon key={i} points={`${bx},${by} ${bx + 44},${by} ${bx + 22},${by + 48}`} fill={cols[(i + row) % cols.length]} />;
              })}
            </g>
          ))}
          {/* Packed dirt ground */}
          <rect x="0" y="515" width="1280" height="205" fill="#a8794d" />
          {/* Bonfire */}
          <g transform="translate(150, 560)">
            <rect x="-44" y="42" width="88" height="16" rx="6" fill="#5e391e" transform="rotate(-12)" />
            <rect x="-44" y="42" width="88" height="16" rx="6" fill="#4f2f18" transform="rotate(12)" />
            <path d="M0,-38 Q38,16 0,48 Q-38,16 0,-38 Z" fill="#f06f2b" className="ambient-flicker" />
            <path d="M0,-12 Q18,20 0,44 Q-18,20 0,-12 Z" fill="#ffe15c" className="ambient-flicker" />
          </g>
          {/* Barraca striped booth edge on right */}
          <g transform="translate(1070, 320)">
            <rect x="10" y="60" width="180" height="180" fill="#8f5b34" />
            <polygon points="0,64 100,0 200,64" fill="#d94e3e" />
            <rect x="0" y="136" width="200" height="18" fill="#f3e6cf" />
          </g>
          <Bench wood="#b5773c" woodSh="#8a5627" cushion="#e8c88d" cushionHi="#f6dcab" cushionSh="#c4a266" />
        </g>
      );

    /* 15. Natal */
    case 15:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="535" fill="#2d5342" />
          {/* Snowy window */}
          <g transform="translate(565, 58)">
            <rect x="0" y="0" width="150" height="160" rx="8" fill="#c9a77c" />
            <rect x="10" y="10" width="130" height="140" fill="#2b4560" />
            <circle cx="52" cy="54" r="4" fill="#ffffff" />
            <circle cx="96" cy="88" r="3" fill="#ffffff" />
            <circle cx="68" cy="118" r="3.5" fill="#ffffff" />
            <rect x="71" y="10" width="8" height="140" fill="#c9a77c" />
          </g>
          {/* Decorated Christmas tree */}
          <g transform="translate(148, 220)">
            <rect x="-18" y="290" width="36" height="58" fill="#704426" />
            <polygon points="0,0 -74,116 74,116" fill="#3a8552" />
            <polygon points="0,78 -96,214 96,214" fill="#2c6e42" />
            <polygon points="0,154 -116,300 116,300" fill="#3a8552" />
            <circle cx="0" cy="-4" r="14" fill="#ffcf40" />
            {[
              [-28, 84, '#e04848'], [26, 100, '#ffcf40'], [-40, 174, '#4ea3d9'], [38, 186, '#e04848'], [0, 240, '#ffcf40'], [-62, 268, '#f08aa8'], [60, 266, '#4ea3d9'],
            ].map(([bx, by, col], i) => (
              <circle key={i} cx={bx as number} cy={by as number} r="10" fill={col as string} />
            ))}
          </g>
          {/* Fireplace with stockings on right */}
          <g transform="translate(1030, 320)">
            <rect x="0" y="0" width="190" height="220" rx="8" fill="#9c4c3c" />
            <rect x="-14" y="0" width="218" height="22" rx="4" fill="#754c2e" />
            <rect x="44" y="110" width="102" height="110" rx="46" fill="#2e2320" />
            <path d="M95,146 Q116,184 95,212 Q74,184 95,146 Z" fill="#ff9e38" className="ambient-flicker" />
            {/* Stockings */}
            {[46, 118].map((sx) => (
              <path key={sx} d={`M${sx},22 L${sx + 24},22 L${sx + 24},68 Q${sx + 24},84 ${sx + 38},84 L${sx + 38},98 L${sx},98 Z`} fill="#c92e3e" />
            ))}
          </g>
          {/* Red carpet */}
          <rect x="0" y="535" width="1280" height="185" fill="#9c2934" />
          {/* Gifts */}
          <rect x="92" y="566" width="66" height="62" rx="4" fill="#f5c946" />
          <rect x="120" y="566" width="10" height="62" fill="#c92e3e" />
          <rect x="172" y="582" width="54" height="46" rx="4" fill="#4692c9" />
          <rect x="194" y="582" width="10" height="46" fill="#fff5d9" />
          <Bench wood="#995d32" woodSh="#704221" cushion="#f0e4d0" cushionHi="#fcf4e8" cushionSh="#cfc0a5" />
        </g>
      );

    /* 16. Páscoa */
    case 16:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="495" fill="#dbeee2" />
          <circle cx="1090" cy="112" r="50" fill="#ffe680" />
          {/* White picket fence */}
          <rect x="0" y="425" width="1280" height="10" fill="#ffffff" />
          {Array.from({ length: 22 }, (_, i) => (
            <path key={i} d={`M${i * 60 + 12},496 L${i * 60 + 12},392 L${i * 60 + 28},374 L${i * 60 + 44},392 L${i * 60 + 44},496 Z`} fill="#ffffff" />
          ))}
          <rect x="0" y="495" width="1280" height="225" fill="#95c97a" />
          {/* Colorful Easter eggs */}
          {[
            [110, 620, '#f58aa8'], [166, 636, '#ffe066'], [1100, 616, '#8ac6f5'], [1156, 632, '#c89cf5'],
          ].map(([ex, ey, col], i) => (
            <ellipse key={i} cx={ex as number} cy={ey as number} rx="22" ry="30" fill={col as string} />
          ))}
          {/* Basket */}
          <g transform="translate(1015, 535)">
            <path d="M12,30 Q62,-32 112,30" fill="none" stroke="#b57f46" strokeWidth="10" />
            <path d="M0,30 L12,92 Q62,102 112,92 L124,30 Z" fill="#c99357" />
          </g>
          <Bench wood="#cfa578" woodSh="#a67e52" cushion="#f4e6f2" cushionHi="#fcf5fb" cushionSh="#d4c0d1" />
        </g>
      );

    /* 17. Escola */
    case 17:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="535" fill="#e9dfc7" />
          {/* Chalkboard */}
          <rect x="330" y="42" width="620" height="240" rx="10" fill="#a87648" />
          <rect x="348" y="60" width="584" height="204" rx="4" fill="#2f5741" />
          <text x="640" y="150" textAnchor="middle" fill="#eef5e8" fontFamily="Fredoka, sans-serif" fontSize="38" opacity="0.88">
            A  B  C  ·  1  2  3
          </text>
          <path d="M510,204 Q640,224 770,198" fill="none" stroke="#eef5e8" strokeWidth="4" opacity="0.5" strokeDasharray="10 8" />
          {/* Map */}
          <rect x="86" y="70" width="176" height="148" rx="6" fill="#d9c6a0" stroke="#8c6844" strokeWidth="6" />
          <circle cx="152" cy="144" r="34" fill="#68a885" />
          <circle cx="204" cy="128" r="22" fill="#68a885" />
          {/* Bookshelf */}
          <g transform="translate(1030, 74)">
            <rect x="0" y="0" width="170" height="250" rx="6" fill="#9c6a3e" />
            <rect x="14" y="20" width="142" height="90" fill="#704929" />
            <rect x="24" y="40" width="22" height="70" fill="#d94e4e" />
            <rect x="50" y="30" width="24" height="80" fill="#4e8cd9" />
            <rect x="78" y="48" width="22" height="62" fill="#f0b63e" />
            <rect x="14" y="130" width="142" height="90" fill="#704929" />
            <rect x="30" y="150" width="28" height="70" fill="#62a86f" />
            <rect x="64" y="140" width="24" height="80" fill="#d97d4e" />
          </g>
          {/* Wooden floor */}
          <rect x="0" y="535" width="1280" height="185" fill="#c99b68" />
          {Array.from({ length: 6 }, (_, i) => (
            <line key={i} x1="0" y1={560 + i * 32} x2="1280" y2={560 + i * 32} stroke="#a87c4a" strokeWidth="2" />
          ))}
          {/* Globe & apple on small side desk */}
          <g transform="translate(116, 515)">
            <rect x="0" y="52" width="110" height="14" rx="4" fill="#9c6a3e" />
            <circle cx="38" cy="24" r="24" fill="#4f99c9" />
            <circle cx="84" cy="40" r="14" fill="#d93e3e" />
            <path d="M84,26 q4,-10 10,-6" stroke="#4f8f46" strokeWidth="4" fill="none" />
          </g>
          <Bench wood="#b5814b" woodSh="#8c5f32" cushion="#e2cfb0" cushionHi="#f0e1c7" cushionSh="#c0aa88" />
        </g>
      );

    /* 18. Parque de diversões */
    case 18:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="515" fill="#f7d9e3" />
          {/* Ferris wheel */}
          <g transform="translate(260, 260)">
            <line x1="0" y1="0" x2="-92" y2="270" stroke="#7d6473" strokeWidth="10" />
            <line x1="0" y1="0" x2="92" y2="270" stroke="#7d6473" strokeWidth="10" />
            <g className="ambient-spin" style={{ ['--dur' as string]: '28s' }}>
              <circle cx="0" cy="0" r="150" fill="none" stroke="#ffffff" strokeWidth="10" />
              {Array.from({ length: 8 }, (_, i) => {
                const a = (i * Math.PI) / 4;
                const gx = Math.cos(a) * 150;
                const gy = Math.sin(a) * 150;
                const cols = ['#e8687f', '#f5c23d', '#5eb3d6', '#72c48a'];
                return (
                  <g key={i}>
                    <line x1="0" y1="0" x2={gx} y2={gy} stroke="#ffffff" strokeWidth="4" />
                    <circle cx={gx} cy={gy} r="18" fill={cols[i % cols.length]} />
                  </g>
                );
              })}
            </g>
            <circle cx="0" cy="0" r="18" fill="#f5c23d" />
          </g>
          {/* Colorful sidewalk */}
          <rect x="0" y="515" width="1280" height="205" fill="#e8c8d8" />
          <rect x="0" y="515" width="1280" height="22" fill="#f5e1eb" />
          {/* Popcorn cart on right */}
          <g transform="translate(1048, 495)">
            <rect x="0" y="18" width="112" height="90" rx="8" fill="#d93e4e" />
            <rect x="0" y="18" width="112" height="32" fill="#fff5e6" />
            <circle cx="24" cy="112" r="24" fill="#3a3230" />
            <circle cx="88" cy="112" r="24" fill="#3a3230" />
            <rect x="20" y="-12" width="72" height="28" rx="14" fill="#ffe680" />
          </g>
          {/* Floating park balloons */}
          {[
            [1020, 160, '#f05a7e'],
            [1078, 128, '#4eb3d9'],
            [1132, 174, '#ffcf40'],
          ].map(([bx, by, col], i) => (
            <g key={i} className="ambient-drift" style={{ ['--dy' as string]: '-14px', ['--dur' as string]: `${4 + i}s` }}>
              <line x1={bx as number} y1={(by as number) + 34} x2={bx as number} y2={(by as number) + 120} stroke="#ffffff" strokeWidth="2.5" />
              <ellipse cx={bx as number} cy={by as number} rx="26" ry="34" fill={col as string} />
            </g>
          ))}
          <Bench wood="#d97c8c" woodSh="#b05666" cushion="#fff0f4" cushionHi="#ffffff" cushionSh="#e0c2ca" />
        </g>
      );

    /* 19. Deserto */
    case 19:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="440" fill="#f7dca4" />
          <circle cx="640" cy="146" r="84" fill="#ffb845" />
          {/* Dunes */}
          <path d="M0,435 Q280,290 620,415 T1280,370 L1280,540 L0,540 Z" fill="#e6a965" />
          <path d="M0,490 Q340,440 680,498 T1280,468 L1280,720 L0,720 Z" fill="#f0c27d" />
          {/* Cactus on left */}
          <g transform="translate(148, 390)">
            <rect x="-20" y="0" width="40" height="190" rx="20" fill="#5b9154" />
            <path d="M-20,96 L-56,96 L-56,42" fill="none" stroke="#5b9154" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20,124 L56,124 L56,70" fill="none" stroke="#5b9154" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* Small oasis on right */}
          <g transform="translate(1090, 560)">
            <ellipse cx="0" cy="60" rx="92" ry="30" fill="#46a3bd" />
            <path d="M40,40 Q56,-30 34,-120" fill="none" stroke="#8f6138" strokeWidth="16" strokeLinecap="round" />
            <ellipse cx="0" cy="-118" rx="46" ry="14" fill="#54964c" transform="rotate(-18 0 -118)" />
            <ellipse cx="64" cy="-112" rx="46" ry="14" fill="#54964c" transform="rotate(24 64 -112)" />
          </g>
          <Bench wood="#b57a44" woodSh="#8a5a2f" cushion="#ebd0a4" cushionHi="#f7e4c3" cushionSh="#c7aa7b" />
        </g>
      );

    /* 20. Volta pra casa (final, luz de fim de tarde) */
    case 20:
    default:
      return (
        <g>
          <rect x="0" y="0" width="1280" height="632" fill="#d7a98a" />
          <rect x="0" y="618" width="1280" height="16" fill="#be8e70" />
          <rect x="0" y="632" width="1280" height="88" fill="#c79e79" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x="0" y={640 + i * 10} width="1280" height="4" fill={i % 2 ? '#ad825d' : '#dfb995'} />
          ))}
          <LivingRoomProps evening />
        </g>
      );
  }
};
