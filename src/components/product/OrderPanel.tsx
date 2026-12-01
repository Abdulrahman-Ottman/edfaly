import { useState } from 'react';
import { Check, Copy, Info } from 'lucide-react';
import type { Product } from '@/data/types';
import { defaultVariant, findVariant } from '@/lib/catalog';
import { useCatalogData } from '@/lib/admin-store';
import { useCopy } from '@/lib/hooks';
import { buildInquiryMessage, waLink } from '@/lib/whatsapp';
import { Button, ButtonAnchor } from '@/components/ui/Button';
import { PriceStack } from '@/components/ui/Price';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { VariantSelector } from './VariantSelector';

export function OrderPanel({ product }: { product: Product }) {
  useCatalogData();
  const { copied, copy } = useCopy();
  const [variantId, setVariantId] = useState(() => defaultVariant(product)?.id ?? '');
  const variant = findVariant(product, variantId) ?? defaultVariant(product);
  const message = buildInquiryMessage(product, variant);
  return <div className="flex flex-col gap-5 rounded-card-lg glass p-5 md:p-6">
    <div className="flex flex-col gap-3"><h2 className="font-display text-h3">اختر الخيار المناسب</h2><VariantSelector product={product} value={variant?.id ?? ''} onChange={setVariantId} /></div>
    {variant && <div className="flex items-end justify-between gap-4 rounded-xl bg-bg-deep/50 p-4"><span className="text-sm2 text-ink-muted">سعر الخيار</span><PriceStack usd={variant.usd} sypClassName="text-h2" /></div>}
    <ButtonAnchor href={waLink(message)} size="lg" block><WhatsAppIcon className="size-5" />تواصل معنا</ButtonAnchor>
    <Button variant="ghost" onClick={() => void copy(message)}>{copied ? <Check className="size-4" /> : <Copy className="size-4" />}{copied ? 'تم نسخ الاستفسار' : 'نسخ رسالة الاستفسار'}</Button>
    <p className="flex items-start gap-2 text-caption leading-relaxed text-ink-faint"><Info className="mt-0.5 size-3.5 shrink-0" />يفتح واتساب برسالة تتضمن المنتج والخيار والسعر. يمكنك مراجعتها وإرسالها بنفسك.</p>
  </div>;
}
