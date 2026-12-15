import assert from 'node:assert/strict';
import { assertNoBidiControlChars } from '../src/unicode_norm_sentinel.ts';

export function runUnicodeNormSentinelTests(): boolean {
  assertNoBidiControlChars('Clean ASCII and UTF-8 text');
  assertNoBidiControlChars('');
  assert.throws(() => assertNoBidiControlChars('Trojan\u202Ecode'));
  assert.throws(() => assertNoBidiControlChars('Hidden\u2066isolate\u2069'));
  console.log('✓ UnicodeNormSentinel tests passed');
  return true;
}
