/**
 * تطبيع النص العربي للبحث.
 *
 * المشكلة التي يحلّها: الزائر يكتب «ستيم» أو «شدات ببجى» أو «steam»، وأسماء
 * المنتجات مكتوبة بصيغة واحدة فقط. بدون تطبيع، بحثٌ واحد خاطئ الهمزة يُرجع
 * لا شيء — وهو أسرع طريق لخسارة الزائر.
 *
 * ما نفعله: إزالة التشكيل والتطويل، وتوحيد الهمزات والتاء المربوطة والألف
 * المقصورة، وتصغير الحروف اللاتينية.
 */

/** التشكيل (فتحة/ضمة/كسرة/شدة/سكون/تنوين) + علامات قرآنية. */
const TASHKEEL = /[ؐ-ًؚ-ٰٟۖ-ۭ]/g;
/** التطويل: ـــ */
const TATWEEL = /ـ/g;

export function normalizeAr(input: string): string {
  return input
    .toLowerCase()
    .replace(TASHKEEL, '')
    .replace(TATWEEL, '')
    .replace(/[آأإٱ]/g, 'ا') // آ إ أ ٱ → ا
    .replace(/ة/g, 'ه') // ة → ه
    .replace(/ى/g, 'ي') // ى → ي
    .replace(/ؤ/g, 'و') // ؤ → و
    .replace(/ئ/g, 'ي') // ئ → ي
    .replace(/[يی]/g, 'ي') // ی (فارسية) → ي
    .replace(/ک/g, 'ك') // ک (فارسية) → ك
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * هل يطابق النص كل كلمات الاستعلام؟ (مطابقة جزئية لكل كلمة على حدة، فيصحّ
 * البحث بـ «ببجي 660» أو «steam 10»).
 */
export function matchesQuery(haystack: string[], query: string): boolean {
  const q = normalizeAr(query);
  if (!q) return true;
  const hay = normalizeAr(haystack.filter(Boolean).join(' '));
  return q.split(' ').every((token) => hay.includes(token));
}
