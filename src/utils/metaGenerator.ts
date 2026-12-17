import type {
  CodeLine,
  LengthStatus,
  MetaFormState,
  RobotsTag,
  UrlValidation,
} from '../types/meta';

export const INITIAL_SAMPLE_STATE: MetaFormState = {
  title: 'Acme Studio — Modern Product Design & Web Engineering',
  description:
    'We help early-stage software teams design calm, fast, and accessible web applications that convert visitors into long-term customers.',
  url: 'https://acmestudio.example.com/services/product-design',
  imageUrl: 'https://acmestudio.example.com/images/social-preview-1200x630.jpg',
  localImageDataUrl: null,
  localImageName: null,
  keywords: 'product design, web engineering, accessibility, SaaS design',
  author: 'Acme Studio Team',
  robots: 'index, follow',
  includeCharset: true,
  includeViewport: true,
  twitterCard: 'summary_large_image',
};

export const EMPTY_FORM_STATE: MetaFormState = {
  title: '',
  description: '',
  url: '',
  imageUrl: '',
  localImageDataUrl: null,
  localImageName: null,
  keywords: '',
  author: '',
  robots: 'index, follow',
  includeCharset: true,
  includeViewport: true,
  twitterCard: 'summary_large_image',
};

export const ROBOTS_EXPLANATIONS: Record<RobotsTag, string> = {
  'index, follow':
    'Search engines can list this page in search results and follow links on it to discover other pages. (Best for most public pages.)',
  'noindex, follow':
    'Hides this page from search results, but still lets search engines follow the links on it. (Great for thank-you or internal filter pages.)',
  'index, nofollow':
    'Allows this page to appear in search results, but asks search engines not to pass trust through its outbound links.',
  'noindex, nofollow':
    'Keeps this page completely out of search results and tells crawlers not to follow any links on it. (Best for private drafts or admin pages.)',
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function getTitleStatus(title: string): LengthStatus {
  const len = title.trim().length;
  const percent = Math.min(100, Math.round((len / 70) * 100));

  if (len === 0) {
    return {
      tone: 'neutral',
      message: 'Ideal length: 50–60 characters',
      percent: 0,
    };
  }
  if (len < 50) {
    return {
      tone: 'neutral',
      message: `Short (${len}/60) — aim for 50–60 characters for best visibility`,
      percent,
    };
  }
  if (len <= 60) {
    return {
      tone: 'good',
      message: 'Ideal length (50–60 characters)',
      percent,
    };
  }
  return {
    tone: 'warning',
    message: "Google may cut this off with '...'",
    percent: 100,
  };
}

export function getDescriptionStatus(description: string): LengthStatus {
  const len = description.trim().length;
  const percent = Math.min(100, Math.round((len / 180) * 100));

  if (len === 0) {
    return {
      tone: 'neutral',
      message: 'Ideal length: 150–160 characters',
      percent: 0,
    };
  }
  if (len < 150) {
    return {
      tone: 'neutral',
      message: `Room for more detail (${len}/160) — aim for 150–160 characters`,
      percent,
    };
  }
  if (len <= 160) {
    return {
      tone: 'good',
      message: 'Ideal length (150–160 characters)',
      percent,
    };
  }
  return {
    tone: 'warning',
    message: 'Too long—may truncate in search results',
    percent: 100,
  };
}

export function validateUrl(rawUrl: string): UrlValidation {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      isValid: true,
      needsHttpsPrefix: false,
      usesHttp: false,
      message: null,
    };
  }

  const hasProtocol = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed);
  if (!hasProtocol) {
    return {
      isValid: false,
      needsHttpsPrefix: true,
      usesHttp: false,
      message: 'URLs should start with https:// so search engines and social apps recognize them.',
    };
  }

  if (trimmed.toLowerCase().startsWith('http://')) {
    return {
      isValid: true,
      needsHttpsPrefix: false,
      usesHttp: true,
      message: 'Using http:// — switching to https:// is strongly recommended for modern SEO.',
    };
  }

  try {
    const parsed = new URL(trimmed);
    if (!parsed.hostname.includes('.')) {
      return {
        isValid: false,
        needsHttpsPrefix: false,
        usesHttp: false,
        message: 'Enter a complete domain name (for example: https://example.com/my-page).',
      };
    }
    return {
      isValid: true,
      needsHttpsPrefix: false,
      usesHttp: false,
      message: null,
    };
  } catch {
    return {
      isValid: false,
      needsHttpsPrefix: false,
      usesHttp: false,
      message: 'Please check your URL format (for example: https://example.com/my-page).',
    };
  }
}

export function normalizeUrlForCode(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function extractDomain(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return 'example.com';
  const normalized = normalizeUrlForCode(trimmed);
  try {
    const parsed = new URL(normalized);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return 'example.com';
  }
}

export function formatGoogleBreadcrumb(rawUrl: string): { origin: string; trail: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { origin: 'https://example.com', trail: '' };
  }
  const normalized = normalizeUrlForCode(trimmed);
  try {
    const parsed = new URL(normalized);
    const segments = parsed.pathname
      .split('/')
      .filter(Boolean)
      .slice(0, 3);
    return {
      origin: `${parsed.protocol}//${parsed.hostname}`,
      trail: segments.length > 0 ? ` › ${segments.join(' › ')}` : '',
    };
  } catch {
    return { origin: 'https://example.com', trail: '' };
  }
}

export function truncateText(text: string, maxChars: number): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxChars) return trimmed;
  return `${trimmed.slice(0, maxChars).trimEnd()}...`;
}

