import { Link } from 'react-router-dom';
import { Clock, Zap } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { CardDesign, CustomField, Product } from '@/data/types';
import { minUsd, isSoldOut, getCategoryById } from '@/lib/catalog';
import { appliesTo, fieldValue, useCatalogData } from '@/lib/admin-store';
import { buildInquiryMessage, waLink } from '@/lib/whatsapp';
import { ProductMedia } from './ProductMedia';
import { BrandTile } from '@/components/ui/BrandTile';
import { ProductBadgeChip, StockChip } from '@/components/ui/Badge';
import { Price } from '@/components/ui/Price';
import { WhatsAppIcon } from '@/components/ui/Icons';

const brightness = (hex: string) => .2126 * parseInt(hex.slice(1,3),16) + .7152 * parseInt(hex.slice(3,5),16) + .0722 * parseInt(hex.slice(5,7),16);
export function ProductCard({ product, design, fields: fieldDefinitions, preview = false }: { product: Product; design?: CardDesign; fields?: CustomField[]; preview?: boolean }) {
  const catalog = useCatalogData();
  const card = design ?? product.cardDesign ?? catalog.card;
  const light = brightness(card.background) > 180;
  const category = getCategoryById(product.category);
  const fields = (fieldDefinitions ?? catalog.fields).filter(f => f.showOnCard && appliesTo(f, product) && product.customFields?.[f.id] !== undefined && product.customFields[f.id] !== '');
  const style = {
    '--card-background': card.background, '--card-accent': card.accent, '--card-padding': card.padding + 'px',
    '--card-text': light ? '#17251f' : '#eaf4f0', '--card-muted': light ? '#65766d' : '#9fb8b1',
    '--card-line': light ? '#e8eee9' : 'rgb(255 255 255 / .09)',
    '--card-subtle': light ? '#f4f8f4' : 'rgb(255 255 255 / .04)',
    '--card-button-ink': brightness(card.accent) > 160 ? '#052019' : '#ffffff',
    backgroundColor: card.background, borderRadius: card.radius, padding: card.padding, textAlign: card.align,
  } as CSSProperties;
  return <article className={'product-card product-card--'+card.layout} style={style}>
    {!preview && <Link to={'/products/'+product.slug} className="product-card-link" aria-label={'تفاصيل '+product.name} />}
    {card.blocks.filter(b => b.visible).map((block, index) => {
      switch (block.id) {
        case 'brand': return <div key={block.id} className={'product-card-brand'+(index === 0 ? ' product-card-brand--top' : '')}>
          <div className="product-card-cover"><ProductMedia product={product} design={card} />
            <span className={'product-fulfillment '+(product.fulfillment === 'instant' ? 'is-digital' : '')}>{product.fulfillment === 'instant' ? <Zap size={14} /> : <Clock size={14} />}{product.fulfillment === 'instant' ? 'تسليم كود رقمي' : 'تنفيذ يدوي'}</span>
          </div>
          <div className="product-card-identity"><div className="product-card-icon"><BrandTile product={product} size="lg" /></div><span className="product-brand-label">{product.brandLabel || category?.name || product.nameEn || 'منتج رقمي'}</span></div>
        </div>;
        case 'title': return <div key={block.id} className="product-card-title"><h3>{product.name}</h3><div className="flex flex-wrap gap-2">{product.badge && <ProductBadgeChip badge={product.badge} />}{isSoldOut(product) && <StockChip stock="out" />}</div></div>;
        case 'description': return <p key={block.id} className="product-card-description">{product.shortDesc}</p>;
        case 'fields': return fields.length ? <dl key={block.id} className="product-card-fields">{fields.map(f => <div key={f.id}><dt>{f.label}</dt><dd>{fieldValue(product.customFields?.[f.id])}</dd></div>)}</dl> : null;
        case 'price': return <div key={block.id} className="product-card-price"><Price usd={minUsd(product)} prefix="يبدأ من" size="md" /></div>;
        case 'delivery': return <div key={block.id} className="product-card-delivery"><Clock size={14} /><span>{product.deliveryEta}</span><span className="ms-auto">{product.variants.length} خيارات</span></div>;
        case 'button': return preview
          ? <span key={block.id} className="product-card-button"><span>تواصل معنا</span><WhatsAppIcon className="size-4" /></span>
          : <a key={block.id} href={waLink(buildInquiryMessage(product))} target="_blank" rel="noopener noreferrer" className="product-card-button" aria-label={'تواصل معنا بخصوص '+product.name}><span>تواصل معنا</span><WhatsAppIcon className="size-4" /></a>;
        default: return null;
      }
    })}
  </article>;
}
