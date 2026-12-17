import { Check, Copy, Download } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { CodeToken, MetaFormState } from '../types/meta';
import { codeLinesToString, generateMetaCodeLines } from '../utils/metaGenerator';

interface CodeOutputProps {
  form: MetaFormState;
}

function getTokenClass(type: CodeToken['type']): string {
  switch (type) {
    case 'comment':
      return 'text-slate-400 italic';
    case 'bracket':
      return 'text-slate-400';
    case 'tag':
      return 'text-indigo-300 font-medium';
    case 'attrName':
      return 'text-sky-300';
    case 'attrValue':
      return 'text-emerald-300';
    case 'punct':
      return 'text-slate-300';
    case 'text':
    default:
      return 'text-slate-100';
  }
}

export function CodeOutput({ form }: CodeOutputProps) {
  const [copied, setCopied] = useState(false);
  const [wrapLines, setWrapLines] = useState(true);
  const copyTimerRef = useRef<number | null>(null);

  const codeLines = useMemo(() => generateMetaCodeLines(form), [form]);
  const plainCode = useMemo(() => codeLinesToString(codeLines), [codeLines]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(plainCode);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const textarea = document.createElement('textarea');
      textarea.value = plainCode;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand('copy');
      } catch {
        success = false;
      }
      document.body.removeChild(textarea);
    }

    if (success) {
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  }

  function handleDownload() {
    const htmlDocument = `<!-- Paste these tags inside your <head>...</head> element -->\n${plainCode}\n`;
    const blob = new Blob([htmlDocument], { type: 'text/html;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = 'meta-tags.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(objectUrl);
  }

  return (
    <section
      aria-labelledby="code-output-heading"
      className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-col gap-3 border-b border-[#E2E8F0] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="code-output-heading"
            className="font-display text-lg font-semibold tracking-tight text-[#0F172A]"
          >
            Generated &lt;head&gt; HTML Tags
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Updates instantaneously as you edit. Paste directly inside your page&apos;s{' '}
            <code className="font-mono text-xs text-[#0F172A]">&lt;head&gt;</code> section.
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Special characters (like <code className="font-mono">&amp;</code> &rarr;{' '}
            <code className="font-mono">&amp;amp;</code>) are safely HTML-escaped for valid code.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
              copied
                ? 'bg-[#16A34A] text-white'
                : 'bg-[#4F46E5] text-white hover:bg-[#4338CA]'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy HTML Code
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] hover:border-[#CBD5E1] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
          >
            <Download className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            Download .html Snippet
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#0F172A]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/80 px-4 py-2 text-xs text-slate-300">
          <span className="font-mono">head-meta-tags.html</span>

          <div className="flex items-center gap-4">
            <button
              type="button"
              role="switch"
              aria-checked={wrapLines}
              onClick={() => setWrapLines((prev) => !prev)}
              className="inline-flex items-center gap-2 text-xs text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 whitespace-nowrap shrink-0"
            >
              <span>Wrap lines</span>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                  wrapLines ? 'bg-[#4F46E5]' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                    wrapLines ? 'translate-x-3.5' : 'translate-x-0.5'
                  }`}
                />
              </span>
            </button>

            <span className="font-mono tabular-nums text-slate-400">
              {codeLines.length} lines
            </span>
          </div>
        </div>

        <pre
          className={`p-4 font-mono text-[13px] leading-6 text-slate-100 ${
            wrapLines
              ? 'overflow-x-hidden whitespace-pre-wrap [overflow-wrap:anywhere]'
              : 'overflow-x-auto whitespace-pre'
          }`}
        >
          <code
            className={
              wrapLines ? 'block whitespace-pre-wrap [overflow-wrap:anywhere]' : 'block'
            }
          >
            {codeLines.map((line, lineIdx) => (
              <div key={lineIdx} className="flex items-start">
                <span
                  aria-hidden="true"
                  className="mr-4 inline-block w-6 shrink-0 select-none text-right text-xs leading-6 text-slate-500 tabular-nums"
                >
                  {lineIdx + 1}
                </span>
                <span
                  className={`min-w-0 flex-1 ${
                    wrapLines
                      ? 'whitespace-pre-wrap [overflow-wrap:anywhere]'
                      : 'whitespace-pre'
                  }`}
                >
                  {line.length === 0 ? (
                    '\u00A0'
                  ) : (
                    line.map((token, tokenIdx) => (
                      <span key={tokenIdx} className={getTokenClass(token.type)}>
                        {token.value}
                      </span>
                    ))
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </section>
  );
}
