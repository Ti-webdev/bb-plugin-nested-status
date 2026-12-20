# Nested Status

Organize threads and project shortcuts in a dedicated BB sidebar. Folders can contain subfolders, threads, and project shortcuts.

<img src="screenshots/tree-en.png" width="446" alt="Nested Status showing thread statuses, filters and counts for collapsed folders">

*Example workspace with fictional projects and threads.*

Folded folders show running (▶) and attention (!) counts including subfolders. Questions and errors appear first. Completed threads keep their position before and after reading.

## Install

Search for **Nested Status** in the BB Community marketplace after
the release is listed. You can also install the tagged release from GitHub.

```sh
bb plugin install nested-status@bb-community
```

Requires BB 0.51 or later and BB Plugin SDK 0.6.216 or later.

## Use

Folder counts include visible threads in subfolders, not archived threads or project shortcuts. Turn off **Hide empty folders** in Settings → Plugins → Nested Status to see empty folders and those containing only archived threads.

Select **Nested Status** under **Settings → Appearance → Sidebar**, or use
**Sidebar views** in the sidebar footer to switch between Nested Status,
Recent Activity, Projects, and Sections. Recent Activity shows one list, newest
activity first, with Active, Archived, and All filters. Projects and Sections
use BB's bundled thread list.

In Nested Status and Recent Activity, choosing a status replaces the previous
selection. Hover over a status and click the eye on its right to hide or restore
threads with that status. The open thread stays visible even if its status differs.
Only statuses with visible threads appear,
and empty statuses are deselected automatically. Press **All** to reset. Archived threads
are available through **Archived** in Recent Activity.

Search titles and messages across active and archived chats in either sidebar view.
Results show the folder path. Press Escape to return to the list. Archiving saves
the current folder, including automatic placement, for later restoration.

Hover over a top-level folder and click **Organize into folders (all projects)** to the right of its menu to link unassigned projects to
existing folders with matching names. Duplicate folder names are skipped.
Within a project, a unique subfolder name in the thread title takes priority
over a match in the checkout directory name. Ambiguous matches stay at the parent.
Manual assignments override both rules. Removing a manual
assignment restores project placement. Threads without either go to Unfiled.
Project entries also serve as shortcuts for starting threads.

- Drag a thread title into the message composer to mention it without moving the thread.
- Drag a thread above or below another thread to set its position, including across folders. Drop it on a folder heading to file it at the end of that folder. Drag between pinned rows to update their shared order.
- Click **+** beside a folder’s **⋯** menu or choose **New thread here** from that menu. The composer shows the destination above the prompt. Pick a project or personal workspace, then send to create the thread in that folder.
- A folder’s **⋯** menu has **Collapse all** and **Expand all** for that folder and its subfolders.
- Hover over a folder and click **Archive** to the right of **⋯** to review and archive matching threads directly in that folder, excluding subfolders.
- Use **New folder** at the end of the list, or **New subfolder** in a folder's menu.
- Use **Move to folder** from a thread’s **⋯** menu in any sidebar view. Choose a folder by its full path or choose **Unfiled** to remove the assignment.
- Choose **New folder…** in **Move to folder**, enter a name, and choose a parent folder or **Top level**. **Create and move** creates the folder and files the thread in it.
- Use **File thread** or **File project** in a folder's menu to put something inside.
  You can also drag an existing project shortcut onto another folder heading.
- The folder menu also lets you rename, move, or delete it.

## Sidebar and composer screenshots

**Folder menu** · Start a thread here, create a subfolder, or collapse an entire branch.

<img src="screenshots/menu-en.png" width="446" alt="Atlas folder menu with thread and subfolder actions">

**Search** · Find active and archived threads together.

<img src="screenshots/search-en.png" width="446" alt="Search results for release in active and archived threads">

**New thread here** · The composer shows the destination folder above the prompt.

<img src="screenshots/folder-composer.jpg" width="860" alt="New thread composer targeting the fictional Work folder with the Atlas project selected">

**Thread menu** · Pin or unpin a thread from its **⋯** menu.

<img src="screenshots/thread-menu.jpg" width="405" alt="Thread actions menu showing Unpin and Move to folder">

**Move to folder** · Select **New folder…**, choose a full folder path, or select **Unfiled**.

<img src="screenshots/move-to-folder-menu.jpg" width="690" alt="Move to folder submenu with a folder-plus icon, New folder, and Work / Engineering / Releases selected">

## Optional folder agent

In **Settings → Plugins → Nested Status**, enable automatic filing after pausing any other filing automation. After a user turn finishes, the agent classifies a visible top-level chat by title and reuses or creates a topic under its project. Chats linked directly to the project root are eligible, including chats created via Nested Status. Manual assignments to subfolders stay put. This does not bulk-process old chats.

Choose the current chat model or select a provider and model manually. The BB server needs an authenticated Codex, Pi or OMP CLI. The selected provider receives the title, topic names and naming instructions; usage may incur charges. Unsupported chat models are skipped. Disable folder creation to restrict filing to existing project topics.
## Storage

- Folders and their projects: plugin storage on the BB server. All clients
  show the same folders.
- Which folders are folded: `localStorage`, per client. A work laptop can fold
  Personal while a home machine folds Work.

## Develop

```sh
npm ci
npm run check
npm test
npm run build
bb plugin install .
bb plugin reload nested-status
```

## Nested folders and thread links

Use a folder's menu to create a subfolder, move the folder, or file an
existing thread. Projects can be dragged onto any visible folder heading.
A folder can contain subfolders, BB projects, and individual thread links.
A thread link opens the original thread in its project. Removing the link
leaves the thread in BB.

```sh
bb nested-status create "Infrastructure" --parent <folder-id>
bb nested-status reparent <folder-id> <parent-id|none>
bb nested-status assign-thread <thread-id> <folder-id|none>
```

Reordering applies within each folder's siblings. Deleting a folder promotes
its immediate subfolders and releases its project and thread assignments.
Existing flat folder records are read as top-level folders.

### Pinning threads

Open the thread’s **⋯** menu and choose **Pin** or **Unpin**. Pinned threads appear
at the top of their folder, each ancestor folder, and the sidebar’s **Pinned** group.
Unpinning from any copy clears the pin at every level.

## License

MIT. Adapted from [Nested Sidebar Folders](https://github.com/PvUtrix/bb-plugin-nested-sidebar-folders), including its example screenshots, and [Simple Sidebar Folders](https://github.com/chug2k/bb-plugin-simple-sidebar-folders) by Charles Lee.
