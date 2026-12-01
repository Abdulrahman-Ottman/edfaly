import { useDocumentMeta } from '@/lib/meta';
import { site } from '@/config/site';
import { Hero } from '@/components/sections/Hero';
import { FeaturedProducts } from '@/components/sections/FeaturedProducts';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { PaymentStrip } from '@/components/sections/PaymentStrip';

export default function Home() {
  useDocumentMeta({ description: site.brand.pitch, path: '/' });
  return <><Hero /><FeaturedProducts /><HowItWorks /><PaymentStrip /></>;
}
