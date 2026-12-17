import {
  Globe,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { useState } from 'react';
import type { MetaFormState, PreviewPlatform } from '../types/meta';
import {
  extractDomain,
  formatGoogleBreadcrumb,
  truncateText,
} from '../utils/metaGenerator';
import { PreviewImage } from './PreviewImage';

interface SocialPreviewsProps {
  form: MetaFormState;
  activeTab: PreviewPlatform;
  onTabChange: (tab: PreviewPlatform) => void;
  onChangeTwitterCard: (card: 'summary_large_image' | 'summary') => void;
}

const PLATFORMS: Array<{ id: PreviewPlatform; label: string }> = [
  { id: 'google', label: 'Google Search' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'twitter', label: 'X / Twitter' },
  { id: 'facebook', label: 'Facebook' },
];

export function SocialPreviews({
  form,
  activeTab,
  onTabChange,
  onChangeTwitterCard,
}: SocialPreviewsProps) {
  const [googleDevice, setGoogleDevice] = useState<'desktop' | 'mobile'>('desktop');

  const rawTitle = form.title.trim() || 'Your Page Title — Brand Name';
  const rawDescription =
    form.description.trim() ||
    'A clear, concise summary of what visitors will find on this page appears right here in search and social previews.';
  const domain = extractDomain(form.url);
  const breadcrumb = formatGoogleBreadcrumb(form.url);

  return (
    <section
      aria-labelledby="preview-section-heading"
      className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
        <div>
          <h2
            id="preview-section-heading"
            className="font-display text-lg font-semibold tracking-tight text-[#0F172A]"
          >
            Live Social &amp; Search Previews
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            See how your link appears before publishing.
          </p>
        </div>
      </div>

      {/* Platform Tabs */}
      <div
        role="tablist"
        aria-label="Preview platforms"
        className="mb-5 flex flex-wrap gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1"
      >
        {PLATFORMS.map((platform) => {
          const selected = activeTab === platform.id;
          return (
            <button
              key={platform.id}
              type="button"
              role="tab"
              id={`tab-${platform.id}`}
              aria-selected={selected}
              aria-controls={`panel-${platform.id}`}
              onClick={() => onTabChange(platform.id)}
              className={`flex-1 rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                selected
                  ? 'bg-white text-[#4F46E5] shadow-xs ring-1 ring-[#E2E8F0]'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              {platform.label}
            </button>
          );
        })}
      </div>

      {/* Active Preview Stage */}
      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="flex flex-1 flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5"
      >
        {activeTab === 'google' && (
          <div>
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#64748B]">
                Search Result Snippet
              </span>
              <div
                role="group"
                aria-label="Google preview device"
                className="inline-flex rounded-md border border-[#E2E8F0] bg-white p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setGoogleDevice('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                    googleDevice === 'desktop'
                      ? 'bg-[#4F46E5] text-white'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setGoogleDevice('mobile')}
                  className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                    googleDevice === 'mobile'
                      ? 'bg-[#4F46E5] text-white'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  Mobile
                </button>
              </div>
            </div>

            <div
              className={`mx-auto rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5 transition-all ${
                googleDevice === 'mobile' ? 'max-w-[360px]' : 'w-full'
              }`}
            >
              {/* Favicon + Site Breadcrumb */}
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-[#202124]">{domain}</p>
                  <p className="truncate text-[11px] text-[#4D5156]">
                    <span className="text-[#188038]">{breadcrumb.origin}</span>
                    <span>{breadcrumb.trail}</span>
                  </p>
                </div>
              </div>

              {/* Google Title */}
              <h3
                className={`mt-2 font-normal leading-snug text-[#1A0DAB] ${
                  googleDevice === 'mobile' ? 'text-[18px]' : 'text-[20px]'
                }`}
              >
                {truncateText(rawTitle, googleDevice === 'mobile' ? 54 : 60)}
              </h3>

              {/* Google Description */}
              <p className="mt-1.5 text-[13.5px] leading-[1.54] text-[#4D5156]">
                {truncateText(rawDescription, googleDevice === 'mobile' ? 120 : 160)}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'whatsapp' && (
          <div>
            <div className="mb-3 flex items-center justify-between text-xs text-[#64748B]">
              <span className="font-medium">Chat Link Preview</span>
              <span>Shared message bubble</span>
            </div>

            <div className="mx-auto max-w-[400px] rounded-xl border border-[#E2E8F0] bg-[#EFEAE2] p-4">
              <div className="ml-auto max-w-[330px] overflow-hidden rounded-lg bg-[#D9FDD3] p-1.5 shadow-xs">
                {/* Link card inside WhatsApp bubble */}
                <div className="overflow-hidden rounded-md bg-[#CFE9BA]/75">
                  <div className="aspect-[1.91/1] w-full overflow-hidden bg-slate-200">
                    <PreviewImage
                      imageUrl={form.imageUrl}
                      localImageDataUrl={form.localImageDataUrl}
                      alt="WhatsApp link preview"
                    />
                  </div>
                  <div className="px-2.5 py-2">
                    <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#111B21]">
                      {truncateText(rawTitle, 75)}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-[#54656F]">
                      {truncateText(rawDescription, 110)}
                    </p>
                    <p className="mt-1 truncate text-[11px] text-[#667781]">{domain}</p>
                  </div>
                </div>

                {/* Message URL line + timestamp */}
                <div className="mt-1.5 flex items-end justify-between gap-2 px-1 pb-0.5">
                  <span className="truncate text-[12.5px] text-[#027EB5] underline">
                    {form.url.trim() || 'https://example.com/my-page'}
                  </span>
                  <span className="shrink-0 text-[10px] text-[#667781] tabular-nums">
                    10:42 AM
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'linkedin' && (
          <div>
            <div className="mb-3 flex items-center justify-between text-xs text-[#64748B]">
              <span className="font-medium">LinkedIn Feed Card</span>
              <span>1.91:1 image crop</span>
            </div>

            <div className="mx-auto max-w-[460px] overflow-hidden rounded-lg border border-[#D8DDE2] bg-white">
              <div className="border-b border-[#E8ECEF] px-3.5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-[#0F172A]">
                    {(form.author.trim() || domain).slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#0F172A]">
                      {form.author.trim() || 'Your Brand Page'}
                    </p>
                    <p className="text-[11px] text-[#64748B]">Promoted · Just now</p>
                  </div>
                </div>
              </div>

              <div className="aspect-[1.91/1] w-full overflow-hidden bg-slate-100">
                <PreviewImage
                  imageUrl={form.imageUrl}
                  localImageDataUrl={form.localImageDataUrl}
                  alt="LinkedIn link card preview"
                />
              </div>

              <div className="border-t border-[#E8ECEF] bg-[#F3F6F8] px-3.5 py-3">
                <p className="line-clamp-2 text-[14px] font-semibold leading-snug text-[#191919]">
                  {truncateText(rawTitle, 90)}
                </p>
                <p className="mt-1 truncate text-[12px] text-[#666666]">{domain}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'twitter' && (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
              <span className="font-medium">
                X / Twitter Card ({form.twitterCard})
              </span>
              <div
                role="group"
                aria-label="Quick toggle X card layout"
                className="inline-flex rounded-md border border-[#E2E8F0] bg-white p-0.5"
              >
                <button
                  type="button"
                  onClick={() => onChangeTwitterCard('summary_large_image')}
                  className={`rounded px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                    form.twitterCard === 'summary_large_image'
                      ? 'bg-[#4F46E5] text-white'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  Large Image
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTwitterCard('summary')}
                  className={`rounded px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                    form.twitterCard === 'summary'
                      ? 'bg-[#4F46E5] text-white'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  Summary
                </button>
              </div>
            </div>

            {form.twitterCard === 'summary_large_image' ? (
              <div className="mx-auto max-w-[460px]">
                <div className="relative overflow-hidden rounded-2xl border border-[#CFD9DE] bg-white">
                  <div className="aspect-[1.91/1] w-full overflow-hidden bg-slate-100">
                    <PreviewImage
                      imageUrl={form.imageUrl}
                      localImageDataUrl={form.localImageDataUrl}
                      alt="X large card preview"
                    />
                  </div>
                  <div className="border-t border-[#EFF3F4] px-3.5 py-2.5">
                    <p className="truncate text-[12px] text-[#536471]">{domain}</p>
                    <p className="mt-0.5 line-clamp-1 text-[14px] font-semibold text-[#0F1419]">
                      {truncateText(rawTitle, 70)}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-[#536471]">
                      {truncateText(rawDescription, 125)}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-[460px] overflow-hidden rounded-2xl border border-[#CFD9DE] bg-white">
                <div className="flex items-stretch">
                  <div className="h-[124px] w-[124px] shrink-0 overflow-hidden border-r border-[#EFF3F4] bg-slate-100">
                    <PreviewImage
                      imageUrl={form.imageUrl}
                      localImageDataUrl={form.localImageDataUrl}
                      alt="X summary thumbnail preview"
                      compact
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-center px-3.5 py-2.5">
                    <p className="truncate text-[12px] text-[#536471]">{domain}</p>
                    <p className="mt-0.5 line-clamp-1 text-[14px] font-semibold text-[#0F1419]">
                      {truncateText(rawTitle, 60)}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-[#536471]">
                      {truncateText(rawDescription, 105)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'facebook' && (
          <div>
            <div className="mb-3 flex items-center justify-between text-xs text-[#64748B]">
              <span className="font-medium">Facebook Open Graph Card</span>
              <span>Feed share preview</span>
            </div>

            <div className="mx-auto max-w-[460px] overflow-hidden rounded-lg border border-[#DADDE1] bg-white">
              <div className="aspect-[1.91/1] w-full overflow-hidden bg-slate-100">
                <PreviewImage
                  imageUrl={form.imageUrl}
                  localImageDataUrl={form.localImageDataUrl}
                  alt="Facebook Open Graph card preview"
                />
              </div>

              <div className="border-t border-[#DADDE1] bg-[#F2F3F5] px-3.5 py-3">
                <p className="truncate text-[11px] font-medium uppercase tracking-wide text-[#606770]">
                  {domain}
                </p>
                <p className="mt-1 line-clamp-1 text-[15px] font-semibold leading-snug text-[#1D2129]">
                  {truncateText(rawTitle, 80)}
                </p>
                <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#606770]">
                  {truncateText(rawDescription, 130)}
                </p>
              </div>
            </div>
          </div>
        )}

        <p className="mt-4 text-center text-[11px] text-[#64748B]">
          Pre-publish simulation — actual display can vary slightly by app version and screen width.
        </p>
      </div>
    </section>
  );
}
