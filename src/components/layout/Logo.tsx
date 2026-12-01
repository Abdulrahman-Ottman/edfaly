import { Link } from 'react-router-dom';
import { site } from '@/config/site';
import { cn } from '@/lib/cn';
import { asset } from '@/lib/asset';

export function LogoMark({ className }: { className?: string }) {
  return <img src={asset('/brand/logo-mark-v2.png')} alt="" aria-hidden="true" className={cn('size-10 shrink-0', className)} width="40" height="40" />;
}
export function Logo({ withTagline = false, className }: { withTagline?: boolean; className?: string }) {
  return <Link to="/" aria-label={`${site.brand.name} — الصفحة الرئيسية`} className={cn('brand-signature group inline-flex flex-col items-start gap-1.5', className)}>
    <img src={asset('/brand/logo-v2.png')} alt={site.brand.name} width="164" height="64" className="h-14 w-auto transition-opacity group-hover:opacity-85" />
    {withTagline && <span className="text-caption text-ink-faint">{site.brand.tagline}</span>}
  </Link>;
}
