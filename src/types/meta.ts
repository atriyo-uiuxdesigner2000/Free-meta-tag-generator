export type RobotsTag =
  | 'index, follow'
  | 'noindex, follow'
  | 'index, nofollow'
  | 'noindex, nofollow';

export type TwitterCardType = 'summary_large_image' | 'summary';

export type PreviewPlatform = 'google' | 'whatsapp' | 'linkedin' | 'twitter' | 'facebook';

export interface MetaFormState {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  localImageDataUrl: string | null;
  localImageName: string | null;
  keywords: string;
  author: string;
  robots: RobotsTag;
  includeCharset: boolean;
  includeViewport: boolean;
  twitterCard: TwitterCardType;
}

export interface CodeToken {
  type: 'comment' | 'bracket' | 'tag' | 'attrName' | 'attrValue' | 'text' | 'punct';
  value: string;
}

export type CodeLine = CodeToken[];

export interface LengthStatus {
  tone: 'neutral' | 'good' | 'warning';
  message: string;
  percent: number;
}

export interface UrlValidation {
  isValid: boolean;
  needsHttpsPrefix: boolean;
  usesHttp: boolean;
  message: string | null;
}
