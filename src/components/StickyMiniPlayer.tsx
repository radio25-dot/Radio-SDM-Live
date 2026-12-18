import { Loader2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { RadioProgram, StreamState } from '../types';
import { formatElapsed } from '../utils/seo';

interface StickyMiniPlayerProps {
  visible: boolean;
  streamState: StreamState;
  elapsedSeconds: number;
  isMuted: boolean;
  volume: number;
  currentProgram: RadioProgram;
  playerImageUrl: string | null;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

export function StickyMiniPlayer({
  visible,
  streamState,
  elapsedSeconds,
  isMuted,
  volume,
  currentProgram,
  playerImageUrl,
  onTogglePlay,
  onToggleMute,
}: StickyMiniPlayerProps) {
  if (!visible) return null;

  const isPlaying = streamState === 'playing';
  const isLoading = streamState === 'loading';

  return (
    <div
      role="region"
      aria-label="Contrôle rapide Radio Sidi Maârouf"
      className="fixed right-0 bottom-0 left-0 z-40 h-14 border-t border-stone-200 bg-white/95 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur-sm"
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          {playerImageUrl ? (
            <img
              src={playerImageUrl}
              alt="Radio Sidi Maârouf"
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 rounded-md object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-9 w-11 shrink-0 items-center justify-around rounded-md border border-[#e3a79e] bg-gradient-to-br from-[#ffe84d] via-[#ffd000] to-[#e59200] px-1"
            >
              <span
                className={`h-3 w-3 rounded-full border border-[#f5cbc4] bg-[#2a0a14] ${
                  isPlaying ? 'reel-spinning' : ''
                }`}
              />
              <span
                className={`h-3 w-3 rounded-full border border-[#f5cbc4] bg-[#2a0a14] ${
                  isPlaying ? 'reel-spinning' : ''
                }`}
              />
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#141413]">
              Radio Sidi Maârouf
            </p>
            <p className="truncate text-xs text-stone-500">
              {isPlaying ? (
                <>
                  En direct · <span className="tabular-nums">{formatElapsed(elapsedSeconds)}</span> ·{' '}
                  {currentProgram.title}
                </>
              ) : isLoading ? (
                'Connexion au flux…'
              ) : (
                `${currentProgram.title} · Casablanca`
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
            className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-md text-stone-600 transition-colors hover:bg-stone-100 hover:text-[#141413] sm:inline-flex"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Mettre en pause' : 'Reprendre le direct'}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-[#b91c1c] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#991b1b] focus-visible:outline-2 focus-visible:outline-[#b91c1c]"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current" />
            )}
            <span className="whitespace-nowrap">
              {isPlaying ? 'Pause' : 'Écouter'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
