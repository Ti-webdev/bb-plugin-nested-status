import type { PluginSidebarThread as Thread } from '@get-bb/plugin-sdk/app';
import type { Folder } from '../server';

const waiting = { label: 'Awaiting input', color: '#e59a15', priority: 0, running: false };
const error = { label: 'Error', color: '#ef5350', priority: 1, running: false };
const done = { label: 'Completed', color: '#20af78', priority: 2, running: false };
const idle = { label: 'Idle', color: '#9298a3', priority: 3, running: false };
const working = { label: 'Running', color: '#398af5', priority: 3, running: true };
const host = { ...waiting, label: 'Waiting for host' };
const queued = { ...idle, label: 'Queued' };
const unread = { ...done, label: 'Unread' };

const activeStatuses = [working, waiting, host, queued, error, done, unread, idle];

export function availableStatuses(threads: readonly Thread[], selected: string) {
  const present = new Set<string>();
  for (const thread of threads) {
    if (!thread.isHidden && !thread.isArchived) present.add(state(thread).label);
  }
  const options = activeStatuses.filter(({ label }) => present.has(label));
  const value = present.has(selected) ? selected : '';
  return { options, value };
}

export function state(t: Thread) {
  if (t.isArchived) return { ...idle, label: 'Archived' };
  if (t.hasPendingInteraction || t.indicator === 'waiting-for-input') return waiting;
  if (t.runtimeStatus === 'error' || t.indicator === 'queued-failed' || t.indicator === 'unread-error') return error;
  if (t.runtimeStatus === 'waiting-for-host') return host;
  if (t.runtimeStatus === 'pending' || t.indicator === 'queued-waiting' && t.runtimeStatus === 'idle') return queued;
  if (t.runtimeStatus !== 'idle' || t.activity.backgroundAgents || t.activity.backgroundCommands || t.activity.workflows) return working;
  if (t.indicator === 'unread-success') return done;
  if (t.isUnread) return unread;
  return idle;
}

export function matchesStatus(thread: Thread, selected: string, activeThreadId: string | null, hidden: readonly string[], drafts: ReadonlySet<string>) {
  if (selected === 'Drafts') return drafts.has(thread.id);
  if (thread.id === activeThreadId || (!selected && !hidden.length)) return true;
  const { label } = state(thread);
  return selected ? selected === label : !hidden.includes(label);
}

export function attentionFirst(a: Thread, b: Thread) {
  // Unread results count toward attention, but reading them must not move the row.
  return Math.min(state(a).priority, 2) - Math.min(state(b).priority, 2);
}

function lastActivity(thread: Thread) {
  return Math.max(thread.latestAttentionAt, thread.experimental_statusChangedAt);
}

const titles = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
export const threadOrders: Record<string, (a: Thread, b: Thread) => number> = {
  'Attention first': attentionFirst,
  'Last activity': (a, b) => lastActivity(b) - lastActivity(a) || b.createdAt - a.createdAt,
  'Newest first': (a, b) => b.createdAt - a.createdAt,
  'Oldest first': (a, b) => a.createdAt - b.createdAt,
  'Title A–Z': (a, b) => titles.compare(a.displayTitle, b.displayTitle),
  'Manual': () => 0,
};

export function folderCounts(tree: { folder: Folder }[], threads: Map<string, Thread>) {
  const counts = new Map<string, { running: number; attention: number; total: number; awaitingFirstThread?: boolean }>();
  for (const { folder } of tree) counts.set(folder.id, { running: 0, attention: 0, total: 0 });
  for (let i = tree.length - 1; i >= 0; i--) {
    const { folder } = tree[i];
    const count = counts.get(folder.id)!;
    if (folder.awaitingFirstThread && !folder.threadIds.length) count.awaitingFirstThread = true;
    for (const id of folder.threadIds) {
      const thread = threads.get(id);
      if (!thread || thread.isArchived || thread.isHidden) continue;
      count.total++;
      const status = state(thread);
      if (status.running) count.running++;
      if (status.priority < 3) count.attention++;
    }
    if (folder.parentId) {
      const parent = counts.get(folder.parentId)!;
      parent.total += count.total;
      if (count.awaitingFirstThread) parent.awaitingFirstThread = true;
      parent.running += count.running;
      parent.attention += count.attention;
    }
  }
  return counts;
}
