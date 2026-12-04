import { describe, expect, it } from 'vitest';
import { CSTX_FLAGS, everyHasCstxFlag, hasCstxFlag } from './cstxFlags';

describe('hasCstxFlag', () => {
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

describe('everyHasCstxFlag', () => {
  const honeypot = { cstx_flags: CSTX_FLAGS.HONEYPOT };
  const honeypotAndNoise = { cstx_flags: CSTX_FLAGS.HONEYPOT | CSTX_FLAGS.NOISE };
  const unflagged = { cstx_flags: 0 };

  it('is true only when every selected row carries the flag', () => {
    expect(everyHasCstxFlag([honeypot, honeypotAndNoise], CSTX_FLAGS.HONEYPOT)).toBe(true);
    expect(everyHasCstxFlag([honeypot, honeypotAndNoise, unflagged], CSTX_FLAGS.HONEYPOT)).toBe(false);
    expect(everyHasCstxFlag([honeypot, honeypotAndNoise], CSTX_FLAGS.NOISE)).toBe(false);
  });

  it('is false for an empty selection', () => {
    expect(everyHasCstxFlag([], CSTX_FLAGS.HONEYPOT)).toBe(false);
  });
});
