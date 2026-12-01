import { Instagram, MessageSquare, Send } from 'lucide-react';
import { site } from '@/config/site';
import { useDocumentMeta } from '@/lib/meta';
import { buildGeneralMessage, formatPhone, waLink } from '@/lib/whatsapp';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonAnchor } from '@/components/ui/Button';
import { CopyButton } from '@/components/ui/CopyButton';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { GlassCard } from '@/components/ui/GlassCard';

export default function ContactPage() {
  const { primary, secondary } = site.whatsapp;

  useDocumentMeta({
    title: 'تواصل معنا',
    description: `راسلنا على واتساب: ${formatPhone(primary)}. ساعات الدعم، الخط الثاني.`,
    path: '/contact',
  });

  const lines = [
    { number: primary, label: 'الخط الأول', note: 'للطلبات والاستفسارات', primary: true },
    ...(secondary
      ? [{ number: secondary, label: 'الخط الثاني', note: 'إن كان الأول مشغولاً', primary: false }]
      : []),
  ];

  return (
    <>
      <PageHeader
        title="تواصل معنا"
        crumbs={[{ label: 'الرئيسية', to: '/' }, { label: 'تواصل معنا' }]}
      />

      <section className="container-page py-10">
        <div className="grid gap-4 md:grid-cols-2">
          {lines.map((line) => (
  
   <GlassCard key={line.number} className="flex flex-col gap-4" padded={false}>
              <div className="flex flex-col gap-4 p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-mint-dim">
                      <WhatsAppIcon className="size-6 text-mint" />
                    </span>
                    <div className="flex flex-col">
                      <span className="font-display text-h3">{line.label}</span>
                      <span className="text-caption text-ink-faint">{line.note}</span>
                    </div>
                  </div>
                </div>

                <span className="font-display text-h3 text-ink">
                  <bdi>{formatPhone(line.number)}</bdi>
                </span>

                <div className="flex flex-wrap gap-2">
                  <ButtonAnchor
                    href={waLink(buildGeneralMessage(), line.number)}
                    variant={line.primary ? 'primary' : 'secondary'}
                  >
                    <WhatsAppIcon className="size-5" />
                    افتح المحادثة
                  </ButtonAnchor>
                  <CopyButton value={`+${line.number}`} label="انسخ الرقم" />
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* قنوات أخرى */}
        {site.social.telegram || site.social.instagram || site.social.facebook ? (
          <div className="mt-10 flex flex-col gap-4">
            <h2 className="flex items-center gap-2 font-display text-h2">
              <MessageSquare className="size-6 text-mint" aria-hidden="true" />
              قنوات أخرى
            </h2>
            <div className="flex flex-wrap gap-3">
              {site.social.telegram ? (
                <ButtonAnchor
                  href={`https://t.me/${site.social.telegram}`}
                  variant="secondary"
                  size="sm"
                >
                  <Send className="size-4" aria-hidden="true" />
                  تيليغرام
                </ButtonAnchor>
              ) : null}
              {site.social.instagram ? (
                <ButtonAnchor
                  href={`https://instagram.com/${site.social.instagram}`}
                  variant="secondary"
                  size="sm"
                >
                  <Instagram className="size-4" aria-hidden="true" />
                  إنستغرام
                </ButtonAnchor>
              ) : null}
            </div>
          </div>
        ) : null}
      </section>

    </>
  );
}
