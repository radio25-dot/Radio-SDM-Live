import { useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { Article, ArticleCategory } from '../types';
import { PRESET_COVERS } from '../data/articles';
import { estimateReadTime, slugify } from '../utils/seo';

interface ArticleEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (article: Article) => void;
}

const CATEGORIES: ArticleCategory[] = [
  'Actualités',
  'Sport',
  'Casablanca',
  'Interviews',
];

export function ArticleEditorModal({
  isOpen,
  onClose,
  onPublish,
}: ArticleEditorModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ArticleCategory>('Actualités');
  const [author, setAuthor] = useState('Rédaction Radio Sidi Maârouf');
  const [excerpt, setExcerpt] = useState('');
  const [body, setBody] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [keywordsInput, setKeywordsInput] = useState(
    'Radio Sidi Maârouf, Casablanca, actualités'
  );
  const [imageUrl, setImageUrl] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const previewSlug = slugify(title || 'nouvel-article-radio-sidi-maarouf');
  const previewDesc =
    seoDescription.trim() ||
    excerpt.trim() ||
    'Rédigez un résumé clair entre 120 et 160 caractères pour améliorer la visibilité sur Google.';

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Veuillez choisir un fichier image (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setError('L’image doit faire moins de 3 Mo.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setError(null);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanExcerpt = excerpt.trim();
    const paragraphs = body
      .split(/\n\s*\n|\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (cleanTitle.length < 10) {
      setError('Le titre doit contenir au moins 10 caractères.');
      return;
    }
    if (cleanExcerpt.length < 20) {
      setError('Ajoutez un chapeau d’au moins 20 caractères.');
      return;
    }
    if (paragraphs.length === 0) {
      setError('Veuillez rédiger le contenu de votre article.');
      return;
    }

    const keywords = keywordsInput
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);

    const newArticle: Article = {
      id: `custom-${Date.now()}`,
      slug: `${slugify(cleanTitle)}-${Date.now().toString().slice(-4)}`,
      title: cleanTitle,
      category,
      excerpt: cleanExcerpt,
      content: paragraphs,
      author: author.trim() || 'Rédaction Radio Sidi Maârouf',
      publishedAt: new Date().toISOString().split('T')[0],
      readTimeMinutes: estimateReadTime(paragraphs),
      imageUrl: imageUrl || undefined,
      imageAlt: cleanTitle,
      seoDescription: (seoDescription.trim() || cleanExcerpt).slice(0, 165),
      keywords: keywords.length > 0 ? keywords : ['Radio Sidi Maârouf', category],
      isCustom: true,
      coverTone: category === 'Sport' ? 'crimson' : category === 'Casablanca' ? 'stone' : 'slate',
    };

    onPublish(newArticle);
    setTitle('');
    setExcerpt('');
    setBody('');
    setSeoDescription('');
    setImageUrl('');
    setError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/55 p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative my-0 min-h-screen w-full max-w-2xl bg-white shadow-2xl sm:my-6 sm:min-h-0 sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 bg-white px-5 py-4 sm:rounded-t-xl sm:px-7">
          <div>
            <h2
              id="editor-modal-title"
              className="font-serif text-xl font-bold text-[#141413]"
            >
              Publier un article
            </h2>
            <p className="text-xs text-stone-500">
              Optimisé automatiquement pour le référencement web (SEO).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l’éditeur"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-stone-600 transition-colors hover:bg-stone-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-5 py-6 sm:px-7">
          {error && (
            <div className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="article-title"
              className="block text-sm font-semibold text-[#141413]"
            >
              Titre de l’article
            </label>
            <input
              id="article-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex. Victoire décisive du club casablancais en Botola Pro"
              className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm text-[#141413] outline-none transition-colors focus:border-[#b91c1c]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="article-category"
                className="block text-sm font-semibold text-[#141413]"
              >
                Rubrique
              </label>
              <select
                id="article-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ArticleCategory)}
                className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] outline-none focus:border-[#b91c1c]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="article-author"
                className="block text-sm font-semibold text-[#141413]"
              >
                Auteur
              </label>
              <input
                id="article-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm text-[#141413] outline-none focus:border-[#b91c1c]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="article-excerpt"
              className="block text-sm font-semibold text-[#141413]"
            >
              Chapeau / résumé
            </label>
            <textarea
              id="article-excerpt"
              rows={2}
              required
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Un résumé clair en 1 ou 2 phrases qui donne envie de lire l’article."
              className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm text-[#141413] outline-none focus:border-[#b91c1c]"
            />
          </div>

          <div>
            <label
              htmlFor="article-body"
              className="block text-sm font-semibold text-[#141413]"
            >
              Contenu de l’article
            </label>
            <textarea
              id="article-body"
              rows={6}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Rédigez vos paragraphes séparés par un retour à la ligne."
              className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm leading-relaxed text-[#141413] outline-none focus:border-[#b91c1c]"
            />
          </div>

          {/* Image selection */}
          <div>
            <span className="block text-sm font-semibold text-[#141413]">
              Image de couverture (optionnelle)
            </span>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50">
                <Upload className="h-3.5 w-3.5" />
                Importer une photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
              <button
                type="button"
                onClick={() => setImageUrl('')}
                className={`min-h-[38px] cursor-pointer rounded-md border px-3 text-xs font-medium transition-colors ${
                  !imageUrl
                    ? 'border-[#141413] bg-[#141413] text-white'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                Couverture éditoriale
              </button>
              <select
                aria-label="Choisir une image existante"
                value={PRESET_COVERS.some((p) => p.url === imageUrl) ? imageUrl : ''}
                onChange={(e) => setImageUrl(e.target.value)}
                className="min-h-[38px] rounded-md border border-stone-300 bg-white px-2.5 text-xs text-stone-700 outline-none focus:border-[#b91c1c]"
              >
                <option value="">Choisir dans la galerie…</option>
                {PRESET_COVERS.map((preset) => (
                  <option key={preset.url} value={preset.url}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </div>
            {imageUrl && (
              <div className="mt-2.5 aspect-[16/9] max-w-xs overflow-hidden rounded-md bg-stone-100">
                <img
                  src={imageUrl}
                  alt="Aperçu"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>

          {/* SEO Settings */}
          <div className="border-t border-stone-200 pt-5">
            <h3 className="text-sm font-semibold text-[#141413]">
              Référencement Google (SEO)
            </h3>
            <div className="mt-3 space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="article-seo-desc" className="text-stone-600">
                    Méta-description
                  </label>
                  <span className="tabular-nums text-stone-500">
                    {previewDesc.length}/160
                  </span>
                </div>
                <input
                  id="article-seo-desc"
                  type="text"
                  maxLength={165}
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  placeholder="Description courte affichée dans les résultats de recherche"
                  className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-[#b91c1c]"
                />
              </div>
              <div>
                <label
                  htmlFor="article-keywords"
                  className="block text-xs text-stone-600"
                >
                  Mots-clés (séparés par des virgules)
                </label>
                <input
                  id="article-keywords"
                  type="text"
                  value={keywordsInput}
                  onChange={(e) => setKeywordsInput(e.target.value)}
                  className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-[#b91c1c]"
                />
              </div>

              {/* Live Google Search Snippet Preview */}
              <div className="rounded-lg border border-stone-200 bg-[#f8f7f5] p-4">
                <p className="text-[11px] font-medium text-stone-500">
                  Aperçu dans les moteurs de recherche
                </p>
                <p className="mt-1.5 truncate text-xs text-stone-600">
                  radiosidimaarouf.ma › {previewSlug}
                </p>
                <p className="mt-0.5 truncate text-base font-medium text-[#1a0dab]">
                  {title.trim() || 'Titre de votre article'} | Radio Sidi Maârouf
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-stone-700">
                  {previewDesc}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-stone-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] cursor-pointer rounded-md border border-stone-300 px-4 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="min-h-[42px] cursor-pointer rounded-md bg-[#b91c1c] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b]"
            >
              Publier maintenant
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
