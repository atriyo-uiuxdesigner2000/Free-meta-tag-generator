import type { PreviewPlatform } from '../types/meta';

export type SeoPageId =
  | 'default'
  | 'wordpress'
  | 'shopify'
  | 'nextjs'
  | 'whatsapp'
  | 'linkedin'
  | 'twitter';

export interface SeoFaqItem {
  id: string;
  question: string;
  answer: string[];
}

export interface SeoPageConfig {
  id: SeoPageId;
  slug: string;
  anchorText: string;
  shortDescription: string;
  documentTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  defaultTab: PreviewPlatform;
  tip: string | null;
  faqItem?: SeoFaqItem;
}

export const SEO_PAGES: Record<SeoPageId, SeoPageConfig> = {
  default: {
    id: 'default',
    slug: '/',
    anchorText: 'All-Purpose Meta Generator',
    shortDescription: 'Generate SEO, Open Graph, and social card tags in one place.',
    documentTitle: 'MetaForge — Free Meta Tag & Social Preview Generator',
    metaDescription:
      'Generate SEO & social meta tags with live previews. 100% free, instant, and private.',
    h1: 'Free Meta Tag Generator',
    subtitle:
      'Generate SEO & social meta tags with live previews. 100% free, instant, and private.',
    defaultTab: 'google',
    tip: null,
  },
  wordpress: {
    id: 'wordpress',
    slug: '/meta-tag-generator-for-wordpress',
    anchorText: 'WordPress Meta Tags',
    shortDescription: 'Ready for WordPress themes, Yoast, and RankMath.',
    documentTitle: 'Meta Tag Generator for WordPress — MetaForge',
    metaDescription:
      'Generate SEO & Open Graph tags ready for WordPress, Yoast, or RankMath.',
    h1: 'Meta Tag Generator for WordPress',
    subtitle:
      'Generate SEO & Open Graph tags ready for WordPress, Yoast, or RankMath.',
    defaultTab: 'google',
    tip: "Tip: Paste the generated tags into your theme's header.php or via a free Header & Footer plugin.",
    faqItem: {
      id: 'wordpress-meta-setup',
      question: 'Should I paste HTML meta tags into WordPress if I use Yoast or RankMath?',
      answer: [
        'If you already have an SEO plugin like Yoast SEO, RankMath, or All in One SEO active, use MetaForge to test your title length, description truncation, and social image crop first, then type those exact fields into your plugin box on each post or page so WordPress does not output duplicate meta tags.',
        'If you run a lightweight custom WordPress theme without an SEO plugin, copy the generated HTML snippet and add it inside your child theme’s header.php right before </head>, or insert it safely using a Headers and Footers plugin.',
      ],
    },
  },
  shopify: {
    id: 'shopify',
    slug: '/meta-tag-generator-for-shopify',
    anchorText: 'Shopify Meta Tags',
    shortDescription: 'Create clean SEO & social preview tags for Shopify products.',
    documentTitle: 'Meta Tag Generator for Shopify — MetaForge',
    metaDescription:
      'Create clean SEO & social preview tags for your Shopify store products.',
    h1: 'Meta Tag Generator for Shopify',
    subtitle:
      'Create clean SEO & social preview tags for your Shopify store products.',
    defaultTab: 'facebook',
    tip: 'Tip: Paste into theme.liquid just before the closing </head> tag.',
    faqItem: {
      id: 'shopify-meta-setup',
      question: 'Where do Open Graph and SEO meta tags go in Shopify?',
      answer: [
        'For individual products, collections, and pages, Shopify includes a "Search engine listing" editor where you can paste your tested Title and Meta Description.',
        'To customize your store-wide fallback social sharing tags or Open Graph layout, open Online Store → Themes → Edit code, select theme.liquid, and place your global tags just before the closing </head> tag (or update social-meta-tags.liquid if your theme uses a snippet).',
      ],
    },
  },
  nextjs: {
    id: 'nextjs',
    slug: '/meta-tag-generator-for-nextjs',
    anchorText: 'Next.js & React',
    shortDescription: 'Metadata tags for React SPAs and Next.js App Router.',
    documentTitle: 'Meta Tag Generator for Next.js & React — MetaForge',
    metaDescription:
      'Preview and generate SEO metadata tags for React and Next.js apps.',
    h1: 'Meta Tag Generator for Next.js & React',
    subtitle:
      'Preview and generate SEO metadata tags for React and Next.js apps.',
    defaultTab: 'google',
    tip: 'Tip: Copy directly into your index.html (React) or convert to the metadata export object (Next.js App Router).',
    faqItem: {
      id: 'nextjs-meta-setup',
      question: 'How do I use these tags in Next.js App Router vs. Vite React?',
      answer: [
        'In a Vite or client-rendered React app, paste the generated HTML tags straight into your root index.html inside <head>.',
        'In Next.js App Router (app/layout.tsx or app/page.tsx), export a static `metadata` object (or `generateMetadata` function) with `title`, `description`, `openGraph`, and `twitter` keys matching the exact values you previewed here.',
      ],
    },
  },
  whatsapp: {
    id: 'whatsapp',
    slug: '/whatsapp-link-preview-generator',
    anchorText: 'WhatsApp Link Preview',
    shortDescription: 'Test thumbnail, title, and domain cards for WhatsApp.',
    documentTitle: 'WhatsApp Link Preview Generator — MetaForge',
    metaDescription:
      'Test and generate Open Graph tags so your links look crisp on WhatsApp.',
    h1: 'WhatsApp Link Preview Generator',
    subtitle:
      'Test and generate Open Graph tags so your links look crisp on WhatsApp.',
    defaultTab: 'whatsapp',
    tip: 'Tip: Keep your og:image under 300KB and 1200×630px so WhatsApp loads the thumbnail reliably.',
    faqItem: {
      id: 'whatsapp-meta-setup',
      question: 'Why does WhatsApp sometimes fail to show my link preview image?',
      answer: [
        'WhatsApp enforces strict file-size and timeout limits when fetching og:image URLs. Images larger than 300 KB–600 KB or slow server responses often fall back to a text-only link.',
        'Use a compressed JPEG or WebP at 1200 × 630 px served over HTTPS with an absolute URL in og:image, and avoid blocking WhatsApp’s link preview crawler in your firewall or robots rules.',
      ],
    },
  },
  linkedin: {
    id: 'linkedin',
    slug: '/linkedin-open-graph-generator',
    anchorText: 'LinkedIn OG Generator',
    shortDescription: 'Simulate 1.91:1 LinkedIn feed link cards accurately.',
    documentTitle: 'LinkedIn Open Graph Tag Generator — MetaForge',
    metaDescription:
      'Preview how your website links appear when shared on LinkedIn feeds.',
    h1: 'LinkedIn Open Graph Tag Generator',
    subtitle:
      'Preview how your website links appear when shared on LinkedIn feeds.',
    defaultTab: 'linkedin',
    tip: 'Tip: Use LinkedIn Post Inspector after updating tags to clear their link cache.',
    faqItem: {
      id: 'linkedin-meta-setup',
      question: 'How do I refresh an outdated link preview on LinkedIn?',
      answer: [
        'LinkedIn caches Open Graph titles, descriptions, and images for up to 7 days after a URL is first shared.',
        'Whenever you update your og:title, og:description, or og:image, paste your page URL into LinkedIn’s free Post Inspector tool to force an immediate re-scrape and verify what LinkedIn reads.',
      ],
    },
  },
  twitter: {
    id: 'twitter',
    slug: '/twitter-card-generator',
    anchorText: 'X / Twitter Cards',
    shortDescription: 'Compare summary and summary_large_image X cards.',
    documentTitle: 'X (Twitter) Card Generator — MetaForge',
    metaDescription:
      'Generate summary and large-image Twitter Card meta tags with live preview.',
    h1: 'X (Twitter) Card Generator',
    subtitle:
      'Generate summary and large-image Twitter Card meta tags with live preview.',
    defaultTab: 'twitter',
    tip: "Tip: Choose 'summary_large_image' for higher click-through rates on X feeds.",
    faqItem: {
      id: 'twitter-meta-setup',
      question: 'What is the difference between summary and summary_large_image?',
      answer: [
        'The summary card displays a compact square thumbnail next to your title and description, which works well for documentation or profile links.',
        'The summary_large_image card displays a wide 1.91:1 banner above the title and domain, making articles, product launches, and landing pages stand out much more in fast-moving X feeds.',
      ],
    },
  },
};

export const SPECIALIZED_SEO_PAGES: SeoPageConfig[] = [
  SEO_PAGES.wordpress,
  SEO_PAGES.shopify,
  SEO_PAGES.nextjs,
  SEO_PAGES.whatsapp,
  SEO_PAGES.linkedin,
  SEO_PAGES.twitter,
];

const SLUG_TO_ID: Record<string, SeoPageId> = Object.values(SEO_PAGES).reduce(
  (acc, page) => {
    acc[page.slug] = page.id;
    return acc;
  },
  {} as Record<string, SeoPageId>
);

export function resolveSeoPageFromLocation(): SeoPageId {
  if (typeof window === 'undefined') return 'default';

  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (SLUG_TO_ID[normalizedPath]) {
    return SLUG_TO_ID[normalizedPath];
  }

  const hashPath = window.location.hash.replace(/^#/, '').replace(/\/+$/, '');
  if (hashPath && SLUG_TO_ID[hashPath]) {
    return SLUG_TO_ID[hashPath];
  }

  const params = new URLSearchParams(window.location.search);
  const toolParam = params.get('tool') as SeoPageId | null;
  if (toolParam && SEO_PAGES[toolParam]) {
    return toolParam;
  }

  return 'default';
}
