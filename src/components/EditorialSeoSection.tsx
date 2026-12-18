import { useState } from 'react';
import { Check, Copy, Download, PenLine } from 'lucide-react';
import { Article } from '../types';
import {
  buildSiteJsonLd,
  buildSitemapXml,
  downloadTextFile,
  STREAM_URL,
} from '../utils/seo';

interface EditorialSeoSectionProps {
  articles: Article[];
  onOpenEditor: () => void;
}

export function EditorialSeoSection({
  articles,
  onOpenEditor,
}: EditorialSeoSectionProps) {
  const [copiedStream, setCopiedStream] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);

  const origin =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://radiosidimaarouf.ma/';

  const handleCopyStream = async () => {
    try {
      await navigator.clipboard.writeText(STREAM_URL);
      setCopiedStream(true);
      setTimeout(() => setCopiedStream(false), 2000);
    } catch {
      setCopiedStream(false);
    }
  };

  const handleCopyJsonLd = async () => {
    try {
      await navigator.clipboard.writeText(
        JSON.stringify(buildSiteJsonLd(articles, origin), null, 2)
      );
      setCopiedSchema(true);
      setTimeout(() => setCopiedSchema(false), 2000);
    } catch {
      setCopiedSchema(false);
    }
  };

  const handleDownloadSitemap = () => {
    const xml = buildSitemapXml(articles, origin);
    downloadTextFile('sitemap.xml', xml, 'application/xml');
  };

  return (
    <section
      id="redaction"
      className="border-t border-stone-200 bg-[#f6f5f2] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#b91c1c] uppercase">
              Rédaction &amp; visibilité en ligne
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#141413]">
              Une radio locale pensée pour être trouvée facilement
            </h2>
            <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-stone-600">
              Chaque article publié sur Radio Sidi Maârouf génère automatiquement
              ses balises de référencement (titre, méta-description, mots-clés et
              données structurées Schema.org) afin d’aider les auditeurs à découvrir
              votre antenne d’information et de sport sur Google.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md bg-[#141413] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-stone-800"
              >
                <PenLine className="h-4 w-4" />
                Rédiger un article
              </button>
              <button
                type="button"
                onClick={handleDownloadSitemap}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-[#141413] transition-colors hover:border-stone-500"
              >
                <Download className="h-4 w-4" />
                Télécharger sitemap.xml
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <dl className="divide-y divide-stone-200 border-y border-stone-200">
              <div className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center">
                <dt className="text-sm font-medium text-stone-700">
                  Articles publiés et indexables
                </dt>
                <dd className="tabular-nums text-sm font-semibold text-[#141413]">
                  {articles.length} articles
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center">
                <dt className="text-sm font-medium text-stone-700">
                  Flux audio direct MP3
                </dt>
                <dd className="flex items-center gap-2">
                  <span className="max-w-[230px] truncate text-xs text-stone-600">
                    {STREAM_URL}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyStream}
                    aria-label="Copier le lien du flux audio"
                    className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded border border-stone-300 bg-white px-2.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
                  >
                    {copiedStream ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copié
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copier
                      </>
                    )}
                  </button>
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center">
                <dt className="text-sm font-medium text-stone-700">
                  Données structurées RadioStation
                </dt>
                <dd>
                  <button
                    type="button"
                    onClick={handleCopyJsonLd}
                    className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded border border-stone-300 bg-white px-2.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
                  >
                    {copiedSchema ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        JSON-LD copié
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copier JSON-LD
                      </>
                    )}
                  </button>
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center">
                <dt className="text-sm font-medium text-stone-700">
                  Compatibilité mobile
                </dt>
                <dd className="text-sm text-[#141413]">
                  Téléphone, tablette &amp; ordinateur
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
