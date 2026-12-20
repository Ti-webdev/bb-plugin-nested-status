import assert from "node:assert/strict";
import test from "node:test";
import plugin from "../server.ts";
import { fileTopic } from '../lib/organizer.ts';

test('agent reuses topics, respects manual moves and can be restricted to existing folders', () => {
  const folders = [];
  assert.equal(fileTopic(folders, 'p', 'Work', 'a', 'Design', false), false);
  assert.deepEqual(folders, []);
  assert.ok(fileTopic(folders, 'p', 'Work', 'a', 'Design', true));
  assert.ok(fileTopic(folders, 'p', 'Work', 'b', 'design', false));
  assert.equal(fileTopic(folders, 'p', 'Work', 'a', 'Other', true), false);
  assert.deepEqual(folders.map(f => [f.name, f.threadIds]), [['Work', []], ['Design', ['a', 'b']]]);
  assert.equal(folders[1].parentId, folders[0].id);
});

test('only move a root link after a topic is available and preserve manual subfolder links', () => {
  const root = { id: 'root', name: 'Work', projectIds: ['p'], threadIds: ['a', 'b'], parentId: null };
  const child = { id: 'sub', name: 'BB', projectIds: [], threadIds: ['manual'], parentId: 'root' };
  const folders = [root, child];
  assert.equal(fileTopic(folders, 'p', 'Work', 'b', 'Missing', false), false);
  assert.equal(fileTopic(folders, 'p', 'Work', 'manual', 'Other', true), false);
  assert.ok(fileTopic(folders, 'p', 'Work', 'a', 'BB', false));
  assert.deepEqual(root.threadIds, ['b']);
  assert.deepEqual(child.threadIds, ['manual', 'a']);
});

async function setup(records = []) {
  let stored = structuredClone(records);
  let rpc;
  const events = {};
  await plugin({
    settings: { define: () => ({ get: async () => ({ autoFile: false }), onChange() {} }) },
    experimental_hooks: { on() {} },
    onDispose() {},
    events: { on(name, handler) { events[name] = handler; } },
    storage: {
      kv: {
        get: async () => structuredClone(stored),
        set: async (_key, value) => { stored = structuredClone(value); },
      },
    },
    realtime: { publish() {} },
    rpc: { register(_contract, handlers) { rpc = handlers; } },
    cli: { register() {} },
  });
  return { ...rpc, events };
}

test('archiving remembers automatic subfolders and preserves manual placement after project moves', async () => {
  const rpc = await setup([{ id: 'root', name: 'Work', projectIds: ['p'], threadIds: ['manual'] },
    { id: 'sub', name: 'Tools', parentId: 'root', projectIds: [] }]);
  for (const id of ['manual', 'auto', 'auto']) {
    await rpc.events['thread.archived']({ thread: { id, projectId: 'p', title: 'Tools setup' } });
  }
  await rpc.project_assign({ projectId: 'p', folderId: null });
  assert.deepEqual((await rpc.folders_list()).folders.map(f => f.threadIds), [['manual'], ['auto']]);
});

test("existing folders retain their project assignments and accept nested folders", async () => {
  const rpc = await setup([{ id: "personal", name: "Personal", projectIds: ["hibe"] }]);
  const subfolder = await rpc.folder_create({ name: "Zashlo", parentId: "personal" });
  const nested = await rpc.folder_create({ name: "Infrastructure", parentId: subfolder.id });
  await rpc.thread_assign({ threadId: "thread-1", folderId: nested.id });
  const { folders } = await rpc.folders_list();
  assert.deepEqual(folders.map(({ parentId }) => parentId), [null, "personal", subfolder.id]);
  assert.deepEqual(folders[0].projectIds, ["hibe"]);
  assert.deepEqual(folders[2].threadIds, ["thread-1"]);
  assert.deepEqual(await rpc.folder_reparent({ id: "personal", parentId: nested.id }), { ok: false });
  assert.deepEqual(await rpc.folder_delete({ id: subfolder.id }), { ok: true });
  assert.equal((await rpc.folders_list()).folders[1].parentId, "personal");
});

test("concurrent writes preserve other changes and a thread has one folder link", async () => {
  const rpc = await setup();
  const [personal, work] = await Promise.all([
    rpc.folder_create({ name: "Personal" }),
    rpc.folder_create({ name: "Work" }),
  ]);
  await Promise.all([
    rpc.project_assign({ projectId: "hibe", folderId: personal.id }),
    rpc.thread_assign({ threadId: "thread-1", folderId: work.id }),
  ]);
  await rpc.thread_assign({ threadId: "thread-1", folderId: personal.id });
  const { folders } = await rpc.folders_list();
  assert.deepEqual(folders[0].projectIds, ["hibe"]);
  assert.deepEqual(folders[0].threadIds, ["thread-1"]);
  assert.deepEqual(folders[1].threadIds, []);
});

test("thread placement reorders and moves links relative to a current destination row", async () => {
  const rpc = await setup([
    { id: "work", name: "Work", projectIds: [], threadIds: ["a", "b", "c"] },
    { id: "personal", name: "Personal", projectIds: [], threadIds: ["d"] },
  ]);

  assert.deepEqual(await rpc.thread_assign({
    threadId: "a", folderId: "work", position: { anchorId: "c", side: "after" },
  }), { ok: true });
  assert.deepEqual(await rpc.thread_assign({
    threadId: "d", folderId: "work", position: { anchorId: "a", side: "before" },
  }), { ok: true });
  assert.deepEqual(await rpc.thread_assign({
    threadId: "b", folderId: "personal", position: { anchorId: "d", side: "after" },
  }), { ok: false });

  const { folders } = await rpc.folders_list();
  assert.deepEqual(folders.map(({ threadIds }) => threadIds), [["b", "c", "d", "a"], []]);
});

test("creating a destination files the thread and preserves its assignment if the parent is gone", async () => {
  const rpc = await setup([
    { id: "work", name: "Work", projectIds: [], threadIds: ["thread", "other"] },
  ]);
  await assert.rejects(rpc.folder_create({ name: "Client", parentId: "missing", threadId: "thread" }));
  const before = await rpc.folders_list();
  assert.deepEqual(before.folders.map(({ threadIds }) => threadIds), [["thread", "other"]]);

  const destination = await rpc.folder_create({ name: "Client", parentId: "work", threadId: "thread" });
  const { folders } = await rpc.folders_list();
  assert.equal(folders[1].id, destination.id);
  assert.equal(folders[1].parentId, "work");
  assert.deepEqual(folders.map(({ threadIds }) => threadIds), [["other"], ["thread"]]);
});
