import { assertString } from './escape.ts';

const ENTITIES: Record<string, string> = {
	'&amp;': '&', '&#38;': '&',
	'&lt;': '<', '&#60;': '<',
	'&gt;': '>', '&#62;': '>',
	'&apos;': "'", '&#39;': "'",
	'&quot;': '"', '&#34;': '"',
};
const ENCODED = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34);/g;

/** Decodes the ten supported HTML references once; other references are preserved. */
export function unescapeHTML(value: string): string {
	assertString(value, 'unescape');
	return value.replace(ENCODED, (entity) => ENTITIES[entity]);
}

// Decode line breaks before ampersands so &amp;#10; stays literal after one layer.
export function decodeAttributeLineBreaks(value: string): string {
	assertString(value, 'unescapeAttribute');
	return value.replace(/&#1[03];/g, (entity) => entity === '&#10;' ? '\n' : '\r');
}

/** Decodes one layer of HTML references including CR and LF from escapeAttribute. */
export function unescapeAttribute(value: string): string {
	return unescapeHTML(decodeAttributeLineBreaks(value));
}

export { unescapeHTML as unescape };
