

import React, { useEffect, useRef, useCallback, forwardRef, useImperativeHandle } from 'react';
import { injectedStyles } from './injectedStyles';
import { injectedScript } from './injectedScript';

interface PreviewProps {
  htmlCode: string;
  cssCode: string;
  jsCode: string;
  selectedElementIds: string[];
}

const addOrUpdateMetaTag = (doc: Document) => {
    let meta = doc.querySelector('meta[charset="UTF-8"]');
    if (!meta) {
        meta = doc.createElement('meta');
        meta.setAttribute('charset', 'UTF-8');
        doc.head.prepend(meta);
    }
};

const addLineNumbersToHtml = (htmlStr: string): string => {
  const lines = htmlStr.split('\n');
  const processedLines = lines.map((line, index) => {
    const lineNumber = index + 1;
    // Add data-line-number to the first opening tag on each line
    return line.replace(
      /(^\s*<([a-zA-Z1-6]+))/g,
      (match, start, tagName) => {
        if (['!DOCTYPE', 'html', 'head', 'body', 'script', 'style', 'meta', 'link', 'title'].includes(tagName.toLowerCase())) {
          return match;
        }
        return `${start} data-line-number="${lineNumber}"`;
      }
    );
  });
  return processedLines.join('\n');
};


// Fallback CSS that replaces Genspark's chrome.css when it can't be loaded from
// a relative path (../assets/chrome.css). Reverse-engineered from the original design.
const CHROME_CSS_FALLBACK = `
/* ── Slide container ─────────────────────────────────────── */
.slide-container {
  position: relative;
  width: 1440px;
  height: 810px;
  overflow: hidden;
  background: #fff;
  font-family: 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif;
  box-sizing: border-box;
}

/* ── Header: chapter badge ───────────────────────────────── */
.hd-chapter {
  position: absolute;
  left: 60px;
  top: 52px;
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 10;
}
.hd-chapter .num-badge {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #F5821F;
  color: #fff;
  font-family: 'Barlow', sans-serif;
  font-weight: 800;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.hd-chapter .num-text {
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 14px;
  color: #6B6C78;
  font-weight: 500;
  letter-spacing: 0.02em;
}

/* ── Header: brand name ──────────────────────────────────── */
.hd-brand {
  position: absolute;
  right: 60px;
  top: 62px;
  font-family: 'Barlow', sans-serif;
  font-weight: 800;
  font-size: 18px;
  color: #1F2028;
  letter-spacing: 0.02em;
  z-index: 10;
}
.hd-brand .dot {
  color: #F5821F;
}

/* ── Header: divider rule ────────────────────────────────── */
.hd-rule {
  position: absolute;
  left: 60px;
  top: 112px;
  width: 1320px;
  height: 1px;
  background: #E4E5EA;
  z-index: 10;
}

/* ── Title block ─────────────────────────────────────────── */
.title-block {
  position: absolute;
  left: 60px;
  top: 134px;
  width: 860px;
  z-index: 10;
}
.title-block .eyebrow {
  font-family: 'Barlow', sans-serif;
  font-weight: 700;
  font-size: 11px;
  color: #F5821F;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  margin-bottom: 14px;
}
.title-block h1 {
  font-family: 'Noto Sans KR', sans-serif;
  font-weight: 700;
  font-size: 46px;
  color: #1F2028;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 14px 0;
}
.title-block h1 .em {
  color: #F5821F;
}
.title-block .sub {
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 15px;
  color: #6B6C78;
  font-weight: 400;
  line-height: 1.6;
}

/* ── Footer rule ─────────────────────────────────────────── */
.ft-rule {
  position: absolute;
  left: 60px;
  bottom: 44px;
  width: 1320px;
  height: 1px;
  background: #E4E5EA;
  z-index: 10;
}

/* ── Footer brand ────────────────────────────────────────── */
.ft-brand {
  position: absolute;
  left: 60px;
  bottom: 20px;
  font-family: 'Barlow', sans-serif;
  font-size: 11px;
  color: #6B6C78;
  letter-spacing: 0.08em;
  z-index: 10;
}
.ft-brand .pg {
  color: #1F2028;
  font-weight: 700;
}

/* ── Slide title variants ────────────────────────────────── */
.slide-title {
  position: absolute;
  left: 60px;
  top: 134px;
  font-family: 'Noto Sans KR', sans-serif;
  font-weight: 700;
  font-size: 46px;
  color: #1F2028;
  line-height: 1.15;
  z-index: 10;
}
`;

