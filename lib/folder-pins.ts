import type { PluginSidebarThread } from "@get-bb/plugin-sdk/app";
import type { Folder } from "../server";

type PinnedThread = Pick<
  PluginSidebarThread,
  "id" | "isPinned" | "pinnedAt" | "pinSortKey"
>;

function comparePins(a: PinnedThread, b: PinnedThread): number {
  if (a.pinSortKey !== b.pinSortKey) {
    if (a.pinSortKey === null) return 1;
    if (b.pinSortKey === null) return -1;
    return a.pinSortKey < b.pinSortKey ? -1 : 1;
  }
  return (b.pinnedAt ?? 0) - (a.pinnedAt ?? 0);
}

export function sortedPins<T extends PinnedThread>(threads: readonly T[]): T[] {
  return threads.filter((thread) => thread.isPinned).sort(comparePins);
}

export function projectMatches(folders: readonly Folder[], projects: readonly { id: string; name: string }[]) {
  const assigned = new Set(folders.flatMap(folder => folder.projectIds));
  const byName = new Map<string, string | null>();
  for (const folder of folders) {
    const key = folder.name.trim().toLowerCase();
    byName.set(key, byName.has(key) ? null : folder.id);
  }
  return projects.flatMap(project => {
    const folderId = byName.get(project.name.trim().toLowerCase());
    return folderId && !assigned.has(project.id) ? [{ projectId: project.id, folderId }] : [];
  });
}

export function projectPlacement(folders: Folder[]) {
  const byProject = new Map<string, Folder>();
  const children = new Map<string, Folder[]>();
  for (const folder of folders) {
    for (const id of folder.projectIds) byProject.set(id, folder);
    if (!folder.parentId || folder.projectIds.length) continue;
    const siblings = children.get(folder.parentId) ?? [];
    siblings.push(folder);
    children.set(folder.parentId, siblings);
  }
  return (projectId: string, title: string, path?: string | null) => {
    const root = byProject.get(projectId);
    if (!root) return;
    let target = root;
    while (children.has(target.id)) {
      const candidates = children.get(target.id)!;
      const byTitle = matchingFolders(candidates, title);
      const matches = byTitle.length ? byTitle : matchingFolders(candidates, path?.split(/[\\/]/).pop() ?? '');
      if (matches.length !== 1) break;
      target = matches[0];
    }
    return target;
  };
}

export function foldersWithProjects(folders: Folder[], threads: readonly PluginSidebarThread[], filed: Set<string>) {
  const result = folders.map(folder => ({ ...folder, threadIds: [...folder.threadIds] }));
  const place = projectPlacement(result);
  for (const thread of threads) {
    if (!filed.has(thread.id)) place(thread.projectId, thread.displayTitle, thread.environment?.path)?.threadIds.push(thread.id);
  }
  return result;
}

function matchingFolders(folders: Folder[], text: string) {
  const words = text.toLowerCase().split(/[^\p{L}\p{N}]+/u);
  return folders.filter(folder => {
    const name = folder.name.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
    if (!name) return false;
    for (let i = 0; i < words.length; i++) {
      let phrase = words[i];
      for (let j = i + 1; phrase.length < name.length && j < words.length; j++) phrase += words[j];
      if (phrase === name) return true;
    }
    return false;
  });
}

/** Roll up pins through the thread's effective filing path. */
export function folderPins(folders: readonly Folder[], threads: readonly PinnedThread[]) {
  const byId = new Map(folders.map((folder) => [folder.id, folder]));
  const threadFolder = new Map<string, string>();
  const pins = new Map<string, string[]>();

  for (const folder of folders) {
    for (const id of folder.threadIds) threadFolder.set(id, folder.id);
  }
  for (const thread of sortedPins(threads)) {
    let folderId: string | null | undefined = threadFolder.get(thread.id);
    while (folderId != null) {
      const rows = pins.get(folderId) ?? [];
      rows.push(thread.id);
      pins.set(folderId, rows);
      folderId = byId.get(folderId)?.parentId;
    }
  }
  return pins;
}
