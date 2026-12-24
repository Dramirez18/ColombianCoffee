/**
 * Arabic pages mix right-to-left text with Latin names, grades and numbers ("SCA 84+", "20'",
 * "+57 315 067 0591"). Left alone, the Unicode bidirectional algorithm moves the signs and digit groups
 * around: "84+" shows as "+84", "screen 14+, SCA 84+" as "SCA 84++14", and a phone number comes out
 * backwards. Every such fragment is wrapped in an isolate (U+2066 … U+2069), so it is laid out left to
 * right as one unit without disturbing the Arabic around it.
 *
 * Only strings that contain Arabic letters are touched: ids, URLs, image paths and plain Latin names
 * pass through unchanged. Placeholders such as {total} survive (templates keep working with .replace).
 */
const LRI = '\u2066';
const PDI = '\u2069';
/** Directional marks written by hand in older texts (and our own joiners): removed first, so the result is uniform. */
const MARKS = /[\u200E\u200F\u202A-\u202E\u2060\u2066-\u2069]/g;
const NBSP = '\u00A0';
/** Zero-width, forbids a line break: keeps "Q-Grader" from splitting after its hyphen. */
const WORD_JOINER = '\u2060';
/** Fragments up to this length stay on one line ("SCA 84+", a phone number); longer ones may wrap. */
const KEEP_TOGETHER = 18;
const ARABIC = /[\u0600-\u06FF]/;

/** Letters and digits. U+00D7 (×) and U+00F7 (÷) sit among the accented letters but are signs: a fragment never starts with one. */
const LATIN = 'A-Za-z0-9\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u024F';
const PLACEHOLDER = '\\{[^{}]+\\}';
/** A word, code or number: "SCA", "84+", "20'", "+57", "10–60%", "FNC/Almacafé", "{perKg}/kg". */
const TOKEN = `[+≈$#]?(?:[${LATIN}]|${PLACEHOLDER})(?:[${LATIN}+%°'’./:@&×_,\\-–—]|${PLACEHOLDER})*`;
/** Tokens joined by one space, optionally around a lone connector: "DHL Express", "250 g – 1 kg", "EN · ES". */
const RUN = new RegExp(`${TOKEN}(?: (?:[/&+×·–—-] )?${TOKEN})*`, 'g');
const TRAILING = /[.,:;/&×_\-–—]+$/;
const PLAIN_NUMBER = /^\d+(?:[.,]\d+)*$/;
const HAS_LATIN = new RegExp(`[${LATIN}]`);
const PLACEHOLDERS = new RegExp(PLACEHOLDER, 'g');

function wrap(run: string): string {
  // Sentence punctuation after a Latin word belongs to the Arabic sentence, not to the fragment.
  const tail = run.match(TRAILING)?.[0] ?? '';
  const core = tail ? run.slice(0, -tail.length) : run;
  // A bare number ("2026", "19.25") is already laid out correctly, and a lone placeholder is not ours.
  if (!core || PLAIN_NUMBER.test(core) || !HAS_LATIN.test(core.replace(PLACEHOLDERS, ''))) return run;
  const unit = core.length <= KEEP_TOGETHER ? core.replace(/ /g, NBSP).replace(/-(?=[A-Za-z0-9])/g, `-${WORD_JOINER}`) : core;
  return `${LRI}${unit}${PDI}${tail}`;
}

/** Isolate the Latin and numeric fragments of an Arabic string. Idempotent. */
export function isolateLatin(text: string): string {
  if (!ARABIC.test(text)) return text;
  return text.replace(MARKS, '').replace(/\u00A0/g, ' ').replace(RUN, wrap);
}

/** Force a value left to right inside an Arabic sentence (phone numbers, e-mail addresses). */
export function ltr(value: string): string {
  return `${LRI}${value}${PDI}`;
}

/**
 * Apply isolateLatin to every string of a content object, including what its functions return.
 * `skip` names keys left as written (page titles and descriptions are tuned by hand for search results).
 */
export function isolateArabic<T>(value: T, skip: string[] = ['meta', 'hubMeta', 'lotMeta']): T {
  if (typeof value === 'string') return isolateLatin(value) as T;
  if (typeof value === 'function') {
    const fn = value as unknown as (...args: unknown[]) => unknown;
    return ((...args: unknown[]) => isolateArabic(fn(...args), skip)) as T;
  }
  if (Array.isArray(value)) return value.map((item) => isolateArabic(item, skip)) as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) out[key] = skip.includes(key) ? item : isolateArabic(item, skip);
    return out as T;
  }
  return value;
}
