import { ImageIcon, ImageOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import { INITIAL_SAMPLE_STATE } from '../utils/metaGenerator';

const SAMPLE_DEMO_IMAGE = '/src/assets/images/metaforge_sample_og_1797487676617.jpg';

interface PreviewImageProps {
  imageUrl: string;
  localImageDataUrl: string | null;
  alt: string;
  compact?: boolean;
  className?: string;
}

export function PreviewImage({
  imageUrl,
  localImageDataUrl,
  alt,
  compact = false,
  className = '',
}: PreviewImageProps) {
  const trimmedUrl = imageUrl.trim();
  const isDefaultDemoUrl = trimmedUrl === INITIAL_SAMPLE_STATE.imageUrl;

  const resolvedSrc = localImageDataUrl
    ? localImageDataUrl
    : isDefaultDemoUrl
      ? SAMPLE_DEMO_IMAGE
      : trimmedUrl;

  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    if (failedSrc && failedSrc !== resolvedSrc) {
      setFailedSrc(null);
    }
  }, [resolvedSrc, failedSrc]);

  const isBroken = Boolean(resolvedSrc) && failedSrc === resolvedSrc;

  if (!resolvedSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-indigo-50/60 text-center ${className}`}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#4F46E5]">
          <ImageIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        {!compact && (
          <div className="mt-2.5 px-4">
            <p className="text-xs font-medium text-[#0F172A]">OG Image Preview</p>
            <p className="mt-0.5 text-[11px] text-[#64748B]">
              1200 × 630 px recommended (1.91:1)
            </p>
          </div>
        )}
      </div>
    );
  }

  if (isBroken) {
    return (
      <div
        role="status"
        className={`flex flex-col items-center justify-center bg-amber-50/70 px-4 text-center ${className}`}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-200 bg-white text-amber-700">
          <ImageOff className="h-4 w-4" aria-hidden="true" />
        </div>
        {!compact && (
          <div className="mt-2 max-w-[260px]">
            <p className="text-xs font-medium text-amber-900">Image could not load</p>
            <p className="mt-0.5 text-[11px] leading-snug text-amber-800">
              Check that the URL is public and ends in .jpg, .png, or .webp.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(resolvedSrc)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
