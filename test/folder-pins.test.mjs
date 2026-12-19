import assert from "node:assert/strict";
import test from "node:test";
import { folderPins, foldersWithProjects, projectMatches } from "../lib/folder-pins.ts";

const folders = [
  { id: "work", parentId: null, projectIds: ["work-project"], threadIds: ["root-filed"] },
  { id: "infra", parentId: "work", projectIds: [], threadIds: [] },
  { id: "builder", parentId: "infra", projectIds: [], threadIds: ["filed", "unpinned"] },
  { id: "other", parentId: null, projectIds: ["other-project"], threadIds: [] },
];

const thread = (id, projectId, fields = {}) => ({
  id, projectId, isPinned: true, pinSortKey: null, pinnedAt: 100, ...fields,
});

test("a filed thread rolls up through every ancestor, regardless of its native project", () => {
  const threads = [
    thread("filed", "other-project"),
    thread("unpinned", "other-project", { isPinned: false }),
    thread("project-only", "work-project", { pinSortKey: "A" }),
    thread("root-filed", "other-project", { pinSortKey: "B" }),
  ];
  const pins = folderPins(folders, threads);
  assert.deepEqual(pins.get("builder"), ["filed"]);
  assert.deepEqual(pins.get("infra"), ["filed"]);
  assert.deepEqual(pins.get("work"), ["root-filed", "filed"]);
  assert.equal(pins.has("other"), false);
});

test("project threads follow their project without overriding manual placement or saving links", () => {
  const threads = [thread('filed', 'other-project'), thread('auto', 'other-project'), thread('loose', 'unknown')];
  const result = foldersWithProjects(folders, threads, new Set(folders.flatMap(f => f.threadIds)));
  assert.deepEqual(result[3].threadIds, ['auto']);
  assert.deepEqual(folderPins(result, threads).get('work'), ['filed']);
  assert.deepEqual(folders[3].threadIds, []);
});

test("distribution skips assigned projects and ambiguous folder names", () => {
  const named = folders.map(f => ({ ...f, name: f.id === 'infra' ? 'Builder' : f.id }));
  const projects = [{ id: 'work-project', name: 'other' }, { id: 'new', name: ' Work ' }, { id: 'ambiguous', name: 'builder' }];
  assert.deepEqual(projectMatches(named, projects), [{ projectId: 'new', folderId: 'work' }]);
});

test('title beats checkout, ambiguous titles stay at root, manual links win', () => {
  const tree = folders.map(f => ({ ...f, name: f.id === 'infra' ? 'BB' : f.id }));
  tree.push({ id: 'site', name: 'SiteSpeed', parentId: 'work', projectIds: [], threadIds: [] });
  const row = (id, displayTitle) => thread(id, 'work-project', { displayTitle, environment: { path: '/site-speed-monitoring' } });
  const result = foldersWithProjects(tree, [row('phone', 'BB Mobile'), row('graph', 'График'), row('both', 'BB SiteSpeed'), row('filed', 'BB')], new Set(['filed']));
  assert.deepEqual(result[0].threadIds, ['root-filed', 'both']);
  assert.deepEqual(result[1].threadIds, ['phone']);
  assert.deepEqual(result[4].threadIds, ['graph']);
});

test("unpinning clears every rolled-up copy", () => {
  const pins = folderPins(folders, [thread("filed", "other-project", { isPinned: false })]);
  assert.equal(pins.size, 0);
});
