import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Plus } from 'lucide-react';
import { INITIAL_ARTICLES, RADIO_PROGRAMS } from './data/articles';
import { Article, FilterCategory, StreamState } from './types';
import {
  FALLBACK_STREAM_URL,
  STREAM_URL,
  updateDocumentSeo,
} from './utils/seo';
import { Header } from './components/Header';
import { HeroAudioPlayer } from './components/HeroAudioPlayer';
import { StickyMiniPlayer } from './components/StickyMiniPlayer';
import { ArticleCard } from './components/ArticleCard';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { ArticleEditorModal } from './components/ArticleEditorModal';
import { EditorialSeoSection } from './components/EditorialSeoSection';

const STORAGE_ARTICLES_KEY = 'rsm_custom_articles_v1';
const STORAGE_PLAYER_IMAGE_KEY = 'rsm_player_image_v1';

const FILTER_TABS: FilterCategory[] = [
  'Tous',
  'Actualités',
  'Sport',
  'Casablanca',
  'Interviews',
];

function getDefaultProgramIndex(): number {
  const hour = new Date().getHours();
  const idx = RADIO_PROGRAMS.findIndex(
    (p) => hour >= p.startHour && hour < p.endHour
  );
  return idx >= 0 ? idx : 2;
}

export default function App() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const triedFallbackRef = useRef(false);
  const isIntentionalPlayRef = useRef(false);
  const startPlaybackRef = useRef<() => void>(() => {});
  const stopPlaybackRef = useRef<() => void>(() => {});

  const [streamState, setStreamState] = useState<StreamState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [volume, setVolume] = useState<number>(0.85);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [programIndex, setProgramIndex] = useState<number>(() =>
    getDefaultProgramIndex()
  );
  const [showMiniPlayer, setShowMiniPlayer] = useState<boolean>(false);

  const [playerImageUrl, setPlayerImageUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_PLAYER_IMAGE_KEY);
    } catch {
      return null;
    }
  });

  const [customArticles, setCustomArticles] = useState<Article[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ARTICLES_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Tous');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);

  const allArticles = useMemo(
    () => [...customArticles, ...INITIAL_ARTICLES],
    [customArticles]
  );

  const currentProgram = RADIO_PROGRAMS[programIndex] || RADIO_PROGRAMS[0];

  // Sync volume with HTML5 audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  // Listening elapsed timer while live
  useEffect(() => {
    if (streamState !== 'playing') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [streamState]);

  // Keep dynamic SEO metadata synced with active article & article list
  useEffect(() => {
    updateDocumentSeo(selectedArticle, allArticles);
  }, [selectedArticle, allArticles]);

  // Show compact mini-player after scrolling past the hero or while playing
  useEffect(() => {
    const handleScroll = () => {
      const scrolledPastHero = window.scrollY > 440;
      setShowMiniPlayer(scrolledPastHero || streamState === 'playing');
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [streamState]);

  // Media Session API for mobile lock-screen controls (only re-run when program changes)
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: 'Radio Sidi Maârouf – En direct',
        artist: `${currentProgram.title} · ${currentProgram.host}`,
        album: 'Info & Sport · Casablanca',
      });
      navigator.mediaSession.setActionHandler('play', () =>
        startPlaybackRef.current()
      );
      navigator.mediaSession.setActionHandler('pause', () =>
        stopPlaybackRef.current()
      );
      navigator.mediaSession.setActionHandler('stop', () =>
        stopPlaybackRef.current()
      );
    } catch {
      // Ignore unsupported media session actions
    }
  }, [currentProgram.title, currentProgram.host]);

  // Restore article from ?article=<slug> query param or legacy #article- hash
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const querySlug = params.get('article');
    const hash = window.location.hash;
    const slug =
      querySlug ||
      (hash.startsWith('#article-') ? hash.replace('#article-', '') : null);
    if (!slug) return;
    const found = allArticles.find((item) => item.slug === slug);
    if (found) setSelectedArticle(found);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startPlayback = (urlToUse = STREAM_URL, forceReconnect = false) => {
    const audio = audioRef.current;
    if (!audio) return;

    isIntentionalPlayRef.current = true;
    setErrorMessage(null);
    setStreamState('loading');

    // Keep live playback synchronized with the real-time stream when reconnecting
    const finalUrl = forceReconnect ? `${urlToUse}?t=${Date.now()}` : urlToUse;
    if (!audio.getAttribute('src') || forceReconnect) {
      audio.src = finalUrl;
    }

    audio.muted = isMuted;
    audio.volume = isMuted ? 0 : volume;

    // Call play() synchronously inside the user gesture (no audio.load() before play)
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (isIntentionalPlayRef.current) {
            setStreamState('playing');
            setErrorMessage(null);
          }
        })
        .catch((err: unknown) => {
          if (!isIntentionalPlayRef.current) return;
          if (err instanceof DOMException && err.name === 'AbortError') {
            return;
          }
          if (err instanceof DOMException && err.name === 'NotAllowedError') {
            setStreamState('paused');
            setErrorMessage(
              'Cliquez sur le bouton Lecture (▶) pour autoriser le son.'
            );
            return;
          }
          if (!triedFallbackRef.current) {
            triedFallbackRef.current = true;
            audio.src = `${FALLBACK_STREAM_URL}?t=${Date.now()}`;
            audio
              .play()
              .then(() => {
                if (isIntentionalPlayRef.current) {
                  setStreamState('playing');
                  setErrorMessage(null);
                }
              })
              .catch(() => {
                if (isIntentionalPlayRef.current) {
                  setStreamState('error');
                  setErrorMessage(
                    'Impossible de démarrer le flux direct dans ce navigateur.'
                  );
                }
              });
            return;
          }
          setStreamState('error');
          setErrorMessage(
            'Impossible de lire le flux direct pour le moment. Vérifiez votre connexion ou ouvrez le lien direct.'
          );
        });
    }
  };

  const pausePlayback = () => {
    isIntentionalPlayRef.current = false;
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      // Release live stream buffer so the next Play reconnects to the live broadcast
      audio.removeAttribute('src');
      audio.load();
    }
    setStreamState('paused');
    setErrorMessage(null);
  };

  startPlaybackRef.current = () => {
    triedFallbackRef.current = false;
    startPlayback(STREAM_URL, true);
  };
  stopPlaybackRef.current = pausePlayback;

  const handleTogglePlay = () => {
    if (streamState === 'playing' || streamState === 'loading') {
      pausePlayback();
    } else {
      triedFallbackRef.current = false;
      startPlayback(STREAM_URL, true);
    }
  };

  const handleRetry = () => {
    triedFallbackRef.current = false;
    setElapsedSeconds(0);
    startPlayback(STREAM_URL, true);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    if (val > 0 && isMuted) setIsMuted(false);
  };

  const handleChangePlayerImage = (dataUrl: string) => {
    setPlayerImageUrl(dataUrl);
    try {
      localStorage.setItem(STORAGE_PLAYER_IMAGE_KEY, dataUrl);
    } catch {
      // Storage quota fallback: image still displays in current session
    }
  };

  const handleResetPlayerImage = () => {
    setPlayerImageUrl(null);
    try {
      localStorage.removeItem(STORAGE_PLAYER_IMAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handlePublishArticle = (article: Article) => {
    const next = [article, ...customArticles];
    setCustomArticles(next);
    try {
      localStorage.setItem(STORAGE_ARTICLES_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
    setActiveCategory('Tous');
    setSelectedArticle(article);
  };

  const handleDeleteCustomArticle = (id: string) => {
    const next = customArticles.filter((a) => a.id !== id);
    setCustomArticles(next);
    try {
      localStorage.setItem(STORAGE_ARTICLES_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    setSelectedArticle(null);
  };

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'sport') {
      setActiveCategory('Sport');
      document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allArticles.filter((article) => {
      const matchesCat =
        activeCategory === 'Tous' || article.category === activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.keywords.some((k) => k.toLowerCase().includes(query))
      );
    });
  }, [allArticles, activeCategory, searchQuery]);

  const leadArticle = filteredArticles[0] || null;
  const secondaryArticles = filteredArticles.slice(1, 4);
  const archiveArticles = filteredArticles.slice(4);

  const relatedArticles = useMemo(() => {
    if (!selectedArticle) return [];
    return allArticles
      .filter((a) => a.id !== selectedArticle.id)
      .slice(0, 3);
  }, [allArticles, selectedArticle]);

  return (
    <div className="min-h-screen bg-white text-[#141413]">
      {/* Hidden native HTML5 live audio element */}
      <audio
        ref={audioRef}
        preload="none"
        playsInline
        onPlaying={() => {
          if (isIntentionalPlayRef.current) {
            setStreamState('playing');
            setErrorMessage(null);
          }
        }}
        onWaiting={() => {
          if (isIntentionalPlayRef.current) {
            setStreamState('loading');
          }
        }}
        onCanPlay={() => {
          if (isIntentionalPlayRef.current) {
            setErrorMessage(null);
          }
        }}
        onPause={() => {
          if (!isIntentionalPlayRef.current) {
            setStreamState((prev) => (prev === 'error' ? 'error' : 'paused'));
          }
        }}
        onError={() => {
          // Ignore empty-src reset errors triggered when stopping the live stream
          const audio = audioRef.current;
          if (!isIntentionalPlayRef.current || !audio?.getAttribute('src')) {
            return;
          }
          if (!triedFallbackRef.current) {
            triedFallbackRef.current = true;
            audio.src = `${FALLBACK_STREAM_URL}?t=${Date.now()}`;
            audio
              .play()
              .then(() => {
                if (isIntentionalPlayRef.current) {
                  setStreamState('playing');
                  setErrorMessage(null);
                }
              })
              .catch(() => {
                if (isIntentionalPlayRef.current) {
                  setStreamState('error');
                  setErrorMessage(
                    'Flux direct inaccessible. Vérifiez votre connexion puis réessayez.'
                  );
                }
              });
            return;
          }
          setStreamState('error');
          setErrorMessage(
            'Flux direct inaccessible. Vérifiez votre connexion puis réessayez.'
          );
        }}
      />

      <Header
        onOpenEditor={() => setIsEditorOpen(true)}
        onNavigate={handleNavigate}
      />

      <main className={showMiniPlayer ? 'pb-14' : ''}>
        <HeroAudioPlayer
          streamState={streamState}
          errorMessage={errorMessage}
          volume={volume}
          isMuted={isMuted}
          elapsedSeconds={elapsedSeconds}
          currentProgram={currentProgram}
          playerImageUrl={playerImageUrl}
          onTogglePlay={handleTogglePlay}
          onStop={pausePlayback}
          onRetry={handleRetry}
          onPrevProgram={() =>
            setProgramIndex(
              (prev) => (prev - 1 + RADIO_PROGRAMS.length) % RADIO_PROGRAMS.length
            )
          }
          onNextProgram={() =>
            setProgramIndex((prev) => (prev + 1) % RADIO_PROGRAMS.length)
          }
          onVolumeChange={handleVolumeChange}
          onToggleMute={() => setIsMuted((prev) => !prev)}
          onChangePlayerImage={handleChangePlayerImage}
          onResetPlayerImage={handleResetPlayerImage}
          onJumpToArticles={() => handleNavigate('articles')}
          onJumpToPrograms={() => handleNavigate('programmes')}
        />

        {/* Full-width 4-column Daily Broadcast Schedule strip */}
        <section
          id="programmes"
          aria-label="Grille des programmes"
          className="border-b border-stone-200 bg-[#f6f5f2] py-8"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-xl font-bold text-[#141413]">
                Grille quotidienne
              </h2>
              <p className="text-xs text-stone-500">
                Heure locale de Casablanca · Cliquez sur un rendez-vous pour le sélectionner
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RADIO_PROGRAMS.map((program, idx) => {
                const isActive = idx === programIndex;
                return (
                  <button
                    key={program.id}
                    type="button"
                    onClick={() => setProgramIndex(idx)}
                    className={`flex cursor-pointer flex-col items-start rounded-lg border p-4 text-left transition-colors duration-150 ${
                      isActive
                        ? 'border-[#b91c1c] bg-white shadow-sm'
                        : 'border-stone-200 bg-white/70 hover:border-stone-400 hover:bg-white'
                    }`}
                  >
                    <span className="tabular-nums text-xs font-semibold text-[#b91c1c]">
                      {program.timeRange}
                    </span>
                    <span className="mt-1 font-serif text-base font-bold text-[#141413]">
                      {program.title}
                    </span>
                    <span className="mt-1 text-xs text-stone-500">
                      {program.host} · {program.category}
                    </span>
                    <span className="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-600">
                      {program.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Editorial News & Sports Articles Section */}
        <section id="articles" className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-col gap-5 border-b border-stone-200 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#b91c1c] uppercase">
                  Le journal de l’antenne
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#141413]">
                  Actualités &amp; sport
                </h2>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {/* Interactive filter segmented buttons */}
                <div
                  role="tablist"
                  aria-label="Filtrer par rubrique"
                  className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#f6f5f2] p-1"
                >
                  {FILTER_TABS.map((tab) => {
                    const active = activeCategory === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(tab)}
                        className={`min-h-[36px] cursor-pointer rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-white text-[#141413] shadow-sm'
                            : 'text-stone-600 hover:text-[#141413]'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {/* Search input */}
                <div className="relative">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un article…"
                    aria-label="Rechercher un article"
                    className="h-[42px] w-full rounded-md border border-stone-300 bg-white pr-3 pl-9 text-sm text-[#141413] outline-none transition-colors focus:border-[#b91c1c] sm:w-52"
                  />
                </div>
              </div>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-serif text-xl font-semibold text-[#141413]">
                  Aucun article trouvé pour cette recherche.
                </p>
                <p className="mt-2 text-sm text-stone-600">
                  Essayez un autre mot-clé ou publiez un nouvel article.
                </p>
                <div className="mt-5 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('Tous');
                      setSearchQuery('');
                    }}
                    className="min-h-[40px] cursor-pointer rounded-md border border-stone-300 px-4 text-sm font-medium text-stone-700 hover:bg-stone-50"
                  >
                    Tout afficher
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditorOpen(true)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md bg-[#b91c1c] px-4 text-sm font-semibold text-white hover:bg-[#991b1b]"
                  >
                    <Plus className="h-4 w-4" />
                    Ajouter un article
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-8 space-y-12">
                {/* Tier 1: Lead Story */}
                {leadArticle && (
                  <ArticleCard
                    article={leadArticle}
                    variant="lead"
                    onOpen={setSelectedArticle}
                  />
                )}

                {/* Tier 2: Secondary Features Grid */}
                {secondaryArticles.length > 0 && (
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {secondaryArticles.map((article) => (
                      <ArticleCard
                        key={article.id}
                        article={article}
                        variant="grid"
                        onOpen={setSelectedArticle}
                      />
                    ))}
                  </div>
                )}

                {/* Tier 3: Compact Archive & Department List */}
                {archiveArticles.length > 0 && (
                  <div className="border-t border-stone-200 pt-8">
                    <div className="mb-3 flex items-center justify-between gap-4">
                      <h3 className="font-serif text-xl font-bold text-[#141413]">
                        Autres articles &amp; dossiers
                      </h3>
                      <button
                        type="button"
                        onClick={() => setIsEditorOpen(true)}
                        className="cursor-pointer text-xs font-semibold text-[#b91c1c] hover:underline"
                      >
                        Ajouter un article
                      </button>
                    </div>
                    <div>
                      {archiveArticles.map((article) => (
                        <ArticleCard
                          key={article.id}
                          article={article}
                          variant="compact"
                          onOpen={setSelectedArticle}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        <EditorialSeoSection
          articles={allArticles}
          onOpenEditor={() => setIsEditorOpen(true)}
        />
      </main>

      <footer
        className={`border-t border-stone-200 bg-white py-8 ${
          showMiniPlayer ? 'pb-20' : ''
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 text-xs text-stone-500 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-serif text-sm font-bold text-[#141413]">
              Radio Sidi Maârouf
            </p>
            <p className="mt-0.5">
              Casablanca · Information, sport et vie locale en direct.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#en-direct"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('en-direct');
              }}
              className="hover:text-[#141413]"
            >
              En direct
            </a>
            <a
              href="#articles"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('articles');
              }}
              className="hover:text-[#141413]"
            >
              Articles
            </a>
            <a
              href="#programmes"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('programmes');
              }}
              className="hover:text-[#141413]"
            >
              Programmes
            </a>
            <button
              type="button"
              onClick={() => setIsEditorOpen(true)}
              className="cursor-pointer hover:text-[#141413]"
            >
              Publier
            </button>
          </div>
        </div>
      </footer>

      <StickyMiniPlayer
        visible={showMiniPlayer}
        streamState={streamState}
        elapsedSeconds={elapsedSeconds}
        isMuted={isMuted}
        volume={volume}
        currentProgram={currentProgram}
        playerImageUrl={playerImageUrl}
        onTogglePlay={handleTogglePlay}
        onToggleMute={() => setIsMuted((prev) => !prev)}
      />

      <ArticleReaderModal
        article={selectedArticle}
        relatedArticles={relatedArticles}
        onClose={() => {
          setSelectedArticle(null);
          if (
            window.location.search.includes('article=') ||
            window.location.hash.startsWith('#article-')
          ) {
            window.history.replaceState(null, '', window.location.pathname);
          }
        }}
        onSelectArticle={(article) => {
          setSelectedArticle(article);
          window.history.replaceState(
            null,
            '',
            `${window.location.pathname}?article=${article.slug}`
          );
        }}
        onDeleteCustomArticle={handleDeleteCustomArticle}
      />

      <ArticleEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onPublish={handlePublishArticle}
      />
    </div>
  );
}
