import { describe, expect, it } from 'vitest';
import type { RowSelectionState } from '@tanstack/react-table';
import { batchSelectionUpdates } from './controlledSelection';

const toggle = (id: string, on: boolean) => (prev: RowSelectionState): RowSelectionState => {
  const next = { ...prev };
  if (on) next[id] = true;
  else delete next[id];
  return next;
};

const nextEvent = () => new Promise<void>((resolve) => queueMicrotask(resolve));

describe('batchSelectionUpdates', () => {
  it('picks a single row on top of what the caller already holds', () => {
    const apply = batchSelectionUpdates();
    expect(apply({ a: true }, toggle('b', true))).toEqual({ a: true, b: true });
  });

  it('selects every row when one event toggles them one by one', () => {
    const apply = batchSelectionUpdates();
    let last: RowSelectionState = {};
    for (const id of ['a', 'b', 'c']) last = apply({}, toggle(id, true));
    expect(last).toEqual({ a: true, b: true, c: true });
  });

  it('clears every row when one event untoggles them one by one', () => {
    const apply = batchSelectionUpdates();
    const all = { a: true, b: true, c: true };
    let last: RowSelectionState = all;
    for (const id of ['a', 'b', 'c']) last = apply(all, toggle(id, false));
    expect(last).toEqual({});
  });

  it('takes a plain value as the whole selection, as a clear does', () => {
    const apply = batchSelectionUpdates();
    expect(apply({ a: true, b: true }, {})).toEqual({});
  });

  it('starts the next event from what the caller passed back', async () => {
    const apply = batchSelectionUpdates();
    apply({}, toggle('a', true));
    await nextEvent();
    expect(apply({ z: true }, toggle('b', true))).toEqual({ z: true, b: true });
  });
});
