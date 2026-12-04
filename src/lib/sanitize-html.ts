/**
 * Müşteriye basılan HTML — XSS sertleştirme (ek npm yok).
 * script/iframe/event handler/javascript: temizler; güvenli etiketleri bırakır.
 */

const ALLOWED_TAGS = new Set([
  'a',
  'abbr',
  'b',
  'blockquote',
  'br',
  'code',
  'div',
  'em',
  'figcaption',
  'figure',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'hr',
  'i',
  'img',
  'li',
  'ol',
  'p',
  'pre',
  'section',
  'small',
  'span',
  'strong',
  'sub',
  'sup',
  'table',
  'tbody',
  'td',
  'th',
  'thead',
  'tr',
  'ul',
]);

const VOID_TAGS = new Set(['br', 'hr', 'img']);

function isSafeHref(value: string): boolean {
  const v = value.trim().toLowerCase();
  if (!v) return false;
  if (v.startsWith('javascript:') || v.startsWith('vbscript:') || v.startsWith('data:text')) {
    return false;
  }
  return (
    v.startsWith('/') ||
    v.startsWith('#') ||
    v.startsWith('https://') ||
    v.startsWith('http://') ||
    v.startsWith('mailto:') ||
    v.startsWith('tel:')
  );
}

function isSafeSrc(value: string): boolean {
  const v = value.trim().toLowerCase();
  if (!v) return false;
  if (v.startsWith('javascript:') || v.startsWith('vbscript:')) return false;
  return (
    v.startsWith('/') ||
    v.startsWith('https://') ||
    v.startsWith('http://') ||
    v.startsWith('data:image/')
  );
}

function sanitizeAttrs(tag: string, rawAttrs: string): string {
  const out: string[] = [];
  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let m: RegExpExecArray | null;
  while ((m = attrRe.exec(rawAttrs)) !== null) {
    const name = m[1].toLowerCase();
    const value = m[3] ?? m[4] ?? m[5] ?? '';
    if (name.startsWith('on')) continue;
    if (name === 'style') continue;
    if (name === 'srcset') continue;
    if (tag === 'a' && (name === 'href' || name === 'name' || name === 'title' || name === 'rel' || name === 'target')) {
      if (name === 'href' && !isSafeHref(value)) continue;
      if (name === 'target' && value !== '_blank' && value !== '_self') continue;
      out.push(`${name}="${value.replace(/"/g, '&quot;')}"`);
      continue;
    }
    if (tag === 'img' && (name === 'src' || name === 'alt' || name === 'width' || name === 'height' || name === 'loading' || name === 'decoding')) {
      if (name === 'src' && !isSafeSrc(value)) continue;
      out.push(`${name}="${value.replace(/"/g, '&quot;')}"`);
      continue;
    }
    if (['class', 'id', 'title', 'aria-label', 'aria-hidden', 'role', 'lang'].includes(name)) {
      out.push(`${name}="${value.replace(/"/g, '&quot;')}"`);
    }
  }
  if (tag === 'a' && out.some((a) => a.startsWith('target="_blank"'))) {
    if (!out.some((a) => a.startsWith('rel='))) {
      out.push('rel="noopener noreferrer"');
    }
  }
  return out.length ? ` ${out.join(' ')}` : '';
}

/**
 * HTML allowlist sanitize — blog / hizmet gövdesi için.
 */
export function sanitizeRichHtml(html: string): string {
  if (!html) return '';

  let input = html
    .replace(/<\s*(script|style|iframe|object|embed|link|meta|form|input|button|textarea|select)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/<\s*(script|style|iframe|object|embed|link|meta|form)[^>]*\/?\s*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');

  input = input.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g, (full, rawTag: string, rawAttrs: string) => {
    const isClose = full.startsWith('</');
    const tag = rawTag.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) return '';
    if (isClose) return VOID_TAGS.has(tag) ? '' : `</${tag}>`;
    const selfClosing = VOID_TAGS.has(tag) || /\/\s*$/.test(rawAttrs);
    const attrs = sanitizeAttrs(tag, rawAttrs);
    if (VOID_TAGS.has(tag) || selfClosing) return `<${tag}${attrs} />`;
    return `<${tag}${attrs}>`;
  });

  return input;
}
