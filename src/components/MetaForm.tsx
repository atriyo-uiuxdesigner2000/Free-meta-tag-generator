import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ImagePlus,
  Info,
  Trash2,
} from 'lucide-react';
import { type ChangeEvent, useRef, useState } from 'react';
import type { MetaFormState, RobotsTag, TwitterCardType } from '../types/meta';
import {
  getDescriptionStatus,
  getTitleStatus,
  ROBOTS_EXPLANATIONS,
  validateUrl,
} from '../utils/metaGenerator';
import { Tooltip } from './Tooltip';

interface MetaFormProps {
  form: MetaFormState;
  onChange: <K extends keyof MetaFormState>(key: K, value: MetaFormState[K]) => void;
  onClearLocalImage: () => void;
}

export function MetaForm({ form, onChange, onClearLocalImage }: MetaFormProps) {
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const titleStatus = getTitleStatus(form.title);
  const descStatus = getDescriptionStatus(form.description);
  const urlValidation = validateUrl(form.url);

  function handleLocalFileChange(e: ChangeEvent<HTMLInputElement>) {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, WebP, or GIF).');
      e.target.value = '';
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setUploadError('Image is larger than 8 MB. Choose a smaller file for preview.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange('localImageDataUrl', reader.result);
        onChange('localImageName', file.name);
      }
    };
    reader.onerror = () => {
      setUploadError('Could not read that image file in the browser.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function statusToneClasses(tone: 'neutral' | 'good' | 'warning') {
    if (tone === 'good') {
      return {
        text: 'text-[#15803D]',
        bar: 'bg-[#16A34A]',
      };
    }
    if (tone === 'warning') {
      return {
        text: 'text-[#B45309]',
        bar: 'bg-[#D97706]',
      };
    }
    return {
      text: 'text-[#64748B]',
      bar: 'bg-[#4F46E5]',
    };
  }

  const titleColors = statusToneClasses(titleStatus.tone);
  const descColors = statusToneClasses(descStatus.tone);

  return (
    <section
      aria-labelledby="form-section-heading"
      className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
    >
      <div className="mb-5 border-b border-[#E2E8F0] pb-4">
        <h2
          id="form-section-heading"
          className="font-display text-lg font-semibold tracking-tight text-[#0F172A]"
        >
          Page Details
        </h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Fill in your page information below. Previews and HTML code update as you type.
        </p>
      </div>

      <div className="space-y-5">
        {/* Page Title */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="meta-title"
                className="text-sm font-medium text-[#0F172A]"
              >
                Page Title (SEO Title)
              </label>
              <Tooltip
                label="Page Title"
                content="The clickable blue headline people see in Google search results and browser tabs. Keep it clear and put important words first."
              />
            </div>
            <span
              className={`font-mono text-xs tabular-nums ${titleColors.text}`}
              aria-live="polite"
            >
              {form.title.trim().length} / 60
            </span>
          </div>

          <input
            id="meta-title"
            type="text"
            value={form.title}
            onChange={(e) => onChange('title', e.target.value)}
            placeholder="e.g., Acme Studio — Modern Product Design & Web Engineering"
            className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />

          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-150 ${titleColors.bar}`}
              style={{ width: `${titleStatus.percent}%` }}
            />
          </div>

          <div className={`mt-1.5 flex items-center gap-1.5 text-xs ${titleColors.text}`}>
            {titleStatus.tone === 'good' && (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            {titleStatus.tone === 'warning' && (
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{titleStatus.message}</span>
          </div>
        </div>

        {/* Meta Description */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="meta-description"
                className="text-sm font-medium text-[#0F172A]"
              >
                Meta Description
              </label>
              <Tooltip
                label="Meta Description"
                content="The short 1–2 sentence summary shown under your title in Google and social shares. Write it like a helpful invitation to click."
              />
            </div>
            <span
              className={`font-mono text-xs tabular-nums ${descColors.text}`}
              aria-live="polite"
            >
              {form.description.trim().length} / 160
            </span>
          </div>

          <textarea
            id="meta-description"
            rows={3}
            value={form.description}
            onChange={(e) => onChange('description', e.target.value)}
            placeholder="e.g., We help early-stage software teams design calm, fast, and accessible web applications."
            className="w-full resize-y rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />

          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-150 ${descColors.bar}`}
              style={{ width: `${descStatus.percent}%` }}
            />
          </div>

          <div className={`mt-1.5 flex items-center gap-1.5 text-xs ${descColors.text}`}>
            {descStatus.tone === 'good' && (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            {descStatus.tone === 'warning' && (
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{descStatus.message}</span>
          </div>
        </div>

        {/* Website URL */}
        <div>
          <div className="mb-1.5 flex items-center gap-1.5">
            <label
              htmlFor="meta-url"
              className="text-sm font-medium text-[#0F172A]"
            >
              Website URL (Canonical URL)
            </label>
            <Tooltip
              label="Website URL"
              content="The exact web address of this page (starting with https://). It tells Google which version of the URL is the official original."
            />
          </div>

          <input
            id="meta-url"
            type="url"
            value={form.url}
            onChange={(e) => onChange('url', e.target.value)}
            placeholder="https://example.com/my-page"
            aria-invalid={!urlValidation.isValid}
            className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
              !urlValidation.isValid
                ? 'border-[#D97706] focus:border-[#D97706] focus:ring-[#D97706]/20'
                : 'border-[#E2E8F0] focus:border-[#4F46E5] focus:ring-[#4F46E5]/20'
            }`}
          />

          {urlValidation.message && (
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B45309]">
              <span className="flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {urlValidation.message}
              </span>
              {urlValidation.needsHttpsPrefix && (
                <button
                  type="button"
                  onClick={() => onChange('url', `https://${form.url.trim()}`)}
                  className="shrink-0 font-medium text-[#4F46E5] underline underline-offset-2 hover:text-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                >
                  Add https://
                </button>
              )}
              {urlValidation.usesHttp && (
                <button
                  type="button"
                  onClick={() =>
                    onChange('url', form.url.trim().replace(/^http:\/\//i, 'https://'))
                  }
                  className="shrink-0 font-medium text-[#4F46E5] underline underline-offset-2 hover:text-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                >
                  Switch to https://
                </button>
              )}
            </div>
          )}
        </div>

        {/* Social Share Image URL */}
        <div>
          <div className="mb-1.5 flex items-center gap-1.5">
            <label
              htmlFor="meta-image-url"
              className="text-sm font-medium text-[#0F172A]"
            >
              Social Share Image URL (OG Image)
            </label>
            <Tooltip
              label="Social Share Image URL"
              content="The cover picture shown when someone shares your link on WhatsApp, LinkedIn, X, or Facebook. Use a full public https:// image link."
            />
          </div>

          <input
            id="meta-image-url"
            type="url"
            value={form.imageUrl}
            onChange={(e) => onChange('imageUrl', e.target.value)}
            placeholder="https://example.com/images/social-preview.jpg"
            className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />

          <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-[#64748B]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4F46E5]" aria-hidden="true" />
            <span>
              Recommended size: 1200 × 630 px (1.91:1 ratio) so images don&apos;t get awkwardly
              cropped.
            </span>
          </p>

          {/* Local FileReader Preview Tester */}
          <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleLocalFileChange}
              className="sr-only"
              id="local-image-upload"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] whitespace-nowrap shrink-0"
            >
              <ImagePlus className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
              Test Local Image in Preview
            </button>

            {form.localImageDataUrl && (
              <div className="flex items-center gap-2 text-xs text-[#64748B]">
                <span className="max-w-[180px] truncate">
                  Previewing: {form.localImageName ?? 'local image'}
                </span>
                <button
                  type="button"
                  onClick={onClearLocalImage}
                  aria-label="Clear local preview image"
                  className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                  Clear
                </button>
              </div>
            )}
          </div>

          {form.localImageDataUrl && (
            <p className="mt-1.5 text-xs text-[#64748B]">
              Local file is shown in the previews on your device only—your HTML code still uses the
              public Image URL above.
            </p>
          )}

          {uploadError && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {uploadError}
            </p>
          )}
        </div>

        {/* Optional Fields (Full Width Stacked) */}
        <div className="space-y-5">
          <div>
            <div className="mb-1.5 flex items-center gap-1.5">
              <label
                htmlFor="meta-keywords"
                className="text-sm font-medium text-[#0F172A]"
              >
                Keywords <span className="font-normal text-[#64748B]">(Optional)</span>
              </label>
              <Tooltip
                label="Keywords"
                content="Comma-separated topic words. Google no longer uses meta keywords for ranking, though some site search tools and smaller directories still read them."
              />
            </div>
            <input
              id="meta-keywords"
              type="text"
              value={form.keywords}
              onChange={(e) => onChange('keywords', e.target.value)}
              placeholder="e.g., product design, web engineering, accessibility, SaaS design"
              className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center gap-1.5">
              <label
                htmlFor="meta-author"
                className="text-sm font-medium text-[#0F172A]"
              >
                Author Name <span className="font-normal text-[#64748B]">(Optional)</span>
              </label>
              <Tooltip
                label="Author Name"
                content="The name of the person, writer, or organization who created this page."
              />
            </div>
            <input
              id="meta-author"
              type="text"
              value={form.author}
              onChange={(e) => onChange('author', e.target.value)}
              placeholder="e.g., Jane Doe"
              className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
            />
          </div>
        </div>

        {/* Progressive Disclosure: Advanced / Technical Section */}
        <div className="border-t border-[#E2E8F0] pt-4">
          <button
            type="button"
            aria-expanded={advancedOpen}
            aria-controls="advanced-technical-panel"
            onClick={() => setAdvancedOpen((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-lg px-1 py-1.5 text-left text-sm font-medium text-[#0F172A] transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
          >
            <span>Advanced &amp; Technical Settings</span>
            <ChevronDown
              className={`h-4 w-4 text-[#64748B] transition-transform duration-150 ${
                advancedOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {advancedOpen && (
            <div id="advanced-technical-panel" className="mt-4 space-y-5">
              {/* Robots Tag */}
              <div>
                <div className="mb-1.5 flex items-center gap-1.5">
                  <label
                    htmlFor="meta-robots"
                    className="text-sm font-medium text-[#0F172A]"
                  >
                    Robots Tag
                  </label>
                  <Tooltip
                    label="Robots Tag"
                    content="Instructions telling search engine bots whether to include this page in search results and follow its links."
                  />
                </div>
                <select
                  id="meta-robots"
                  value={form.robots}
                  onChange={(e) => onChange('robots', e.target.value as RobotsTag)}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                >
                  <option value="index, follow">index, follow (Default)</option>
                  <option value="noindex, follow">noindex, follow</option>
                  <option value="index, nofollow">index, nofollow</option>
                  <option value="noindex, nofollow">noindex, nofollow</option>
                </select>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                  {ROBOTS_EXPLANATIONS[form.robots]}
                </p>
              </div>

              {/* Charset & Viewport Checkboxes */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-medium text-[#0F172A]">Essential Browser Tags</span>
                  <Tooltip
                    label="Essential Browser Tags"
                    content="Standard HTML tags that ensure text characters render properly and your page scales cleanly on phones."
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={form.includeCharset}
                    onChange={(e) => onChange('includeCharset', e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#4F46E5] accent-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                  />
                  <span>
                    Include Charset <code className="font-mono text-xs text-[#64748B]">(UTF-8)</code>
                    <span className="block text-xs text-[#64748B]">
                      Prevents weird symbols from appearing in place of punctuation or emojis.
                    </span>
                  </span>
                </label>

                <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={form.includeViewport}
                    onChange={(e) => onChange('includeViewport', e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#4F46E5] accent-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                  />
                  <span>
                    Include Mobile Viewport{' '}
                    <code className="font-mono text-xs text-[#64748B]">
                      (width=device-width, initial-scale=1.0)
                    </code>
                    <span className="block text-xs text-[#64748B]">
                      Makes sure mobile browsers display your website at the right zoom level.
                    </span>
                  </span>
                </label>
              </div>

              {/* Twitter Card Type Toggle */}
              <div>
                <div className="mb-1.5 flex items-center gap-1.5">
                  <span className="text-sm font-medium text-[#0F172A]">X / Twitter Card Type</span>
                  <Tooltip
                    label="X / Twitter Card Type"
                    content="Choose between a large wide banner image above the title, or a compact square thumbnail beside the text."
                  />
                </div>
                <div
                  role="group"
                  aria-label="X / Twitter Card Type"
                  className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1"
                >
                  {(
                    [
                      { value: 'summary_large_image', label: 'summary_large_image' },
                      { value: 'summary', label: 'summary' },
                    ] as Array<{ value: TwitterCardType; label: string }>
                  ).map((option) => {
                    const active = form.twitterCard === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => onChange('twitterCard', option.value)}
                        className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                          active
                            ? 'bg-white font-medium text-[#4F46E5] shadow-xs'
                            : 'text-[#64748B] hover:text-[#0F172A]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
