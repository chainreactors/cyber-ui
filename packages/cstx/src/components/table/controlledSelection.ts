import type { RowSelectionState, Updater } from '@tanstack/react-table';

export function batchSelectionUpdates() {
  let pending: RowSelectionState | null = null;
  return (current: RowSelectionState, update: Updater<RowSelectionState>): RowSelectionState => {
    if (pending === null) queueMicrotask(() => { pending = null; });
    const next = typeof update === 'function' ? update(pending ?? current) : update;
    pending = next;
    return next;
  };
}
