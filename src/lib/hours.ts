/**
 * ساعات خدمة الدعم بتوقيت دمشق.
 *
 * لماذا نحسبها بتوقيت دمشق لا بتوقيت الزائر: العميل في برلين أو دبي يحتاج أن
 * يعرف متى يكون *المشغّل* متاحاً، لا متى تكون الساعة 10 عنده.
 */

import { site } from '@/config/site';

export const DAY_NAMES = [
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
] as const;

export const DAY_NAMES_SHORT = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'] as const;

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export interface ZonedNow {
  day: number;
  hour: number;
  minute: number;
}

/** الوقت الحالي في دمشق، بلا أي مكتبة خارجية. */
export function damascusNow(now: Date = new Date()): ZonedNow {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: site.support.timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  let day = now.getDay();
  let hour = now.getHours();
  let minute = now.getMinutes();

  for (const part of formatter.formatToParts(now)) {
    if (part.type === 'weekday') day = WEEKDAY_INDEX[part.value] ?? day;
    if (part.type === 'hour') hour = (Number.parseInt(part.value, 10) || 0) % 24;
    if (part.type === 'minute') minute = Number.parseInt(part.value, 10) || 0;
  }

  return { day, hour, minute };
}

function windowFor(day: number) {
  return site.support.windows.find((w) => w.day === day);
}

export interface DaySlot {
  day: number;
  name: string;
  shortName: string;
  from: number | null;
  to: number | null;
  isToday: boolean;
  /** الساعة الحالية تقع داخل نافذة هذا اليوم. */
  isLive: boolean;
}

export interface SupportStatus {
  open: boolean;
  /** «مفتوح الآن» / «مغلق الآن» */
  label: string;
  /** «نرد عادةً خلال 10 دقائق» / «نفتح غداً 10:00» */
  detail: string;
  now: ZonedNow;
}

export function getSupportStatus(now: Date = new Date()): SupportStatus {
  const zoned = damascusNow(now);
  if (!site.support.windows.length) return { open: false, label: 'تواصل معنا', detail: 'راسلنا على واتساب وسنرد عليك في أقرب وقت.', now: zoned };
  const today = windowFor(zoned.day);
  const isOpen =
    today?.from != null && today.to != null && zoned.hour >= today.from && zoned.hour < today.to;

  if (isOpen) {
    return {
      open: true,
      label: 'مفتوح الآن',
      detail: site.support.avgReplyMinutes > 0 ? `نرد عادةً خلال ${site.support.avgReplyMinutes} دقائق` : 'تواصل معنا على واتساب',
      now: zoned,
    };
  }

  // أقرب نافذة قادمة خلال الأسبوع.
  for (let offset = 0; offset <= 7; offset += 1) {
    const dayIndex = (zoned.day + offset) % 7;
    const slot = windowFor(dayIndex);
    if (slot?.from == null) continue;
    if (offset === 0 && zoned.hour >= slot.from) continue;

    const time = `${slot.from}:00`;
    const when =
      offset === 0 ? `اليوم ${time}` : offset === 1 ? `غداً ${time}` : `${DAY_NAMES[dayIndex]} ${time}`;
    return {
      open: false,
      label: 'مغلق الآن',
      detail: `نفتح ${when} — أرسل طلبك الآن وسنرد أول ما نفتح`,
      now: zoned,
    };
  }

  return {
    open: false,
    label: 'مغلق الآن',
    detail: 'أرسل طلبك على واتساب وسنرد في أقرب وقت',
    now: zoned,
  };
}

/** الشبكة الأسبوعية التي يرسمها مكوّن «ساعات الخدمة». */
export function getWeekGrid(now: Date = new Date()): DaySlot[] {
  const zoned = damascusNow(now);
  // نبدأ الأسبوع من السبت كما هو معتاد محلياً.
  const order = [6, 0, 1, 2, 3, 4, 5];

  return order.map((day) => {
    const slot = windowFor(day);
    const from = slot?.from ?? null;
    const to = slot?.to ?? null;
    return {
      day,
      name: DAY_NAMES[day] ?? '',
      shortName: DAY_NAMES_SHORT[day] ?? '',
      from,
      to,
      isToday: day === zoned.day,
      isLive: day === zoned.day && from != null && to != null && zoned.hour >= from && zoned.hour < to,
    };
  });
}

/** «10:00 – 23:00» أو «مغلق» */
export function formatSlot(slot: DaySlot): string {
  if (slot.from == null || slot.to == null) return 'مغلق';
  return `${slot.from}:00 – ${slot.to}:00`;
}
