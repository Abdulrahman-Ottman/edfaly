/**
 * تخزين محلي آمن.
 *
 * localStorage قد يرمي استثناءً (نافذة خاصة، حجب بيانات الموقع، امتلاء
 * المساحة) — وسقوط الموقع بسبب سلّة محفوظة أمر غير مقبول. كل قراءة وكتابة
 * هنا محاطة بـ try/catch، والموقع يعمل كاملاً بلا تخزين.
 */

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* التخزين غير متاح — نتجاهل بصمت ونكمل. */
  }
}

export function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* تجاهل */
  }
}
