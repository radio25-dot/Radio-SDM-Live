import { useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  Check,
  ExternalLink,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { RadioProgram, StreamState } from '../types';
import { formatElapsed, STREAM_URL } from '../utils/seo';

interface HeroAudioPlayerProps {
  streamState: StreamState;
  errorMessage: string | null;
  volume: number;
  isMuted: boolean;
  elapsedSeconds: number;
  currentProgram: RadioProgram;
  playerImageUrl: string | null;
  onTogglePlay: () => void;
  onStop: () => void;
  onRetry: () => void;
  onPrevProgram: () => void;
  onNextProgram: () => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onChangePlayerImage: (dataUrl: string) => void;
  onResetPlayerImage: () => void;
  onJumpToArticles: () => void;
  onJumpToPrograms: () => void;
}

export function HeroAudioPlayer({
  streamState,
  errorMessage,
  volume,
  isMuted,
  elapsedSeconds,
  currentProgram,
  playerImageUrl,
  onTogglePlay,
  onStop,
  onRetry,
  onPrevProgram,
  onNextProgram,
  onVolumeChange,
  onToggleMute,
  onChangePlayerImage,
  onResetPlayerImage,
  onJumpToArticles,
  onJumpToPrograms,
}: HeroAudioPlayerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [isDraggingKnob, setIsDraggingKnob] = useState(false);
  const dragStartRef = useRef<{ y: number; volume: number } | null>(null);
  const didDragRef = useRef(false);

  const isPlaying = streamState === 'playing';
  const isLoading = streamState === 'loading';
  const isError = streamState === 'error';
  const effectiveVolume = isMuted ? 0 : volume;
  const knobAngle = -135 + effectiveVolume * 270;

  const statusText = isPlaying
    ? 'En direct'
    : isLoading
      ? 'Connexion au flux…'
      : isError
        ? 'Flux indisponible'
        : streamState === 'paused'
          ? 'En pause'
          : 'Prêt à écouter';

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Sélectionnez une image (JPG, PNG ou WebP).');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setUploadError('Image trop volumineuse (4 Mo max).');
      return;
    }
    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageFailed(false);
        onChangePlayerImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleShare = async () => {
    const shareUrl =
      typeof window !== 'undefined' ? window.location.href : 'https://radiosidimaarouf.ma/';
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Radio Sidi Maârouf – En direct',
          text: 'Écoutez Radio Sidi Maârouf, la radio d’information et de sport de Casablanca.',
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleKnobPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDraggingKnob(true);
    didDragRef.current = false;
    dragStartRef.current = { y: e.clientY, volume: effectiveVolume };
  };

  const handleKnobPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDraggingKnob || !dragStartRef.current) return;
    const deltaY = dragStartRef.current.y - e.clientY;
    if (Math.abs(deltaY) > 3) {
      didDragRef.current = true;
    }
    const next = Math.min(1, Math.max(0, dragStartRef.current.volume + deltaY / 120));
    onVolumeChange(Number(next.toFixed(2)));
  };

  const handleKnobPointerUp = () => {
    setIsDraggingKnob(false);
    dragStartRef.current = null;
  };

  const handleKnobWheel = (e: React.WheelEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const step = e.deltaY < 0 ? 0.08 : -0.08;
    const next = Math.min(1, Math.max(0, effectiveVolume + step));
    onVolumeChange(Number(next.toFixed(2)));
  };

  const showUploadedPhoto = Boolean(playerImageUrl) && !imageFailed;

  return (
    <section
      id="en-direct"
      className="border-b border-stone-200 bg-white pt-6 pb-8 sm:pt-10 sm:pb-12"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#b91c1c] uppercase">
                Casablanca · Information &amp; Sport
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2rem,4vw,3.15rem)] leading-[1.12] font-bold tracking-tight text-[#141413]">
                La voix de Sidi Maârouf, l’info et le sport en continu.
              </h1>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-stone-600 sm:text-base">
                Suivez en direct toute l’actualité de Casablanca, les analyses de la
                Botola Pro, les débats sportifs et les reportages de proximité rédigés
                chaque jour par notre équipe.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onJumpToArticles}
                  className="min-h-[44px] cursor-pointer rounded-md border border-stone-900 bg-[#141413] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] whitespace-nowrap"
                >
                  Lire les articles
                </button>
                <button
                  type="button"
                  onClick={onJumpToPrograms}
                  className="min-h-[44px] cursor-pointer rounded-md border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#141413] transition-colors duration-150 hover:border-stone-500 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c] whitespace-nowrap"
                >
                  Grille des émissions
                </button>
              </div>
            </div>

            <div className="mt-8 border-t border-stone-200 pt-4 text-xs text-stone-500">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-semibold text-[#141413]">À l’antenne :</span>
                <span>{currentProgram.title}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{currentProgram.timeRange}</span>
                <span aria-hidden="true">·</span>
                <span>{currentProgram.host}</span>
              </div>
            </div>
          </div>

          {/* Right: Iconic Fluffy Yellow & Rose-Gold Cassette Audio Player */}
          <div className="lg:col-span-7">
            <div
              role="region"
              aria-label="Lecteur cassette audio en direct Radio Sidi Maârouf"
              className="fur-player-stage relative flex min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-2xl shadow-[0_18px_48px_rgba(74,4,36,0.28)] sm:min-h-[410px] lg:h-full"
            >
              {/* Optional user-uploaded exact photo backdrop */}
              {showUploadedPhoto && (
                <>
                  <img
                    src={playerImageUrl!}
                    alt="Lecteur audio Radio Sidi Maârouf"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a0317]/82 via-[#2a0317]/20 to-[#2a0317]/40"
                  />
                </>
              )}

              {/* Neon pink arc & magenta plush fur floor for the custom illustrated player */}
              {!showUploadedPhoto && (
                <>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 640 420"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    <defs>
                      <linearGradient id="neonArc" x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0%" stopColor="#ff4da6" stopOpacity="0.1" />
                        <stop offset="42%" stopColor="#ff73c6" stopOpacity="0.95" />
                        <stop offset="72%" stopColor="#ffd6ee" stopOpacity="1" />
                        <stop offset="100%" stopColor="#ff4da6" stopOpacity="0" />
                      </linearGradient>
                      <filter id="pinkGlow" x="-40%" y="-40%" width="180%" height="180%">
                        <feGaussianBlur stdDeviation="5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    {/* Glowing arc */}
                    <path
                      d="M 48 310 C 30 175, 118 68, 285 2"
                      fill="none"
                      stroke="url(#neonArc)"
                      strokeWidth="3.5"
                      filter="url(#pinkGlow)"
                    />
                  </svg>

                  {/* Soft magenta fur surface at bottom */}
                  <div
                    aria-hidden="true"
                    className="magenta-fur-base pointer-events-none absolute inset-x-0 bottom-0 h-[36%]"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 680 96"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-55 sm:h-24"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <filter id="magentaFurTex">
                        <feTurbulence
                          type="fractalNoise"
                          baseFrequency="0.18 0.9"
                          numOctaves="2"
                          seed="7"
                        />
                        <feColorMatrix
                          type="matrix"
                          values="1 0 0 0 0.72  0 0.08 0 0 0  0 0 0.48 0 0.25  0 0 0 0.55 0"
                        />
                      </filter>
                    </defs>
                    <rect width="680" height="96" filter="url(#magentaFurTex)" />
                  </svg>
                </>
              )}

              {/* Top bar inside player stage */}
              <div className="relative z-20 flex items-center justify-between gap-2 px-4 pt-3.5 sm:px-5 sm:pt-4">
                <div className="flex items-center gap-2 text-white">
                  <div className="flex h-3.5 items-end gap-[3px]" aria-hidden="true">
                    {[0, 140, 260, 90].map((delay, idx) => (
                      <span
                        key={idx}
                        style={{ animationDelay: `${delay}ms` }}
                        className={`block w-[3px] rounded-xs ${
                          isPlaying
                            ? 'eq-bar h-3.5 bg-[#ffe135]'
                            : 'eq-bar-paused h-3.5 bg-white/70'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold tracking-wide text-white">
                    {statusText}
                  </span>
                  {isPlaying && (
                    <span className="tabular-nums text-xs text-[#ffe866]">
                      · {formatElapsed(elapsedSeconds)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title="Importer votre image de lecteur"
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap"
                  >
                    <Camera className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">Importer photo</span>
                  </button>
                  {playerImageUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setImageFailed(false);
                        onResetPlayerImage();
                      }}
                      title="Revenir au lecteur cassette jaune"
                      aria-label="Revenir au lecteur cassette jaune"
                      className="inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-md bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleShare}
                    title="Partager Radio Sidi Maârouf"
                    aria-label="Partager Radio Sidi Maârouf"
                    className="inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-md bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                    ) : (
                      <Share2 className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Centerpiece: Fluffy Yellow Cassette Player matching user reference image */}
              <div className="relative z-10 flex flex-1 items-center justify-center px-3 py-4 sm:px-6 sm:py-5">
                {showUploadedPhoto ? (
                  /* Clean interactive overlay over user-uploaded exact photo */
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex items-center gap-2 rounded-xl bg-[#2a0317]/65 p-2 shadow-2xl backdrop-blur-md">
                      <button
                        type="button"
                        onClick={onPrevProgram}
                        aria-label="Émission précédente"
                        className="rose-gold-button flex h-11 w-12 cursor-pointer items-center justify-center rounded-md text-[#3f1419] active:translate-y-0.5 sm:h-12 sm:w-14"
                      >
                        <span className="text-sm font-black tracking-tighter">◀◀</span>
                      </button>
                      <button
                        type="button"
                        onClick={isError ? onRetry : onTogglePlay}
                        aria-label={isPlaying ? 'Mettre en pause' : 'Lancer la lecture'}
                        className={`flex h-12 w-14 cursor-pointer items-center justify-center rounded-md text-[#3f1419] transition-transform sm:h-14 sm:w-16 ${
                          isPlaying ? 'rose-gold-button-pressed' : 'rose-gold-button'
                        }`}
                      >
                        {isLoading ? (
                          <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                          <span className="text-base font-black">▶</span>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={onStop}
                        aria-label="Arrêter la radio"
                        className={`flex h-11 w-12 cursor-pointer items-center justify-center rounded-md text-[#3f1419] sm:h-12 sm:w-14 ${
                          streamState === 'paused'
                            ? 'rose-gold-button-pressed'
                            : 'rose-gold-button'
                        }`}
                      >
                        <span className="text-sm font-black">■</span>
                      </button>
                      <button
                        type="button"
                        onClick={onNextProgram}
                        aria-label="Émission suivante"
                        className="rose-gold-button flex h-11 w-12 cursor-pointer items-center justify-center rounded-md text-[#3f1419] active:translate-y-0.5 sm:h-12 sm:w-14"
                      >
                        <span className="text-sm font-black tracking-tighter">▶▶</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex w-full max-w-[440px] flex-col items-center">
                    {/* Top rose-gold metallic control deck + audio jack plug */}
                    <div className="relative z-40 -mb-2.5 flex w-[80%] items-end justify-between pl-2 pr-2 sm:w-[74%] sm:pl-6">
                      {/* 4 Metallic Physical Buttons */}
                      <div
                        className="flex items-end gap-1 rounded-t-lg border border-[#f8d7ce]/70 bg-gradient-to-b from-[#692f36] to-[#3b151a] px-2 pt-1.5 pb-2 shadow-lg sm:gap-1.5 sm:px-2.5"
                        role="group"
                        aria-label="Boutons du lecteur cassette"
                      >
                        {/* Rewind / Prev program */}
                        <button
                          type="button"
                          onClick={onPrevProgram}
                          title="Émission précédente"
                          aria-label="Émission précédente"
                          className="rose-gold-button flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border border-[#ffebe6]/70 text-[11px] font-black tracking-tighter text-[#3b141a] transition-transform duration-100 active:translate-y-[3px] focus-visible:outline-2 focus-visible:outline-[#ffe135] sm:h-11 sm:w-12 sm:text-xs"
                        >
                          ◀◀
                        </button>

                        {/* Play live */}
                        <button
                          type="button"
                          onClick={isError ? onRetry : onTogglePlay}
                          title={isPlaying ? 'En direct (cliquer pour pause)' : 'Écouter en direct'}
                          aria-label={
                            isPlaying
                              ? 'Mettre Radio Sidi Maârouf en pause'
                              : 'Écouter Radio Sidi Maârouf en direct'
                          }
                          aria-pressed={isPlaying}
                          className={`flex h-11 w-14 cursor-pointer items-center justify-center rounded-[4px] border border-[#ffebe6]/80 text-[#3b141a] transition-all duration-100 focus-visible:outline-2 focus-visible:outline-[#ffe135] sm:h-12 sm:w-16 ${
                            isPlaying ? 'rose-gold-button-pressed' : 'rose-gold-button'
                          }`}
                        >
                          {isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin text-[#3b141a]" />
                          ) : (
                            <span className="text-base font-black sm:text-lg">▶</span>
                          )}
                        </button>

                        {/* Stop / Pause */}
                        <button
                          type="button"
                          onClick={onStop}
                          title="Arrêter la lecture"
                          aria-label="Arrêter la lecture"
                          className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border border-[#ffebe6]/70 text-[11px] font-black text-[#3b141a] transition-all duration-100 active:translate-y-[3px] focus-visible:outline-2 focus-visible:outline-[#ffe135] sm:h-11 sm:w-12 sm:text-xs ${
                            streamState === 'paused'
                              ? 'rose-gold-button-pressed'
                              : 'rose-gold-button'
                          }`}
                        >
                          ■
                        </button>

                        {/* Fast forward / Next program */}
                        <button
                          type="button"
                          onClick={onNextProgram}
                          title="Émission suivante"
                          aria-label="Émission suivante"
                          className="rose-gold-button flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border border-[#ffebe6]/70 text-[11px] font-black tracking-tighter text-[#3b141a] transition-transform duration-100 active:translate-y-[3px] focus-visible:outline-2 focus-visible:outline-[#ffe135] sm:h-11 sm:w-12 sm:text-xs"
                        >
                          ▶▶
                        </button>
                      </div>

                      {/* Rose-gold audio jack plug & golden braided cord SVG */}
                      <div className="relative -mb-1 flex flex-col items-center">
                        <div className="h-2.5 w-1.5 rounded-t-sm bg-gradient-to-r from-[#8e4e52] via-[#f7d5cd] to-[#8e4e52]" />
                        <div className="h-7 w-4 rounded-[2px] border border-[#ffece7]/60 bg-gradient-to-r from-[#8f4e52] via-[#f6d0c7] to-[#7f4045] shadow-md sm:h-9 sm:w-4.5" />
                        <div className="h-2 w-6 rounded-t-sm bg-gradient-to-r from-[#7c3e43] via-[#f3c7be] to-[#7c3e43]" />
                      </div>
                    </div>

                    {/* Braided golden cable looping around right side to fuzzy yellow earbuds */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 460 280"
                      className="pointer-events-none absolute -top-10 -right-7 -bottom-10 z-30 h-[126%] w-[122%] overflow-visible sm:-top-12 sm:-right-10"
                      fill="none"
                    >
                      <defs>
                        <linearGradient id="goldCable" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#fff099" />
                          <stop offset="45%" stopColor="#f5be0b" />
                          <stop offset="100%" stopColor="#b87600" />
                        </linearGradient>
                      </defs>
                      {/* Outer braided cord shadow */}
                      <path
                        d="M 326 24 C 350 -20, 422 -8, 434 92 C 446 196, 420 250, 324 252 C 254 254, 198 250, 174 258"
                        stroke="#4f2900"
                        strokeWidth="8"
                        strokeLinecap="round"
                        opacity="0.45"
                      />
                      {/* Primary braided golden cord */}
                      <path
                        d="M 326 24 C 350 -20, 422 -8, 434 92 C 446 196, 420 250, 324 252 C 254 254, 198 250, 174 258"
                        stroke="url(#goldCable)"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                      {/* Secondary earbud cord split */}
                      <path
                        d="M 318 252 C 272 256, 240 264, 214 270"
                        stroke="url(#goldCable)"
                        strokeWidth="3.8"
                        strokeLinecap="round"
                      />
                      {/* Braided texture dash overlay */}
                      <path
                        d="M 326 24 C 350 -20, 422 -8, 434 92 C 446 196, 420 250, 324 252 C 254 254, 198 250, 174 258"
                        stroke="#fff6b8"
                        strokeWidth="2"
                        strokeDasharray="3 5"
                        strokeLinecap="round"
                        opacity="0.6"
                      />
                    </svg>

                    {/* Fluffy Yellow Cassette Body + Right Rotary Volume Knob */}
                    <div className="relative flex w-full items-center justify-center">
                      {/* Sculpted fluffy yellow faux-fur enclosure */}
                      <div className="relative z-10 w-[86%] sm:w-[84%]">
                        {/* Outer SVG fur tuft silhouette for genuinely plush yellow fur edges */}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 380 218"
                          className="pointer-events-none absolute -inset-3.5 h-[calc(100%+28px)] w-[calc(100%+28px)] drop-shadow-[0_20px_28px_rgba(32,2,18,0.65)] sm:-inset-4 sm:h-[calc(100%+32px)] sm:w-[calc(100%+32px)]"
                        >
                          <defs>
                            <radialGradient id="yellowFurGrad" cx="42%" cy="28%" r="75%">
                              <stop offset="0%" stopColor="#fff05a" />
                              <stop offset="45%" stopColor="#ffd100" />
                              <stop offset="82%" stopColor="#f2a200" />
                              <stop offset="100%" stopColor="#c46d00" />
                            </radialGradient>
                            <filter id="plushFuzz" x="-12%" y="-12%" width="124%" height="124%">
                              <feTurbulence
                                type="fractalNoise"
                                baseFrequency="0.16 0.42"
                                numOctaves="3"
                                seed="19"
                                result="noise"
                              />
                              <feDisplacementMap
                                in="SourceGraphic"
                                in2="noise"
                                scale="17"
                                xChannelSelector="R"
                                yChannelSelector="G"
                              />
                            </filter>
                          </defs>
                          <rect
                            x="18"
                            y="16"
                            width="344"
                            height="186"
                            rx="32"
                            fill="url(#yellowFurGrad)"
                            filter="url(#plushFuzz)"
                          />
                        </svg>

                        {/* Core plush yellow frame holding the transparent rose-gold cassette deck */}
                        <div className="relative rounded-[26px] bg-gradient-to-br from-[#ffe84d] via-[#ffd000] to-[#e59200] p-4 shadow-[inset_0_2px_10px_rgba(255,255,220,0.65),inset_0_-8px_16px_rgba(146,72,0,0.35)] sm:p-5">
                          {/* Transparent rose-gold tinted cassette window — clickable to play/pause */}
                          <button
                            type="button"
                            onClick={isError ? onRetry : onTogglePlay}
                            aria-label={
                              isPlaying
                                ? 'Mettre en pause Radio Sidi Maârouf'
                                : 'Lancer Radio Sidi Maârouf en direct'
                            }
                            className="relative block w-full cursor-pointer overflow-hidden rounded-xl border-2 border-[#f2c4bc]/90 bg-gradient-to-b from-[#3d1620]/95 via-[#250b13]/96 to-[#1b080d]/98 px-3 pt-4 pb-3 text-left shadow-[inset_0_4px_18px_rgba(0,0,0,0.8),0_2px_8px_rgba(110,30,10,0.35)] transition-transform duration-150 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#ffe135] sm:px-5 sm:pt-5 sm:pb-4"
                          >
                            {/* Subtle top glass reflection */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-6 -left-8 h-24 w-[130%] -rotate-6 bg-gradient-to-b from-white/25 to-transparent"
                            />

                            {/* Magnetic tape strip inside cassette */}
                            <div className="relative mx-auto flex h-24 items-center justify-around rounded-lg border border-[#d69896]/40 bg-[#18070c]/85 px-2 sm:h-28 sm:px-4">
                              {/* Left Spinning Reel */}
                              <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-[#e8b0a8]/90 bg-gradient-to-br from-[#64252d] to-[#240a10] shadow-[inset_0_2px_6px_rgba(0,0,0,0.75)] sm:h-20 sm:w-20">
                                <svg
                                  viewBox="0 0 64 64"
                                  className={`h-12 w-12 sm:h-16 sm:w-16 ${
                                    isPlaying ? 'reel-spinning' : ''
                                  }`}
                                  aria-hidden="true"
                                >
                                  <circle
                                    cx="32"
                                    cy="32"
                                    r="24"
                                    fill="none"
                                    stroke="#f5cbc4"
                                    strokeWidth="2.5"
                                    strokeDasharray="6 4"
                                  />
                                  <circle
                                    cx="32"
                                    cy="32"
                                    r="14"
                                    fill="#1a070d"
                                    stroke="#eab3aa"
                                    strokeWidth="2"
                                  />
                                  {[0, 60, 120, 180, 240, 300].map((angle) => (
                                    <rect
                                      key={angle}
                                      x="30.2"
                                      y="11"
                                      width="3.6"
                                      height="8"
                                      rx="1"
                                      fill="#fde4df"
                                      transform={`rotate(${angle} 32 32)`}
                                    />
                                  ))}
                                </svg>
                              </div>

                              {/* Center cassette window label */}
                              <div className="hidden flex-col items-center gap-0.5 px-1 text-center sm:flex">
                                <span className="font-serif text-[11px] font-semibold tracking-wide text-[#f7d7d0]">
                                  Sidi Maârouf
                                </span>
                                <span className="tabular-nums text-[9px] tracking-widest text-[#e5a89f] uppercase">
                                  {isPlaying ? 'ON AIR' : 'CASABLANCA'}
                                </span>
                              </div>

                              {/* Right Spinning Reel */}
                              <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-[#e8b0a8]/90 bg-gradient-to-br from-[#64252d] to-[#240a10] shadow-[inset_0_2px_6px_rgba(0,0,0,0.75)] sm:h-20 sm:w-20">
                                <svg
                                  viewBox="0 0 64 64"
                                  className={`h-12 w-12 sm:h-16 sm:w-16 ${
                                    isPlaying ? 'reel-spinning' : ''
                                  }`}
                                  aria-hidden="true"
                                >
                                  <circle
                                    cx="32"
                                    cy="32"
                                    r="24"
                                    fill="none"
                                    stroke="#f5cbc4"
                                    strokeWidth="2.5"
                                    strokeDasharray="6 4"
                                  />
                                  <circle
                                    cx="32"
                                    cy="32"
                                    r="14"
                                    fill="#1a070d"
                                    stroke="#eab3aa"
                                    strokeWidth="2"
                                  />
                                  {[0, 60, 120, 180, 240, 300].map((angle) => (
                                    <rect
                                      key={angle}
                                      x="30.2"
                                      y="11"
                                      width="3.6"
                                      height="8"
                                      rx="1"
                                      fill="#fde4df"
                                      transform={`rotate(${angle} 32 32)`}
                                    />
                                  ))}
                                </svg>
                              </div>
                            </div>

                            {/* Brushed rose-gold lower deck plate with screws */}
                            <div className="mt-2.5 flex items-center justify-between rounded-sm bg-gradient-to-b from-[#f3ccc5] via-[#ca8d87] to-[#98595b] px-2.5 py-1 shadow-inner sm:px-3">
                              <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full border border-[#6e3338] bg-[#f7dcd6] shadow-inner"
                              />
                              <span className="text-[10px] font-bold tracking-widest text-[#3b151a] uppercase">
                                {isPlaying ? 'Direct · Flux MP3' : 'Radio Info & Sport'}
                              </span>
                              <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full border border-[#6e3338] bg-[#f7dcd6] shadow-inner"
                              />
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* Right-Side Knurled Rose-Gold Rotary Volume Knob */}
                      <div className="relative z-20 -ml-2 flex flex-col items-center sm:-ml-2.5">
                        <button
                          type="button"
                          onPointerDown={handleKnobPointerDown}
                          onPointerMove={handleKnobPointerMove}
                          onPointerUp={handleKnobPointerUp}
                          onPointerCancel={handleKnobPointerUp}
                          onWheel={handleKnobWheel}
                          onClick={() => {
                            if (!didDragRef.current) {
                              onToggleMute();
                            }
                            didDragRef.current = false;
                          }}
                          title="Molette de volume (glisser haut/bas ou molette souris)"
                          aria-label={`Volume ${Math.round(effectiveVolume * 100)} pour cent`}
                          className="group relative flex h-12 w-12 cursor-ns-resize items-center justify-center rounded-full border-2 border-[#f8d7d0] bg-gradient-to-br from-[#fde9e4] via-[#c78580] to-[#73393e] shadow-[0_8px_18px_rgba(28,3,15,0.6),inset_0_2px_4px_rgba(255,255,255,0.75)] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-[#ffe135] sm:h-14 sm:w-14"
                        >
                          <div
                            style={{ transform: `rotate(${knobAngle}deg)` }}
                            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#7e4146]/70 bg-gradient-to-tr from-[#a96163] via-[#f7d5cd] to-[#914d52] shadow-inner sm:h-10 sm:w-10"
                          >
                            <span className="absolute top-1 h-2.5 w-1 rounded-full bg-[#3b141a]" />
                          </div>
                        </button>
                        <span className="mt-1 tabular-nums text-[10px] font-semibold text-white/85">
                          {Math.round(effectiveVolume * 100)}%
                        </span>
                      </div>
                    </div>

                    {/* Two Fuzzy Yellow Pom-Pom Earbuds resting on the magenta fur */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none relative z-30 -mt-3 -ml-14 flex items-end gap-5 sm:-mt-2 sm:-ml-20 sm:gap-8"
                    >
                      {[0, 1].map((idx) => (
                        <div
                          key={idx}
                          className={`flex items-end ${idx === 1 ? 'translate-y-2' : ''}`}
                        >
                          <span className="relative h-10 w-10 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff570_0%,#ffd000_55%,#d47a00_100%)] shadow-[0_8px_16px_rgba(48,3,24,0.55),0_0_0_3px_rgba(255,220,30,0.45)] sm:h-12 sm:w-12" />
                          <span className="-ml-2.5 mb-1 h-4 w-5 -rotate-12 rounded-r-md border border-[#f5d0c8]/60 bg-gradient-to-b from-[#fce6e1] via-[#c78580] to-[#7c3e43] shadow-md sm:h-5 sm:w-6" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom player caption + explicit play/pause + accessible volume bar */}
              <div className="relative z-30 flex flex-col gap-2 px-4 pb-3.5 sm:px-5 sm:pb-4">
                {(isError && errorMessage) || uploadError ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-black/75 px-3 py-2 text-xs text-white backdrop-blur-sm">
                    <span className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0 text-[#fde047]" />
                      {uploadError || errorMessage}
                    </span>
                    {isError && (
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={onRetry}
                          className="cursor-pointer font-semibold underline underline-offset-2 hover:text-[#fde047]"
                        >
                          Réessayer
                        </button>
                        <a
                          href={STREAM_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#fde047] underline underline-offset-2 hover:text-white"
                        >
                          Flux direct
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <button
                      type="button"
                      onClick={isError ? onRetry : onTogglePlay}
                      className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-md bg-[#ffd000] px-3.5 py-2 text-xs font-bold text-[#2b0917] shadow-md transition-colors hover:bg-[#ffe047] focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap"
                    >
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : isPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="h-4 w-4 fill-current" />
                      )}
                      {isLoading
                        ? 'Connexion…'
                        : isPlaying
                          ? 'Pause'
                          : 'Écouter'}
                    </button>
                    <div className="min-w-0">
                      <p className="truncate font-serif text-base font-bold text-white sm:text-lg">
                        Radio Sidi Maârouf
                      </p>
                      <p className="truncate text-xs text-white/85">
                        {currentProgram.title} · {currentProgram.host}
                      </p>
                    </div>
                  </div>

                  {/* Touch-friendly volume slider complementing the rotary knob */}
                  <div className="flex items-center gap-2 rounded-md bg-black/35 px-2.5 py-1.5 backdrop-blur-sm">
                    <button
                      type="button"
                      onClick={onToggleMute}
                      aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={effectiveVolume}
                      onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                      aria-label="Volume audio"
                      className="h-1.5 w-20 cursor-pointer accent-[#ffd000] sm:w-24"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
