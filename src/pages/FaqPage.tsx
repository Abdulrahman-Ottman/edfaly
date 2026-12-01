import { useMemo, useState } from 'react';
import { FAQ_GROUPS } from '@/data/faq';
import { useCatalogData } from '@/lib/admin-store';
import { matchesQuery } from '@/lib/arabic';
import { useDocumentMeta } from '@/lib/meta';
import { PageHeader } from '@/components/layout/PageHeader';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';
import { SearchInput } from '@/components/ui/SearchInput';
import { FinalCta } from '@/components/sections/FinalCta';

export default function FaqPage() {
  const [query, setQuery] = useState('');
  const { faq } = useCatalogData();
  const FAQ = useMemo(() => faq.filter(f => f.active), [faq]);

  const results = useMemo(
    () => (query.trim() ? FAQ.filter((item) => matchesQuery([item.q, item.a], query)) : FAQ),
    [query, FAQ],
  );

  /* بيانات منظّمة للأسئلة — تظهر أحياناً مباشرةً في نتائج البحث. */
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    }),
    [FAQ],
  );

  useDocumentMeta({
    title: 'الأسئلة الشائعة',
    description:
      'كل ما يُسأل عنه قبل الطلب: طرق الدفع، أزمنة التسليم، الضمان والاسترجاع، وما نطلبه (وما لا نطلبه) من حسابك.',
    path: '/faq',
    jsonLd,
  });

  return (
    <>
      <PageHeader
        title="الأسئلة الشائعة"
        subtitle="جمعنا هنا ما يُسأل عنه فعلاً في المحادثات ."
        crumbs={[{ label: 'الرئيسية', to: '/' }, { label: 'الأسئلة' }]}
      >
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="ابحث في الأسئلة…"
          className="max-w-md"
        />
      </PageHeader>

      <section className="container-page py-10">
        {!FAQ.length && <p className="rounded-card glass p-8 text-center text-ink-muted">سنضيف الأسئلة الشائعة هنا قريباً. يمكنك التواصل معنا لأي استفسار.</p>}
        {query.trim() ? (
          <div className="mx-auto max-w-3xl">
            <p className="mb-4 text-caption text-ink-faint" aria-live="polite">
              <bdi className="text-ink-muted">{results.length}</bdi> نتيجة
            </p>

            {results.length > 0 ? (
              <Accordion>
                {results.map((item) => (
                  <AccordionItem key={item.id} question={item.q} defaultOpen>
                    {item.a}
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <p className="rounded-card glass p-8 text-center text-sm2 text-ink-muted">
                لا سؤال مطابق. اسألنا مباشرةً على واتساب وسنجيبك — ونضيف السؤال إلى هذه الصفحة
                إن كان مفيداً لغيرك.
              </p>
            )}
          </div>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-10">
            {FAQ_GROUPS.map((group) => {
              const items = FAQ.filter((item) => item.group === group.id);
              if (items.length === 0) return null;

              return (
                <div key={group.id} className="flex flex-col gap-4">
                  <h2 className="flex items-center gap-3 font-display text-h2">
                    <span aria-hidden="true" className="h-px w-6 bg-mint/50" />
                    {group.label}
                  </h2>
                  <Accordion>
                    {items.map((item) => (
                      <AccordionItem key={item.q} question={item.q}>
                        {item.a}
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <FinalCta />
    </>
  );
}
