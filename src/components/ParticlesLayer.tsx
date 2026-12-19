import React, { useMemo } from 'react';
import type { SceneData } from '../data/scenes';

interface ParticlesLayerProps {
  tema: SceneData['particulaTema'];
  burstKey: number;
  sleeping?: boolean;
}

const BURST_COLORS: Record<SceneData['particulaTema'], string[]> = {
  poeira: ['#f2eadc', '#e0d3bd', '#ffffff'],
  petalas: ['#f799b4', '#ffd85e', '#ffffff', '#b5d99c'],
  areia: ['#f7dca4', '#ffffff', '#75d3e8'],
  neve: ['#ffffff', '#dceefa', '#b9d8ed'],
  palha: ['#f2cb68', '#e3a64b', '#ffffff'],
  folhas: ['#8ac476', '#d98a3b', '#f5e88a'],
  bolhas: ['#a8e9fa', '#ffffff', '#74cde8'],
  estrelas: ['#ffe670', '#ffffff', '#a3c8ff'],
  confete: ['#e04f3e', '#f5c23d', '#4fb06d', '#3e92cc'],
  faiscas: ['#ffe175', '#ffffff', '#f59c7f'],
  gotas: ['#9bd8f0', '#cfeefa', '#ffffff'],
  outono: ['#d96b27', '#f0a63a', '#c94c24'],
  dourado: ['#ffd85e', '#fff4ba', '#e8a83e'],
  bandeirinhas: ['#e04f3e', '#f5c23d', '#4fb06d', '#3e92cc'],
  brilho: ['#ffdf66', '#ffffff', '#e85d6c'],
  ovinhos: ['#f58aa8', '#ffe066', '#8ac6f5', '#c89cf5'],
  giz: ['#ffffff', '#f2e8cf', '#a6d49f'],
  baloes: ['#f05a7e', '#4eb3d9', '#ffcf40', '#7fd196'],
  deserto: ['#f5c982', '#ffe6b5', '#ffffff'],
  zzz: ['#f7ebcf', '#e8d0f2', '#ffe3a8'],
};

