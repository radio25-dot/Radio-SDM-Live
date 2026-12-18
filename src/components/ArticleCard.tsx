import { useState } from 'react';
import { Radio } from 'lucide-react';
import { Article } from '../types';
import { formatFrenchDate } from '../utils/seo';

interface ArticleCardProps {
  article: Article;
  variant?: 'lead' | 'grid' | 'compact';
  onOpen: (article: Article) => void;
}

function EditorialCover({
  article,
  className = '',
}: {
  article: Article;
  className?: string;
}) {
  const toneClasses =
    article.coverTone === 'crimson'
      ? 'from-[#3b0a1a] via-[#6d122f] to-[#230610] text-white'
      : article.coverTone === 'slate'
        ? 'from-[#172033] via-[#24324a] to-[#111827] text-white'
        : 'from-[#edeae4] via-[#e4dfd7] to-[#d9d2c7] text-[#141413]';

  const waveColor =
    article.coverTone === 'stone' ? 'rgba(20,20,19,0.16)' : 'rgba(255,255,255,0.18)';

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br p-5 sm:p-6 ${toneClasses} ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 320 96"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-20 w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 64 Q40 20 80 64 T160 64 T240 64 T320 64"
          fill="none"
          stroke={waveColor}
          strokeWidth="2"
        />
        <path
          d="M0 78 Q55 40 110 78 T220 78 T320 78"
          fill="none"
          stroke={waveColor}
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-wider uppercase opacity-80">
        <span>{article.category}</span>
        <Radio className="h-4 w-4 shrink-0" aria-hidden="true" />
      </div>

      <p className="relative z-10 line-clamp-3 font-serif text-lg leading-snug font-semibold sm:text-xl">
        {article.title}
      </p>
    </div>
  );
}

export function ArticleCard({
  article,
  variant = 'grid',
  onOpen,
}: ArticleCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(article.imageUrl) && !imgFailed;

  if (variant === 'lead') {
    return (
      <article className="group grid cursor-pointer grid-cols-1 items-stretch gap-6 border-b border-stone-200 pb-8 md:grid-cols-12 md:gap-8">
        <div
          onClick={() => onOpen(article)}
          onKeyDown={(e) => e.key === 'Enter' && onOpen(article)}
          role="button"
          tabIndex={0}
          aria-label={`Lire l'article : ${article.title}`}
          className="relative aspect-[16/9] overflow-hidden rounded-lg bg-stone-100 md:col-span-7 md:aspect-auto md:min-h-[300px]"
        >
          {showImage ? (
            <img
              src={article.imageUrl}
              alt={article.imageAlt || article.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <EditorialCover article={article} className="h-full w-full" />
          )}
        </div>

        <div className="flex flex-col justify-center md:col-span-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
            <span className="font-semibold text-[#b91c1c]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>À la une</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.readTimeMinutes} min</span>
          </div>

          <h3 className="mt-3 font-serif text-2xl leading-tight font-bold text-[#141413] sm:text-3xl">
            <button
              type="button"
              onClick={() => onOpen(article)}
              className="cursor-pointer text-left transition-colors duration-150 hover:text-[#b91c1c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
            >
              {article.title}
            </button>
          </h3>

          <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
            {article.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-stone-500">
            <span className="font-medium text-stone-800">{article.author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>
              {formatFrenchDate(article.publishedAt)}
            </time>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="group border-b border-stone-200 py-5 last:border-b-0">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline sm:gap-6">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-semibold text-[#b91c1c]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAt}>
                {formatFrenchDate(article.publishedAt)}
              </time>
            </div>
            <h3 className="mt-1.5 font-serif text-lg leading-snug font-semibold text-[#141413] sm:text-xl">
              <button
                type="button"
                onClick={() => onOpen(article)}
                className="cursor-pointer text-left transition-colors duration-150 hover:text-[#b91c1c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
              >
                {article.title}
              </button>
            </h3>
            <p className="mt-1.5 line-clamp-2 max-w-[68ch] text-sm text-stone-600">
              {article.excerpt}
            </p>
          </div>
          <span className="shrink-0 tabular-nums text-xs text-stone-500">
            {article.readTimeMinutes} min de lecture
          </span>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col">
      <div
        onClick={() => onOpen(article)}
        onKeyDown={(e) => e.key === 'Enter' && onOpen(article)}
        role="button"
        tabIndex={0}
        aria-label={`Lire l'article : ${article.title}`}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg bg-stone-100"
      >
        {showImage ? (
          <img
            src={article.imageUrl}
            alt={article.imageAlt || article.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <EditorialCover article={article} className="h-full w-full" />
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <span className="font-semibold text-[#b91c1c]">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{article.readTimeMinutes} min</span>
          {article.isCustom && (
            <>
              <span aria-hidden="true">·</span>
              <span>Ajouté</span>
            </>
          )}
        </div>

        <h3 className="mt-2 font-serif text-xl leading-snug font-bold text-[#141413]">
          <button
            type="button"
            onClick={() => onOpen(article)}
            className="cursor-pointer text-left transition-colors duration-150 hover:text-[#b91c1c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
          >
            {article.title}
          </button>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone-600">
          {article.excerpt}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4 text-xs text-stone-500">
          <span className="font-medium text-stone-800">{article.author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt}>
            {formatFrenchDate(article.publishedAt)}
          </time>
        </div>
      </div>
    </article>
  );
}
