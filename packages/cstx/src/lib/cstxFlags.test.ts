import { describe, expect, it } from 'vitest';
import { CSTX_FLAGS, DEFAULT_CSTX_EXCLUDE_MASK, hasCstxFlag } from './cstxFlags';

describe('hasCstxFlag', () => {
  it('excludes honeypot, noise, false positive, and manual ignored by default', () => {
    expect(DEFAULT_CSTX_EXCLUDE_MASK).toBe(
      CSTX_FLAGS.HONEYPOT
      | CSTX_FLAGS.NOISE
      | CSTX_FLAGS.FALSE_POSITIVE
      | CSTX_FLAGS.MANUAL_IGNORED,
    );
    expect(DEFAULT_CSTX_EXCLUDE_MASK).toBe(15);
  });

  it('accepts lightweight rows with top-level flags', () => {
    expect(hasCstxFlag(
      { cstx_flags: CSTX_FLAGS.FALSE_POSITIVE },
      CSTX_FLAGS.FALSE_POSITIVE,
    )).toBe(true);
  });

  it('accepts generated nodes with flags under extras', () => {
    expect(hasCstxFlag(
      { extras: { cstx_flags: CSTX_FLAGS.THREAT_PRESENT } },
      CSTX_FLAGS.THREAT_PRESENT,
    )).toBe(true);
  });
});
