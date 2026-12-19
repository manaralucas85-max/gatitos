import React from 'react';
import { CATS, type CatProfile, type SceneData, type SceneItem } from '../data/scenes';
import { SceneBackdrop } from './SceneBackdrop';
import { FeltCat } from './FeltCat';
import { ParticlesLayer } from './ParticlesLayer';

export type ShowPhase = 'IDLE' | 'CROUCH' | 'JUMP' | 'FALL' | 'LAND' | 'CELEBRATE' | 'SLEEP';

interface StageProps {
  scene: SceneData;
  activeItem: SceneItem;
  phase: ShowPhase;
  scarfColors: Record<CatProfile['id'], string>;
  collectedItemIds: string[];
  latestItemId: string | null;
  speakingCats: Record<CatProfile['id'], boolean>;
  burstKey: number;
  paused: boolean;
  showAriaCaption: boolean;
  captionText: string | null;
  onTapCat: (catId: CatProfile['id']) => void;
  fullscreenRef?: React.RefObject<HTMLDivElement | null>;
}

const PHASE_CLASS: Record<ShowPhase, string> = {
  IDLE: '',
  CROUCH: 'phase-crouch',
  JUMP: 'phase-jump',
  FALL: 'phase-fall',
  LAND: 'phase-land',
  CELEBRATE: 'phase-celebrate',
  SLEEP: 'phase-sleep',
};

export const Stage: React.FC<StageProps> = ({
  scene,
  activeItem,
  phase,
  scarfColors,
  collectedItemIds,
  latestItemId,
  speakingCats,
  burstKey,
  paused,
  showAriaCaption,
  captionText,
  onTapCat,
  fullscreenRef,
}) => {
  const isSleeping = phase === 'SLEEP';
  const lookingAtCamera = phase === 'CELEBRATE' || phase === 'IDLE';

  return (
    <div
      ref={fullscreenRef}
      className="relative w-full aspect-video rounded-2xl overflow-hidden select-none shadow-sm"
      style={{ backgroundColor: scene.corDominante }}
    >
      <svg
        viewBox="0 0 1280 720"
        className={`block w-full h-full ${PHASE_CLASS[phase]} ${paused ? 'paused-all' : ''}`}
        role="group"
        aria-label={`Cenário ${scene.id}: ${scene.nome}. Três gatos de feltro: Pipoca, Fumaça e Caramelo vestindo ${collectedItemIds.length} itens.`}
      >
        <defs>
          <filter id="felt" x="-8%" y="-6%" width="116%" height="112%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.12 0.34" numOctaves="2" seed="7" result="rows" />
            <feColorMatrix
              in="rows"
              type="matrix"
              values="0 0 0 0 0.10  0 0 0 0 0.07  0 0 0 0 0.05  0 0 0 -0.6 0.28"
              result="rowShade"
            />
            <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="3" result="fuzz" />
            <feColorMatrix
              in="fuzz"
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.7 -0.28"
              result="fuzzLight"
            />
            <feMerge result="tex">
              <feMergeNode in="rowShade" />
              <feMergeNode in="fuzzLight" />
            </feMerge>
            <feComposite in="tex" in2="SourceAlpha" operator="in" result="texIn" />
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="texIn" />
            </feMerge>
          </filter>
        </defs>

        {/* Scene Backdrop */}
        <g key={scene.id} className="stage-flash">
          <SceneBackdrop sceneId={scene.id} />
        </g>

        {/* Shadows under cats */}
        <g>
          {CATS.map((cat) => (
            <ellipse
              key={cat.id}
              cx={cat.x}
              cy="460"
              rx="48"
              ry="7"
              fill="var(--drop)"
              className="cat-shadow"
            />
          ))}
        </g>

        {/* The 3 Felt Cats */}
        <g>
          {CATS.map((cat) => (
            <FeltCat
              key={cat.id}
              cat={cat}
              scarfColor={scarfColors[cat.id]}
              collectedItemIds={collectedItemIds}
              latestItemId={latestItemId}
              speaking={speakingCats[cat.id]}
              sleeping={isSleeping}
              lookingAtCamera={lookingAtCamera}
              paused={paused}
              onTap={onTapCat}
            />
          ))}
        </g>

        {/* Particles (burst dust/stars, ambient snow/rain/bubbles/petals, sleeping Zzz) */}
        <ParticlesLayer tema={scene.particulaTema} burstKey={burstKey} sleeping={isSleeping} />
      </svg>

      {/* Subtle YouTube Kids Aria Spoken Caption overlay */}
      {showAriaCaption && (captionText || isSleeping) && (
        <div
          key={captionText || 'sleep'}
          className="caption-enter pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 max-w-[85%] px-5 py-2.5 rounded-xl bg-black/60 backdrop-blur-xs text-white text-center"
        >
          <p className="font-display text-lg sm:text-2xl font-semibold leading-tight tracking-tight m-0">
            {isSleeping
              ? 'Boa noite, gatinhos…'
              : captionText}
          </p>
        </div>
      )}

      {/* Minimal corner scene label for YouTube recording */}
      <div
        className="pointer-events-none absolute top-4 left-4 px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold tabular-nums"
        style={{
          backgroundColor: 'rgba(18, 24, 28, 0.45)',
          color: '#ffffff',
        }}
      >
        {String(scene.id).padStart(2, '0')}/20 · {scene.nome}
        {activeItem.nomeFalado ? ` · ${activeItem.nomeFalado}` : ''}
      </div>
    </div>
  );
};