function makeCommentLine(text: string): CodeLine {
  return [{ type: 'comment', value: `<!-- ${text} -->` }];
}

function makeMetaLine(attrs: Array<{ name: string; value: string; raw?: boolean }>): CodeLine {
  const tokens: CodeLine = [
    { type: 'bracket', value: '<' },
    { type: 'tag', value: 'meta' },
  ];

  attrs.forEach((attr) => {
    tokens.push({ type: 'text', value: ' ' });
    tokens.push({ type: 'attrName', value: attr.name });
    tokens.push({ type: 'punct', value: '="' });
    tokens.push({ type: 'attrValue', value: attr.raw ? attr.value : escapeHtml(attr.value) });
    tokens.push({ type: 'punct', value: '"' });
  });

  tokens.push({ type: 'bracket', value: ' />' });
  return tokens;
}

function makeLinkLine(rel: string, href: string): CodeLine {
  return [
    { type: 'bracket', value: '<' },
    { type: 'tag', value: 'link' },
    { type: 'text', value: ' ' },
    { type: 'attrName', value: 'rel' },
    { type: 'punct', value: '="' },
    { type: 'attrValue', value: escapeHtml(rel) },
    { type: 'punct', value: '" ' },
    { type: 'attrName', value: 'href' },
    { type: 'punct', value: '="' },
    { type: 'attrValue', value: escapeHtml(href) },
    { type: 'punct', value: '" />' },
  ];
}

function makeTitleLine(title: string): CodeLine {
  return [
    { type: 'bracket', value: '<' },
    { type: 'tag', value: 'title' },
    { type: 'bracket', value: '>' },
    { type: 'text', value: escapeHtml(title) },
    { type: 'bracket', value: '</' },
    { type: 'tag', value: 'title' },
    { type: 'bracket', value: '>' },
  ];
}

export function generateMetaCodeLines(state: MetaFormState): CodeLine[] {
  const titleVal = state.title.trim() || 'Your Page Title';
  const descVal =
    state.description.trim() || 'A clear, concise summary of what visitors will find on this page.';
  const urlVal = normalizeUrlForCode(state.url) || 'https://example.com/';
  const imageVal = state.imageUrl.trim() || 'https://example.com/og-image.jpg';

  const lines: CodeLine[] = [];

  lines.push(makeCommentLine('Primary Meta Tags'));

  if (state.includeCharset) {
    lines.push(makeMetaLine([{ name: 'charset', value: 'UTF-8' }]));
  }
  if (state.includeViewport) {
    lines.push(
      makeMetaLine([
        { name: 'name', value: 'viewport' },
        { name: 'content', value: 'width=device-width, initial-scale=1.0' },
      ])
    );
  }

  lines.push(makeTitleLine(titleVal));
  lines.push(
    makeMetaLine([
      { name: 'name', value: 'title' },
      { name: 'content', value: titleVal },
    ])
  );
  lines.push(
    makeMetaLine([
      { name: 'name', value: 'description' },
      { name: 'content', value: descVal },
    ])
  );

  if (state.keywords.trim()) {
    lines.push(
      makeMetaLine([
        { name: 'name', value: 'keywords' },
        { name: 'content', value: state.keywords.trim() },
      ])
    );
  }

  if (state.author.trim()) {
    lines.push(
      makeMetaLine([
        { name: 'name', value: 'author' },
        { name: 'content', value: state.author.trim() },
      ])
    );
  }

  lines.push(
    makeMetaLine([
      { name: 'name', value: 'robots' },
      { name: 'content', value: state.robots },
    ])
  );

  if (state.url.trim()) {
    lines.push(makeLinkLine('canonical', urlVal));
  }

  lines.push([]);
  lines.push(makeCommentLine('Open Graph / Facebook / LinkedIn / WhatsApp'));
  lines.push(
    makeMetaLine([
      { name: 'property', value: 'og:type' },
      { name: 'content', value: 'website' },
    ])
  );
  lines.push(
    makeMetaLine([
      { name: 'property', value: 'og:url' },
      { name: 'content', value: urlVal },
    ])
  );
  lines.push(
    makeMetaLine([
      { name: 'property', value: 'og:title' },
      { name: 'content', value: titleVal },
    ])
  );
  lines.push(
    makeMetaLine([
      { name: 'property', value: 'og:description' },
      { name: 'content', value: descVal },
    ])
  );
  lines.push(
    makeMetaLine([
      { name: 'property', value: 'og:image' },
      { name: 'content', value: imageVal },
    ])
  );

  lines.push([]);
  lines.push(makeCommentLine('X (Twitter)'));
  lines.push(
    makeMetaLine([
      { name: 'name', value: 'twitter:card' },
      { name: 'content', value: state.twitterCard },
    ])
  );
  lines.push(
    makeMetaLine([
      { name: 'name', value: 'twitter:url' },
      { name: 'content', value: urlVal },
    ])
  );
  lines.push(
    makeMetaLine([
      { name: 'name', value: 'twitter:title' },
      { name: 'content', value: titleVal },
    ])
  );
  lines.push(
    makeMetaLine([
      { name: 'name', value: 'twitter:description' },
      { name: 'content', value: descVal },
    ])
  );
  lines.push(
    makeMetaLine([
      { name: 'name', value: 'twitter:image' },
      { name: 'content', value: imageVal },
    ])
  );

  return lines;
}

export function codeLinesToString(lines: CodeLine[]): string {
  return lines
    .map((line) => line.map((token) => token.value).join(''))
    .join('\n');
}
