const ARABIC_DIACRITICS_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

/**
 * Strip HTML tags safely so search never matches markup like "strong", "ul", or "li".
 */
export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalize Arabic characters for forgiving search:
 * - Removes tashkeel/diacritics & tatweel
 * - Normalizes alef variants (أ إ آ ٱ -> ا)
 * - Normalizes taa marbuta (ة -> ه) and alef maksura (ى -> ي)
 * - Normalizes waw/ya hamza (ؤ -> و, ئ -> ي)
 */
export function normalizeArabic(text: string): string {
  return text
    .replace(ARABIC_DIACRITICS_REGEX, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي');
}

export function normalizeSearchText(text: string): string {
  return normalizeArabic(stripHtml(text)).toLowerCase().trim();
}
