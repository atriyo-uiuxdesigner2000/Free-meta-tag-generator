import { Code2, Lightbulb, RotateCcw, Undo2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AdBanner } from './components/AdBanner';
import { CodeOutput } from './components/CodeOutput';
import { FaqFooter } from './components/FaqFooter';
import { MetaForm } from './components/MetaForm';
import { SocialPreviews } from './components/SocialPreviews';
import {
  resolveSeoPageFromLocation,
  SEO_PAGES,
  type SeoPageId,
} from './data/seoPages';
import type { MetaFormState, PreviewPlatform } from './types/meta';
import { EMPTY_FORM_STATE, INITIAL_SAMPLE_STATE } from './utils/metaGenerator';

const STORAGE_KEY = 'metaforge_draft_v1';

function loadInitialState(): MetaFormState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_SAMPLE_STATE;
    const parsed = JSON.parse(raw) as Partial<MetaFormState>;
    return {
      ...INITIAL_SAMPLE_STATE,
      ...parsed,
      localImageDataUrl: null,
      localImageName: null,
    };
  } catch {
    return INITIAL_SAMPLE_STATE;
  }
}

function updateHeadMetaTag(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.setAttribute('content', content);
  }
}

export default function App() {
  const [form, setForm] = useState<MetaFormState>(loadInitialState);
  const [seoPageId, setSeoPageId] = useState<SeoPageId>(resolveSeoPageFromLocation);
  const [activePreviewTab, setActivePreviewTab] = useState<PreviewPlatform>(
    () => SEO_PAGES[resolveSeoPageFromLocation()].defaultTab
  );
  const [mobilePane, setMobilePane] = useState<'all' | 'form' | 'preview'>('all');
  const [undoSnapshot, setUndoSnapshot] = useState<MetaFormState | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  const currentPage = SEO_PAGES[seoPageId];

  useEffect(() => {
    document.title = currentPage.documentTitle;
    updateHeadMetaTag('meta[name="description"]', currentPage.metaDescription);
    updateHeadMetaTag('meta[property="og:title"]', currentPage.documentTitle);
    updateHeadMetaTag('meta[property="og:description"]', currentPage.metaDescription);
  }, [currentPage]);

  useEffect(() => {
    function syncFromBrowserUrl() {
      const nextPageId = resolveSeoPageFromLocation();
      setSeoPageId(nextPageId);
      setActivePreviewTab(SEO_PAGES[nextPageId].defaultTab);
    }

    window.addEventListener('popstate', syncFromBrowserUrl);
    window.addEventListener('hashchange', syncFromBrowserUrl);
    return () => {
      window.removeEventListener('popstate', syncFromBrowserUrl);
      window.removeEventListener('hashchange', syncFromBrowserUrl);
    };
  }, []);

  useEffect(() => {
    try {
      const serializable: MetaFormState = {
        ...form,
        localImageDataUrl: null,
        localImageName: null,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Ignore storage quota or private-mode errors cleanly
    }
  }, [form]);

  useEffect(() => {
    return () => {
      if (undoTimerRef.current !== null) {
        window.clearTimeout(undoTimerRef.current);
      }
    };
  }, []);

  function handleNavigateSeoPage(targetId: SeoPageId) {
    const targetPage = SEO_PAGES[targetId];
    setSeoPageId(targetId);
    setActivePreviewTab(targetPage.defaultTab);

    try {
      const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
      if (currentPath !== targetPage.slug || window.location.hash) {
        window.history.pushState({ seoPageId: targetId }, '', targetPage.slug);
      }
    } catch {
      window.location.hash = targetPage.slug;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleFieldChange<K extends keyof MetaFormState>(
    key: K,
    value: MetaFormState[K]
  ) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function handleClearLocalImage() {
    setForm((prev) => ({
      ...prev,
      localImageDataUrl: null,
      localImageName: null,
    }));
  }

  function handleResetForm() {
    setUndoSnapshot(form);
    setForm(EMPTY_FORM_STATE);

    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current);
    }
    undoTimerRef.current = window.setTimeout(() => {
      setUndoSnapshot(null);
    }, 5000);
  }

  function handleUndoReset() {
    if (!undoSnapshot) return;
    setForm(undoSnapshot);
    setUndoSnapshot(null);
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current);
    }
  }

  function handleDismissUndo() {
    setUndoSnapshot(null);
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current);
    }
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-[#0F172A]">
      {/* Header */}
      <header className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 sm:items-center">
            <a
              href="/"
              aria-label="MetaForge Home"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSeoPage('default');
              }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4F46E5] text-white transition-colors hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
            >
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </a>
            <div>
              {currentPage.id !== 'default' && (
                <div className="mb-0.5 flex items-center gap-1.5 text-xs text-[#64748B]">
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigateSeoPage('default');
                    }}
                    className="font-medium text-[#4F46E5] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                  >
                    MetaForge
                  </a>
                  <span aria-hidden="true">/</span>
                  <span>{currentPage.anchorText}</span>
                </div>
              )}
              <h1 className="font-display text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl">
                {currentPage.h1}
              </h1>
              <p className="text-xs leading-snug text-[#64748B] sm:text-sm">
                {currentPage.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end shrink-0">
            <button
              type="button"
              onClick={handleResetForm}
              aria-label="Reset form"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#475569] shadow-2xs transition-all duration-150 hover:border-[#C7D2FE] hover:bg-white hover:text-[#4F46E5] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
            >
              <RotateCcw
                className="h-3 w-3 text-[#64748B] transition-transform duration-150 group-hover:-rotate-45 group-hover:text-[#4F46E5]"
                aria-hidden="true"
              />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </header>

      {/* Top Slim Leaderboard Ad Banner */}
      <div className="pt-5">
        <AdBanner slot="top-leaderboard" />
      </div>

      {/* Main Workspace */}
      <main className="mx-auto w-full max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
        {/* Subtle Inline Platform Tip Bar (Shown on Programmatic SEO Variants) */}
        {currentPage.tip && (
          <div
            role="note"
            className="mb-5 flex flex-col gap-2 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF]/60 px-4 py-3 text-xs leading-relaxed text-[#0F172A] sm:flex-row sm:items-center sm:justify-between sm:text-sm"
          >
            <div className="flex items-start gap-2.5 sm:items-center">
              <Lightbulb
                className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5] sm:mt-0"
                aria-hidden="true"
              />
              <span>{currentPage.tip}</span>
            </div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSeoPage('default');
              }}
              className="self-start text-xs font-medium text-[#4F46E5] underline underline-offset-4 hover:text-[#4338CA] whitespace-nowrap shrink-0 sm:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
            >
              All-Purpose View
            </a>
          </div>
        )}

        {/* Mobile View Switcher (Tabbed/Stacked on Mobile) */}
        <div className="mb-4 lg:hidden">
          <div
            role="group"
            aria-label="Workspace view"
            className="grid w-full grid-cols-3 gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1"
          >
            {(
              [
                { id: 'all', label: 'Stacked' },
                { id: 'form', label: 'Edit Form' },
                { id: 'preview', label: 'Previews' },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setMobilePane(option.id)}
                className={`rounded-lg px-2.5 py-2 text-center text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                  mobilePane === option.id
                    ? 'bg-[#4F46E5] text-white shadow-2xs'
                    : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Split-Screen Desktop Workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div
            className={`lg:col-span-6 ${
              mobilePane === 'preview' ? 'hidden lg:block' : 'block'
            }`}
          >
            <MetaForm
              form={form}
              onChange={handleFieldChange}
              onClearLocalImage={handleClearLocalImage}
            />
          </div>

          <div
            className={`lg:col-span-6 lg:sticky lg:top-6 ${
              mobilePane === 'form' ? 'hidden lg:block' : 'block'
            }`}
          >
            <SocialPreviews
              form={form}
              activeTab={activePreviewTab}
              onTabChange={setActivePreviewTab}
              onChangeTwitterCard={(card) => handleFieldChange('twitterCard', card)}
            />
          </div>
        </div>

        {/* Bottom Section: Instant Code Generation & Export */}
        <div className="mt-6">
          <CodeOutput form={form} />
        </div>
      </main>

      {/* Bottom Footer Ad Banner (Below Generated Code Box) */}
      <div className="pb-6">
        <AdBanner slot="bottom-footer" />
      </div>

      {/* Educational SEO FAQ, Specialized Generators Grid & Footer */}
      <FaqFooter currentPage={currentPage} onNavigate={handleNavigateSeoPage} />

      {/* 5-Second Undo Reset Toast */}
      {undoSnapshot && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-lg border border-slate-700 bg-[#0F172A] px-4 py-3 text-sm text-white shadow-lg sm:right-6 sm:bottom-6"
        >
          <span>Form reset to blank.</span>
          <button
            type="button"
            onClick={handleUndoReset}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#4F46E5] px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-[#4338CA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
            Undo Reset
          </button>
          <button
            type="button"
            onClick={handleDismissUndo}
            aria-label="Dismiss notification"
            className="rounded p-1 text-slate-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
