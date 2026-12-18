import { useEffect, useState } from 'react';
import { Check, Link2, Trash2, X } from 'lucide-react';
import { Article } from '../types';
import { formatFrenchDate } from '../utils/seo';

interface ArticleReaderModalProps {
  article: Article | null;
  relatedArticles: Article[];
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
  onDeleteCustomArticle: (id: string) => void;
}

export function ArticleReaderModal({
  article,
  relatedArticles,
  onClose,
  onSelectArticle,
  onDeleteCustomArticle,
}: ArticleReaderModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?article=${article.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-article-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/55 p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative my-0 min-h-screen w-full max-w-3xl bg-white shadow-2xl sm:my-6 sm:min-h-0 sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-stone-200 bg-white/95 px-5 py-3.5 backdrop-blur-sm sm:rounded-t-xl sm:px-8">
          <div className="flex min-w-0 items-center gap-2 text-xs text-stone-500">
            <span className="font-semibold text-[#b91c1c]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.readTimeMinutes} min de lecture</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-stone-200 px-3 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Lien copié
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  Partager
                </>
              )}
            </button>

            {article.isCustom && (
              <button
                type="button"
                onClick={() => onDeleteCustomArticle(article.id)}
                title="Supprimer cet article"
                aria-label="Supprimer cet article"
                className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-md border border-stone-200 text-stone-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l’article"
              className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-md text-stone-600 transition-colors hover:bg-stone-100 hover:text-[#141413]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Article body */}
        <article className="px-5 py-8 sm:px-10 sm:py-10">
          <header>
            <h2
              id="reader-article-title"
              className="font-serif text-3xl leading-[1.18] font-bold text-[#141413] sm:text-4xl"
            >
              {article.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-stone-600">
              {article.excerpt}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 border-b border-stone-200 pb-5 text-xs text-stone-500">
              <span className="font-semibold text-[#141413]">Par {article.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAt}>
                Publié le {formatFrenchDate(article.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>Radio Sidi Maârouf</span>
            </div>
          </header>

          {article.imageUrl && (
            <figure className="mt-7">
              <div className="aspect-[16/9] overflow-hidden rounded-lg bg-stone-100">
                <img
                  src={article.imageUrl}
                  alt={article.imageAlt || article.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              {article.imageCaption && (
                <figcaption className="mt-2 font-serif text-xs italic text-stone-500">
                  {article.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="mx-auto mt-8 max-w-[65ch] space-y-5 text-[16px] leading-[1.78] text-stone-800">
            {article.content.map((paragraph, index) => (
              <p
                key={index}
                className={index === 0 ? 'editorial-drop-cap' : undefined}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {article.pullQuote && (
            <blockquote className="mx-auto my-8 max-w-[58ch] border-y border-stone-200 py-6 text-center font-serif text-xl leading-snug italic text-[#141413] sm:text-2xl">
              {article.pullQuote}
            </blockquote>
          )}

          {article.keywords.length > 0 && (
            <div className="mt-8 border-t border-stone-200 pt-5 text-xs text-stone-500">
              <span className="font-semibold text-stone-700">Mots-clés : </span>
              {article.keywords.join(' · ')}
            </div>
          )}

          {relatedArticles.length > 0 && (
            <section className="mt-10 border-t border-stone-200 pt-7">
              <h3 className="font-serif text-lg font-bold text-[#141413]">
                À lire également
              </h3>
              <div className="mt-4 divide-y divide-stone-200">
                {relatedArticles.map((related) => (
                  <button
                    key={related.id}
                    type="button"
                    onClick={() => onSelectArticle(related)}
                    className="flex w-full cursor-pointer flex-col items-start gap-1 py-3.5 text-left transition-colors hover:text-[#b91c1c]"
                  >
                    <span className="text-xs font-medium text-[#b91c1c]">
                      {related.category} · {formatFrenchDate(related.publishedAt)}
                    </span>
                    <span className="font-serif text-base font-semibold text-[#141413]">
                      {related.title}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </div>
  );
}
