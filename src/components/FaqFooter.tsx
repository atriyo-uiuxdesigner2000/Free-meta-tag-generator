import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  SPECIALIZED_SEO_PAGES,
  type SeoFaqItem,
  type SeoPageConfig,
  type SeoPageId,
} from '../data/seoPages';

const BASE_FAQ_ITEMS: SeoFaqItem[] = [
  {
    id: 'what-are-meta-tags',
    question: 'What are Meta Tags?',
    answer: [
      'Meta tags are small snippets of HTML code placed inside the invisible <head> section of a webpage. Visitors never see them directly on the page, but search engines like Google and messaging apps like WhatsApp, LinkedIn, X, and Facebook read them to understand what your page is about.',
      'Good meta tags help your page display a clear headline, an inviting summary, and a crisp preview image whenever someone finds your site in search results or shares your link with a friend.',
    ],
  },
  {
    id: 'why-1200x630',
    question: 'Why is 1200 × 630 px the best OG image size?',
    answer: [
      'Social platforms display shared link cards in a wide landscape frame with a 1.91:1 aspect ratio. An image measuring 1200 pixels wide by 630 pixels tall matches that exact ratio while remaining sharp on high-resolution smartphone and desktop screens.',
      'If your image is too small or square, platforms may stretch it, blur it, or crop off important text near the top and bottom edges. Keep key logos and headlines centered inside a safe margin for clean display across every app.',
    ],
  },
  {
    id: 'how-to-paste',
    question: 'How do I paste this into WordPress, React, or Next.js?',
    answer: [
      'Plain HTML websites: Copy the generated snippet and paste it directly inside the <head>...</head> tags of your HTML file (such as index.html), replacing any duplicate <title> or description tags.',
      'WordPress: If you use an SEO plugin like Yoast SEO, Rank Math, or All in One SEO, enter your Page Title, Meta Description, and Social Image directly inside the plugin panel on each post or page instead of pasting raw HTML so you do not create duplicate tags.',
      'React (Vite) & Next.js: For single-page React apps, paste the global tags into your root index.html inside <head>, or use a head manager when pages differ. In Next.js App Router, translate these values into the exported metadata object inside layout.tsx or page.tsx (using title, description, openGraph, and twitter fields).',
    ],
  },
];

interface FaqFooterProps {
  currentPage: SeoPageConfig;
  onNavigate: (pageId: SeoPageId) => void;
}

export function FaqFooter({ currentPage, onNavigate }: FaqFooterProps) {
  const faqItems = useMemo(() => {
    return currentPage.faqItem
      ? [currentPage.faqItem, ...BASE_FAQ_ITEMS]
      : BASE_FAQ_ITEMS;
  }, [currentPage]);

  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => ({
    [currentPage.faqItem?.id ?? 'what-are-meta-tags']: true,
  }));

  useEffect(() => {
    const firstId = currentPage.faqItem?.id ?? 'what-are-meta-tags';
    setOpenIds((prev) => ({
      ...prev,
      [firstId]: true,
    }));
  }, [currentPage]);

  function toggleItem(id: string) {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <footer className="mx-auto w-full max-w-[1280px] space-y-6 px-4 pb-10 sm:px-6 lg:px-8">
      {/* Collapsible Educational FAQ Accordion */}
      <section
        aria-labelledby="faq-heading"
        className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
      >
        <div className="mb-4 border-b border-[#E2E8F0] pb-4">
          <h2
            id="faq-heading"
            className="font-display text-lg font-semibold tracking-tight text-[#0F172A]"
          >
            Meta Tag Basics &amp; Quick Guide
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Plain-English answers for getting your search and social previews right.
          </p>
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {faqItems.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div key={item.id} className="py-3.5 first:pt-1 last:pb-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 py-1 text-left text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] sm:text-[15px]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#4F46E5]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="mt-2.5 space-y-2.5 pr-6 text-sm leading-relaxed text-[#475569]"
                  >
                    {item.answer.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Internal Linking Section: Specialized Meta Tag Generators */}
      <nav
        aria-labelledby="specialized-tools-heading"
        className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
      >
        <div className="mb-4 flex flex-col gap-2 border-b border-[#E2E8F0] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="specialized-tools-heading"
              className="font-display text-lg font-semibold tracking-tight text-[#0F172A]"
            >
              Specialized Meta Tag Generators
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Jump directly to tailored previews and setup tips for your platform.
            </p>
          </div>

          {currentPage.id !== 'default' && (
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('default');
              }}
              className="text-xs font-medium text-[#4F46E5] underline underline-offset-4 hover:text-[#4338CA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
            >
              Back to All-Purpose Generator
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SPECIALIZED_SEO_PAGES.map((page) => {
            const isCurrent = currentPage.id === page.id;
            return (
              <a
                key={page.id}
                href={page.slug}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(page.id);
                }}
                className={`group flex items-start justify-between gap-3 rounded-lg border p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                  isCurrent
                    ? 'border-[#4F46E5] bg-indigo-50/40'
                    : 'border-[#E2E8F0] bg-[#F8FAFC]/60 hover:border-[#CBD5E1] hover:bg-white'
                }`}
              >
                <div className="min-w-0">
                  <span
                    className={`block text-sm font-semibold transition-colors ${
                      isCurrent
                        ? 'text-[#4F46E5]'
                        : 'text-[#0F172A] group-hover:text-[#4F46E5]'
                    }`}
                  >
                    {page.anchorText}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#64748B]">
                    {page.shortDescription}
                  </span>
                </div>
                <ArrowUpRight
                  className={`mt-0.5 h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isCurrent ? 'text-[#4F46E5]' : 'text-[#94A3B8] group-hover:text-[#4F46E5]'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </nav>

      {/* Main Copyright Footer */}
      <div className="flex flex-col items-center justify-between gap-2 pb-8 text-center text-xs text-[#64748B] sm:flex-row sm:text-left">
        <p>MetaForge · Clean Meta Tag &amp; Social Preview Generator</p>
        <p>100% client-side in your browser · No accounts, no tracking, no data uploaded</p>
      </div>
    </footer>
  );
}