export const ParticlesLayer: React.FC<ParticlesLayerProps> = ({ tema, burstKey, sleeping }) => {
  const burstParticles = useMemo(() => {
    const colors = BURST_COLORS[tema] || BURST_COLORS.poeira;
    const anchors = [410, 640, 870];
    const items: {
      id: string;
      x: number;
      y: number;
      tx: number;
      ty: number;
      dur: number;
      size: number;
      color: string;
      star: boolean;
      rot: number;
    }[] = [];

    anchors.forEach((ax, ci) => {
      for (let i = 0; i < 9; i++) {
        const angle = ((i / 9) * Math.PI * 2) + (ci * 0.4);
        const dist = 58 + ((i * 23 + ci * 17) % 68);
        items.push({
          id: `${burstKey}-${ci}-${i}`,
          x: ax + (Math.cos(angle) * 28),
          y: 458,
          tx: Math.cos(angle) * dist,
          ty: -Math.abs(Math.sin(angle) * dist * 0.85) - 18,
          dur: 0.65 + (i % 4) * 0.14,
          size: 7 + (i % 3) * 4,
          color: colors[(i + ci) % colors.length],
          star: i % 2 === 0 && tema !== 'poeira' && tema !== 'bolhas',
          rot: (i % 2 === 0 ? 1 : -1) * (90 + i * 22),
        });
      }
    });
    return items;
  }, [tema, burstKey]);

  const ambientCount = tema === 'gotas' ? 24 : tema === 'neve' ? 20 : tema === 'bolhas' ? 14 : 0;

  return (
    <g pointerEvents="none">
      {/* Ambient rain, snow, bubbles, autumn leaves, petals */}
      {tema === 'gotas' &&
        Array.from({ length: ambientCount }, (_, i) => (
          <line
            key={`rain-${i}`}
            x1={(i * 58 + 20) % 1280}
            y1="0"
            x2={((i * 58 + 20) % 1280) - 14}
            y2="28"
            stroke="#d4edf7"
            strokeWidth="2.8"
            strokeLinecap="round"
            className="ambient-fall"
            style={{
              ['--dur' as string]: `${1.1 + (i % 4) * 0.25}s`,
              ['--delay' as string]: `${-(i * 0.35)}s`,
              ['--dx' as string]: '-90px',
              ['--rot' as string]: '0deg',
              ['--op' as string]: '0.72',
            }}
          />
        ))}

      {tema === 'neve' &&
        Array.from({ length: ambientCount }, (_, i) => (
          <circle
            key={`snow-${i}`}
            cx={(i * 68 + 18) % 1280}
            cy="0"
            r={3.5 + (i % 3) * 2}
            fill="#ffffff"
            className="ambient-fall"
            style={{
              ['--dur' as string]: `${5.5 + (i % 4) * 1.4}s`,
              ['--delay' as string]: `${-(i * 0.6)}s`,
              ['--dx' as string]: `${i % 2 ? 42 : -36}px`,
              ['--rot' as string]: '90deg',
              ['--op' as string]: '0.88',
            }}
          />
        ))}

      {tema === 'bolhas' &&
        Array.from({ length: ambientCount }, (_, i) => (
          <circle
            key={`bub-${i}`}
            cx={(i * 94 + 42) % 1280}
            cy="680"
            r={6 + (i % 4) * 3.5}
            fill="rgba(255,255,255,0.22)"
            stroke="#ccf4ff"
            strokeWidth="2"
            className="ambient-rise"
            style={{
              ['--dur' as string]: `${5 + (i % 4) * 1.3}s`,
              ['--delay' as string]: `${-(i * 0.7)}s`,
              ['--dx' as string]: `${i % 2 ? 22 : -22}px`,
            }}
          />
        ))}

      {(tema === 'petalas' || tema === 'outono') &&
        Array.from({ length: 12 }, (_, i) => (
          <ellipse
            key={`lf-${i}`}
            cx={(i * 110 + 30) % 1280}
            cy="0"
            rx="10"
            ry="5.5"
            fill={tema === 'outono' ? (i % 2 ? '#e06e2b' : '#f0b63a') : (i % 2 ? '#f7a8be' : '#fff5f8')}
            className="ambient-fall"
            style={{
              ['--dur' as string]: `${6.5 + (i % 4) * 1.2}s`,
              ['--delay' as string]: `${-(i * 0.8)}s`,
              ['--dx' as string]: `${i % 2 ? 68 : -54}px`,
              ['--rot' as string]: '220deg',
              ['--op' as string]: '0.85',
            }}
          />
        ))}

      {/* Landing burst dust & themed stars */}
      {burstKey > 0 &&
        burstParticles.map((p) =>
          p.star ? (
            <path
              key={p.id}
              d={`M${p.x},${p.y - p.size} L${p.x + p.size * 0.3},${p.y - p.size * 0.3} L${p.x + p.size},${p.y} L${p.x + p.size * 0.3},${p.y + p.size * 0.3} L${p.x},${p.y + p.size} L${p.x - p.size * 0.3},${p.y + p.size * 0.3} L${p.x - p.size},${p.y} L${p.x - p.size * 0.3},${p.y - p.size * 0.3} Z`}
              fill={p.color}
              className="burst-particle"
              style={{
                ['--tx' as string]: `${p.tx}px`,
                ['--ty' as string]: `${p.ty}px`,
                ['--dur' as string]: `${p.dur}s`,
                ['--rot' as string]: `${p.rot}deg`,
              }}
            />
          ) : (
            <circle
              key={p.id}
              cx={p.x}
              cy={p.y}
              r={p.size}
              fill={p.color}
              className="burst-particle"
              style={{
                ['--tx' as string]: `${p.tx}px`,
                ['--ty' as string]: `${p.ty}px`,
                ['--dur' as string]: `${p.dur}s`,
                ['--rot' as string]: `${p.rot}deg`,
                ['--sc-end' as string]: '1.45',
              }}
            />
          )
        )}

      {/* Scene 20 Sleeping Zzz floating above all 3 cats */}
      {sleeping &&
        [445, 675, 905].map((zx, ci) => (
          <g key={`zzz-${zx}`} transform={`translate(${zx}, 148)`}>
            {[0, 1.1, 2.2].map((del, j) => (
              <text
                key={j}
                x={j * 10}
                y={0}
                fill="#fff5e0"
                fontFamily="Fredoka, sans-serif"
                fontWeight="600"
                fontSize={22 + j * 5}
                className="ambient-zzz"
                style={{ ['--delay' as string]: `${del + ci * 0.4}s` }}
              >
                Z
              </text>
            ))}
          </g>
        ))}
    </g>
  );
};