const processHtmlForPreview = (html: string, css: string, js: string): string => {
  const htmlWithLines = addLineNumbersToHtml(html);
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlWithLines, 'text/html');

  addOrUpdateMetaTag(doc);

  // Detect broken relative CSS links (e.g. ../assets/chrome.css) and inject fallback
  const brokenLinks = Array.from(doc.querySelectorAll('link[rel="stylesheet"]')).filter(link => {
    const href = (link as HTMLLinkElement).getAttribute('href') || '';
    return href.startsWith('../') || href.startsWith('./assets/') || href.includes('chrome.css');
  });
  if (brokenLinks.length > 0) {
    // Remove the broken link tags so the browser doesn't show errors
    brokenLinks.forEach(link => link.remove());
    // Inject our fallback CSS only if user has not provided custom CSS
    if (!css.trim()) {
      const fallbackStyle = doc.createElement('style');
      fallbackStyle.id = 'chrome-css-fallback';
      fallbackStyle.textContent = CHROME_CSS_FALLBACK;
      doc.head.insertBefore(fallbackStyle, doc.head.firstChild);
    }
  }

  // Inject Google Fonts link to ensure fonts are available in the preview
  const preconnect1 = doc.createElement('link');
  preconnect1.rel = 'preconnect';
  preconnect1.href = 'https://fonts.googleapis.com';
  doc.head.appendChild(preconnect1);

  const preconnect2 = doc.createElement('link');
  preconnect2.rel = 'preconnect';
  preconnect2.href = 'https://fonts.gstatic.com';
  preconnect2.setAttribute('crossorigin', '');
  doc.head.appendChild(preconnect2);

  const fontLink = doc.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&family=Gowun+Dodum&family=Google+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;500&family=Lato:wght@400;700&family=Merriweather:wght@400;700&family=Montserrat:wght@400;500;700&family=Nanum+Gothic&family=Nanum+Myeongjo&family=Noto+Sans+KR:wght@400;500;700&family=Open+Sans:wght@400;700&family=Oswald:wght@400;500;700&family=Playfair+Display:wght@400;700&family=Poppins:wght@400;500;700&family=Roboto:wght@400;500;700&family=Source+Sans+Pro:wght@400;700&display=swap';
  doc.head.appendChild(fontLink);


  const editorStyle = doc.createElement('style');
  editorStyle.id = 'editor-style';
  editorStyle.textContent = injectedStyles;
  doc.head.appendChild(editorStyle);

  const userStyle = doc.createElement('style');
  userStyle.id = 'user-styles';
  userStyle.textContent = css;
  doc.head.appendChild(userStyle);

  const editorScript = doc.createElement('script');
  editorScript.id = 'editor-script';
  editorScript.textContent = injectedScript;
  doc.body.appendChild(editorScript);

  const userScript = doc.createElement('script');
  userScript.id = 'user-script';
  userScript.textContent = js;
  doc.body.appendChild(userScript);

  return `<!DOCTYPE html>\n${doc.documentElement.outerHTML}`;
};


export const Preview = forwardRef<HTMLIFrameElement, PreviewProps>(({ htmlCode, cssCode, jsCode, selectedElementIds }, ref) => {
  const internalIframeRef = useRef<HTMLIFrameElement>(null);
  useImperativeHandle(ref, () => internalIframeRef.current as HTMLIFrameElement);

  const scrollPosRef = useRef({ x: 0, y: 0 });
  const isInitialLoad = useRef(true);

  const handleIframeLoad = useCallback(() => {
    const iframe = internalIframeRef.current;
    if (iframe && iframe.contentWindow) {
      if (!isInitialLoad.current) {
        setTimeout(() => {
          iframe.contentWindow?.scrollTo({
            top: scrollPosRef.current.y,
            left: scrollPosRef.current.x,
            behavior: 'instant'
          });
        }, 50);
      }
      isInitialLoad.current = false;
    }
  }, []);

  useEffect(() => {
    const iframe = internalIframeRef.current;
    if (iframe) {
      if (iframe.contentWindow) {
        scrollPosRef.current = {
          x: iframe.contentWindow.scrollX,
          y: iframe.contentWindow.scrollY,
        };
      }
      const processedHtml = processHtmlForPreview(htmlCode, cssCode, jsCode);
      iframe.srcdoc = processedHtml;
    }
  }, [htmlCode, cssCode, jsCode]);
  
  useEffect(() => {
    const iframe = internalIframeRef.current;
    if (iframe?.contentWindow) {
      iframe.contentWindow.postMessage({
        type: 'highlight-element',
        payload: { ids: selectedElementIds },
      }, '*');
    }
  }, [selectedElementIds]);


  return (
    <iframe
      ref={internalIframeRef}
      title="HTML Preview"
      className="w-full h-full bg-white shadow-lg border-none"
      sandbox="allow-scripts allow-same-origin"
      onLoad={handleIframeLoad}
    />
  );
});