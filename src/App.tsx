import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
  MessageSquare,
  Mic,
  Copy,
  Check,
  Music,
} from 'lucide-react';
import {
  CATS,
  SCARF_PALETTE,
  SCENES,
  SLOT_LABELS,
  getActiveItem,
  type CatProfile,
} from './data/scenes';
import { Stage, type ShowPhase } from './components/Stage';
import { soundEngine } from './audio/soundEngine';

type ActiveTab = 'palco' | 'cenarios' | 'figurino' | 'roteiro';

function buildScarfState(): Record<CatProfile['id'], string> {
  return {
    pipoca: SCARF_PALETTE[CATS[0].defaultScarf].color,
    fumaca: SCARF_PALETTE[CATS[1].defaultScarf].color,
    caramelo: SCARF_PALETTE[CATS[2].defaultScarf].color,
  };
}

export default function App() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [phase, setPhase] = useState<ShowPhase>('IDLE');
  const [autoPlay, setAutoPlay] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [ariaVoice, setAriaVoice] = useState(false);
  const [showCaption, setShowCaption] = useState(true);
  const [pausedMotion, setPausedMotion] = useState(false);
  const [stackMode, setStackMode] = useState<'empilhar' | 'slot'>('empilhar');
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('palco');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  // Alternative choices for scenes 4, 9, 11, 13
  const [useAltItem, setUseAltItem] = useState<Record<number, boolean>>({});
  const [scarfColors, setScarfColors] = useState<Record<CatProfile['id'], string>>(buildScarfState);
  const [speakingCats, setSpeakingCats] = useState<Record<CatProfile['id'], boolean>>({
    pipoca: false,
    fumaca: false,
    caramelo: false,
  });
  const [burstKey, setBurstKey] = useState(0);
  const [latestItemId, setLatestItemId] = useState<string | null>(null);
  const [captionText, setCaptionText] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const transitioningRef = useRef(false);
  const autoPlayRef = useRef(autoPlay);
  const ariaVoiceRef = useRef(ariaVoice);
  const useAltRef = useRef(useAltItem);

  autoPlayRef.current = autoPlay;
  ariaVoiceRef.current = ariaVoice;
  useAltRef.current = useAltItem;

  const scene = SCENES[sceneIndex];
  const activeItem = getActiveItem(scene, useAltItem);

  // Apply dark mode class to root element
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Respect prefers-reduced-motion on first mount
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setPausedMotion(true);
    }
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      clearTimers();
      soundEngine.stopAmbient();
    };
  }, []);

  // Sync sound engine enabled state
  useEffect(() => {
    soundEngine.setEnabled(soundOn);
  }, [soundOn]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const addTimer = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  // Compute accumulated costume items from scene 1 up to current scene
  const collectedItemIds = useMemo(() => {
    const slices = SCENES.slice(0, sceneIndex + 1).map((s) => getActiveItem(s, useAltItem));
    if (stackMode === 'empilhar') {
      return slices.map((it) => it.id);
    }
    const bySlot = new Map<string, string>();
    slices.forEach((it) => bySlot.set(it.slot, it.id));
    return Array.from(bySlot.values());
  }, [sceneIndex, useAltItem, stackMode]);

  const collectedDetails = useMemo(() => {
    return SCENES.slice(0, sceneIndex + 1).map((s) => ({
      sceneId: s.id,
      sceneName: s.nome,
      item: getActiveItem(s, useAltItem),
    }));
  }, [sceneIndex, useAltItem]);

  const triggerCatSpeak = useCallback((catId: CatProfile['id'], withAudio = true) => {
    const cat = CATS.find((c) => c.id === catId);
    if (!cat) return;
    setSpeakingCats((prev) => ({ ...prev, [catId]: false }));
    window.requestAnimationFrame(() => {
      setSpeakingCats((prev) => ({ ...prev, [catId]: true }));
    });
    if (withAudio) {
      soundEngine.meow(cat.pitch, 0);
    }
    addTimer(() => {
      setSpeakingCats((prev) => ({ ...prev, [catId]: false }));
    }, 1180);
  }, []);

  const triggerChoir = useCallback(() => {
    soundEngine.meowChoir();
    CATS.forEach((c, idx) => {
      addTimer(() => {
        setSpeakingCats((prev) => ({ ...prev, [c.id]: false }));
        window.requestAnimationFrame(() => {
          setSpeakingCats((prev) => ({ ...prev, [c.id]: true }));
        });
        addTimer(() => {
          setSpeakingCats((prev) => ({ ...prev, [c.id]: false }));
        }, 1180);
      }, idx * 140);
    });
  }, []);

  const performJumpToScene = useCallback(
    (targetIdx: number) => {
      if (targetIdx < 0 || targetIdx >= SCENES.length) return;
      if (transitioningRef.current) return;

      soundEngine.unlock();
      clearTimers();
      transitioningRef.current = true;
      setPausedMotion(false);
      setCaptionText(null);
      setLatestItemId(null);

      // 1. Crouch together
      setPhase('CROUCH');

      // 2. Leap up off top of screen
      addTimer(() => {
        soundEngine.playJump();
        setPhase('JUMP');
      }, 360);

      // 3. Swap scene & fall in from top
      addTimer(() => {
        setSceneIndex(targetIdx);
        soundEngine.startAmbient(SCENES[targetIdx].id);
        setPhase('FALL');
      }, 900);

      // 4. Felt squash-and-stretch landing + dust/stars + new costume item pop-in
      addTimer(() => {
        const nextScene = SCENES[targetIdx];
        const nextItem = getActiveItem(nextScene, useAltRef.current);

        soundEngine.playLandBounce();
        setPhase('LAND');
        setBurstKey((k) => k + 1);
        setLatestItemId(nextItem.id);

        const spokenLine =
          targetIdx === SCENES.length - 1
            ? `${nextScene.nome}! ${nextItem.nomeFalado}!`
            : `${nextScene.nome}! ${nextItem.nomeFalado.charAt(0).toUpperCase() + nextItem.nomeFalado.slice(1)}!`;

        setCaptionText(spokenLine);
        soundEngine.playItemChime();
        soundEngine.speakAria(spokenLine, ariaVoiceRef.current);
      }, 1440);

      // 5. Celebrate with meow choir — or settle into sleep on Scene 20
      addTimer(() => {
        if (targetIdx === SCENES.length - 1) {
          triggerChoir();
          setPhase('CELEBRATE');
          addTimer(() => {
            setPhase('SLEEP');
            setAutoPlay(false);
            transitioningRef.current = false;
          }, 1450);
        } else {
          setPhase('CELEBRATE');
          triggerChoir();
          addTimer(() => {
            setPhase('IDLE');
            transitioningRef.current = false;
            if (autoPlayRef.current && targetIdx < SCENES.length - 1) {
              addTimer(() => {
                if (autoPlayRef.current) {
                  performJumpToScene(targetIdx + 1);
                }
              }, 1600);
            }
          }, 1150);
        }
      }, 2220);
    },
    [triggerChoir]
  );

  // Start / stop auto-play episode loop
  const toggleAutoPlay = () => {
    soundEngine.unlock();
    if (autoPlay) {
      setAutoPlay(false);
      return;
    }
    setAutoPlay(true);
    soundEngine.startAmbient(scene.id);
    if (!transitioningRef.current) {
      if (sceneIndex >= SCENES.length - 1) {
        performJumpToScene(0);
      } else {
        performJumpToScene(sceneIndex + 1);
      }
    }
  };

  const handleNext = () => {
    if (sceneIndex >= SCENES.length - 1) {
      performJumpToScene(0);
    } else {
      performJumpToScene(sceneIndex + 1);
    }
  };

  const handlePrev = () => {
    if (sceneIndex > 0) {
      setAutoPlay(false);
      performJumpToScene(sceneIndex - 1);
    }
  };

  const handleReset = () => {
    clearTimers();
    transitioningRef.current = false;
    setAutoPlay(false);
    setSceneIndex(0);
    setPhase('IDLE');
    setLatestItemId(null);
    setCaptionText(null);
    soundEngine.startAmbient(1);
  };

  const handleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageRef.current) {
        await stageRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by iframe policy
    }
  };

  const handleCopyJson = async () => {
    const data = SCENES.map((s) => ({
      id: s.id,
      nome: s.nome,
      fundo: s.fundo,
      chao: s.chao,
      objetos: s.objetos,
      somAmbiente: s.somAmbiente,
      item: getActiveItem(s, useAltItem),
      corDominante: s.corDominante,
    }));
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const isBusy = phase !== 'IDLE' && phase !== 'SLEEP';
  const altScenes = SCENES.filter((s) => s.itemAlternativo);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Clean 3-Zone Top Bar */}
      <header className="w-full border-b border-[var(--line)] bg-[var(--bg)]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#palco"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('palco');
            }}
            className="font-display text-xl font-semibold tracking-tight text-[var(--fg)] whitespace-nowrap shrink-0"
          >
            Gatos de Feltro
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[var(--muted)]">
            {([
              ['palco', 'Palco'],
              ['cenarios', 'Cenários'],
              ['figurino', 'Figurino'],
              ['roteiro', 'Roteiro'],
            ] as [ActiveTab, string][]).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                  activeTab === key
                    ? 'text-[var(--fg)] border-[var(--accent)]'
                    : 'border-transparent hover:text-[var(--fg)]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleFullscreen}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span>{isFullscreen ? 'Sair' : 'Tela cheia'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="palco" className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Stage Header Row (concise, unboxed metadata) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-[var(--fg)] m-0">
              {scene.nome}
            </h1>
            <p className="text-sm text-[var(--muted)] mt-1 m-0 tabular-nums">
              Cenário {String(scene.id).padStart(2, '0')} de 20 · {SLOT_LABELS[activeItem.slot]}: {activeItem.nomeFalado} · {collectedItemIds.length}{' '}
              {collectedItemIds.length === 1 ? 'item' : 'itens'} no figurino
            </p>
          </div>
          <p className="text-xs sm:text-sm text-[var(--muted)] m-0 flex items-center gap-1.5">
            <Music className="w-3.5 h-3.5 shrink-0" />
            <span>{scene.somAmbiente}</span>
          </p>
        </div>

        {/* 16:9 Widescreen Handcrafted Felt Stage */}
        <Stage
          scene={scene}
          activeItem={activeItem}
          phase={phase}
          scarfColors={scarfColors}
          collectedItemIds={collectedItemIds}
          latestItemId={latestItemId}
          speakingCats={speakingCats}
          burstKey={burstKey}
          paused={pausedMotion}
          showAriaCaption={showCaption}
          captionText={captionText}
          onTapCat={(catId) => {
            soundEngine.unlock();
            triggerCatSpeak(catId, true);
          }}
          fullscreenRef={stageRef}
        />

        {/* Episode Transport Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleNext}
              disabled={isBusy}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--on-accent)] font-semibold text-sm hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <SkipForward className="w-4 h-4" />
              <span>{sceneIndex >= SCENES.length - 1 ? 'Recomeçar episódio' : 'Pular para o próximo'}</span>
            </button>

            <button
              type="button"
              onClick={toggleAutoPlay}
              className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap ${
                autoPlay
                  ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]'
                  : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--line)] hover:bg-[var(--surface-strong)]'
              }`}
            >
              {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{autoPlay ? 'Pausar episódio' : 'Auto-episódio'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrev}
              disabled={sceneIndex === 0 || isBusy}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--surface-strong)] disabled:opacity-40 transition-colors cursor-pointer"
              aria-label="Voltar para o cenário anterior"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--surface-strong)] transition-colors cursor-pointer"
              aria-label="Voltar para a sala de casa"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                triggerChoir();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] font-semibold text-sm hover:bg-[var(--surface-strong)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Miar juntos</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSoundOn((v) => !v)}
              aria-pressed={soundOn}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                soundOn
                  ? 'bg-[var(--surface-strong)] text-[var(--fg)] border-[var(--line)]'
                  : 'bg-transparent text-[var(--muted)] border-[var(--line)]'
              }`}
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{soundOn ? 'Som' : 'Mudo'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.unlock();
                setAriaVoice((v) => !v);
              }}
              aria-pressed={ariaVoice}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                ariaVoice
                  ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]'
                  : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--line)] hover:text-[var(--fg)]'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>Voz da Aria</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCaption((v) => !v)}
              aria-pressed={showCaption}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                showCaption
                  ? 'bg-[var(--surface-strong)] text-[var(--fg)] border-[var(--line)]'
                  : 'bg-transparent text-[var(--muted)] border-[var(--line)]'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Legenda</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--surface-strong)] transition-colors cursor-pointer"
              aria-label={darkMode ? 'Ativar tema claro' : 'Ativar tema escuro'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Interactive 20-Scene Timeline Strip */}
        <section className="mt-6" aria-label="Linha do tempo dos 20 cenários">
          <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-[repeat(20,minmax(0,1fr))] gap-1.5">
            {SCENES.map((s, idx) => {
              const isCurrent = idx === sceneIndex;
              const isVisited = idx < sceneIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => performJumpToScene(idx)}
                  disabled={isBusy}
                  title={`${s.id}. ${s.nome} — ${getActiveItem(s, useAltItem).nomeFalado}`}
                  className={`group relative h-11 rounded-lg border text-xs font-semibold tabular-nums transition-transform cursor-pointer flex flex-col items-center justify-center ${
                    isCurrent
                      ? 'border-[var(--fg)] ring-2 ring-[var(--accent)] ring-offset-1 ring-offset-[var(--bg)] -translate-y-0.5'
                      : isVisited
                        ? 'border-[var(--line)] opacity-90 hover:opacity-100'
                        : 'border-[var(--line)] opacity-60 hover:opacity-95'
                  }`}
                  style={{
                    backgroundColor: s.corDominante,
                    color: s.corTexto,
                  }}
                >
                  <span>{String(s.id).padStart(2, '0')}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Mobile Tab Switcher */}
        <div className="mt-8 flex md:hidden items-center gap-1 p-1 rounded-xl bg-[var(--surface)] border border-[var(--line)] overflow-x-auto">
          {([
            ['palco', 'Palco'],
            ['cenarios', 'Cenários'],
            ['figurino', 'Figurino'],
            ['roteiro', 'Roteiro'],
          ] as [ActiveTab, string][]).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap cursor-pointer ${
                activeTab === key ? 'bg-[var(--surface-strong)] text-[var(--fg)]' : 'text-[var(--muted)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Lower Section: Tabbed Workspace */}
        <div className="mt-8 pt-7 border-t border-[var(--line)]">
          {activeTab === 'palco' && (
            <div className="space-y-8">
              {/* Cats scarf controls */}
              <div>
                <h2 className="font-display text-xl font-semibold text-[var(--fg)] m-0 mb-1">
                  Cachecóis e miados
                </h2>
                <p className="text-sm text-[var(--muted)] m-0 mb-5">
                  Toque em qualquer gato no palco ou abaixo para ouvir o miau e escolher a cor do cachecol.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {CATS.map((c) => (
                    <div key={c.id} className="pb-2">
                      <div className="flex items-baseline justify-between mb-2">
                        <h3 className="font-display text-lg font-semibold m-0">{c.name}</h3>
                        <span className="text-xs text-[var(--muted)]">Gato {c.desc}</span>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        {SCARF_PALETTE.map((sw) => {
                          const active = scarfColors[c.id] === sw.color;
                          return (
                            <button
                              key={sw.name}
                              type="button"
                              aria-label={`Cachecol ${sw.name.toLowerCase()} para ${c.name}`}
                              aria-pressed={active}
                              onClick={() => setScarfColors((prev) => ({ ...prev, [c.id]: sw.color }))}
                              className="w-9 h-9 rounded-full cursor-pointer transition-transform hover:scale-105"
                              style={{
                                backgroundColor: sw.color,
                                border: active ? '2.5px solid var(--fg)' : '2px solid transparent',
                                boxShadow: 'inset 0 0 0 3px var(--bg)',
                              }}
                            />
                          );
                        })}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.unlock();
                          triggerCatSpeak(c.id, true);
                        }}
                        className="px-4 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm font-semibold text-[var(--fg)] hover:bg-[var(--surface-strong)] transition-colors cursor-pointer"
                      >
                        Chamar {c.name}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Costume Mode & Optional Choices */}
              <div className="pt-6 border-t border-[var(--line)] grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h2 className="font-display text-lg font-semibold m-0 mb-2">Modo do figurino</h2>
                  <p className="text-sm text-[var(--muted)] m-0 mb-3">
                    No modo empilhado, cada chapéu e acessório acumula por cima do anterior a cada queda.
                  </p>
                  <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--surface)] border border-[var(--line)]">
                    <button
                      type="button"
                      onClick={() => setStackMode('empilhar')}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer ${
                        stackMode === 'empilhar' ? 'bg-[var(--surface-strong)] text-[var(--fg)]' : 'text-[var(--muted)]'
                      }`}
                    >
                      Empilhar tudo
                    </button>
                    <button
                      type="button"
                      onClick={() => setStackMode('slot')}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer ${
                        stackMode === 'slot' ? 'bg-[var(--surface-strong)] text-[var(--fg)]' : 'text-[var(--muted)]'
                      }`}
                    >
                      Um por slot
                    </button>
                  </div>
                </div>

                <div>
                  <h2 className="font-display text-lg font-semibold m-0 mb-2">Itens com dupla escolha</h2>
                  <p className="text-sm text-[var(--muted)] m-0 mb-3">
                    Alterne entre as opções de roupa nos cenários 4, 9, 11 e 13.
                  </p>
                  <div className="space-y-2.5">
                    {altScenes.map((s) => {
                      const isAlt = Boolean(useAltItem[s.id]);
                      return (
                        <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                          <span className="font-semibold text-[var(--fg)] tabular-nums">
                            {String(s.id).padStart(2, '0')}. {s.nome}
                          </span>
                          <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[var(--surface)] border border-[var(--line)]">
                            <button
                              type="button"
                              onClick={() => setUseAltItem((prev) => ({ ...prev, [s.id]: false }))}
                              className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                                !isAlt ? 'bg-[var(--surface-strong)] text-[var(--fg)]' : 'text-[var(--muted)]'
                              }`}
                            >
                              {s.item.nomeFalado}
                            </button>
                            <button
                              type="button"
                              onClick={() => setUseAltItem((prev) => ({ ...prev, [s.id]: true }))}
                              className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                                isAlt ? 'bg-[var(--surface-strong)] text-[var(--fg)]' : 'text-[var(--muted)]'
                              }`}
                            >
                              {s.itemAlternativo!.nomeFalado}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cenarios' && (
            <div>
              <h2 className="font-display text-xl font-semibold m-0 mb-1">Todos os 20 cenários</h2>
              <p className="text-sm text-[var(--muted)] m-0 mb-5">
                Clique em qualquer cenário para os três gatinhos pularem direto até lá com o figurino acumulado.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {SCENES.map((s, idx) => {
                  const isCurrent = idx === sceneIndex;
                  const it = getActiveItem(s, useAltItem);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setActiveTab('palco');
                        performJumpToScene(idx);
                      }}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer bg-[var(--surface)] hover:bg-[var(--surface-strong)] ${
                        isCurrent ? 'border-[var(--accent)]' : 'border-[var(--line)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-semibold text-[var(--muted)] tabular-nums">
                          Cenário {String(s.id).padStart(2, '0')}
                        </span>
                        <span
                          className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: s.corDominante }}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-display text-base font-semibold text-[var(--fg)] m-0">{s.nome}</p>
                      <p className="text-xs text-[var(--muted)] mt-1 mb-0">
                        {SLOT_LABELS[it.slot]}: <strong className="text-[var(--fg)]">{it.nomeFalado}</strong>
                      </p>
                      <p className="text-xs text-[var(--muted)] mt-1.5 mb-0 line-clamp-1">{s.objetos.join(', ')}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'figurino' && (
            <div>
              <h2 className="font-display text-xl font-semibold m-0 mb-1">
                Figurino acumulado até o cenário {String(scene.id).padStart(2, '0')}
              </h2>
              <p className="text-sm text-[var(--muted)] m-0 mb-5">
                {collectedDetails.length} {collectedDetails.length === 1 ? 'peça' : 'peças'} vestidas pelos três gatos neste momento.
              </p>
              <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {collectedDetails.map((entry) => (
                  <div key={entry.sceneId} className="py-3 flex items-center justify-between gap-4 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-[var(--muted)] tabular-nums w-6">
                        {String(entry.sceneId).padStart(2, '0')}
                      </span>
                      <span className="font-semibold text-[var(--fg)]">{entry.item.nomeFalado}</span>
                    </div>
                    <div className="text-xs text-[var(--muted)]">
                      {SLOT_LABELS[entry.item.slot]} · {entry.sceneName}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'roteiro' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-display text-xl font-semibold m-0 mb-1">Roteiro de produção e falas da Aria</h2>
                  <p className="text-sm text-[var(--muted)] m-0">
                    Estrutura de dados completa dos 20 cenários pronta para copiar e gravar.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm font-semibold text-[var(--fg)] hover:bg-[var(--surface-strong)] cursor-pointer"
                >
                  {copiedJson ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedJson ? 'JSON copiado' : 'Copiar JSON'}</span>
                </button>
              </div>
              <div className="overflow-x-auto border border-[var(--line)] rounded-xl bg-[var(--surface)]">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--line)] text-xs text-[var(--muted)]">
                      <th className="py-3 px-4 font-semibold">#</th>
                      <th className="py-3 px-4 font-semibold">Cenário</th>
                      <th className="py-3 px-4 font-semibold">Nome falado (Aria)</th>
                      <th className="py-3 px-4 font-semibold">Slot</th>
                      <th className="py-3 px-4 font-semibold">Som ambiente</th>
                      <th className="py-3 px-4 font-semibold">Objetos</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)]">
                    {SCENES.map((s) => {
                      const it = getActiveItem(s, useAltItem);
                      return (
                        <tr key={s.id} className={s.id === scene.id ? 'bg-[var(--surface-strong)]' : ''}>
                          <td className="py-2.5 px-4 tabular-nums text-[var(--muted)]">{String(s.id).padStart(2, '0')}</td>
                          <td className="py-2.5 px-4 font-semibold text-[var(--fg)] whitespace-nowrap">{s.nome}</td>
                          <td className="py-2.5 px-4 text-[var(--fg)] whitespace-nowrap">{it.nomeFalado}</td>
                          <td className="py-2.5 px-4 text-[var(--muted)] whitespace-nowrap">{SLOT_LABELS[it.slot]}</td>
                          <td className="py-2.5 px-4 text-[var(--muted)]">{s.somAmbiente}</td>
                          <td className="py-2.5 px-4 text-[var(--muted)]">{s.objetos.join(', ')}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
