# Thread Organizer

Organize threads and project shortcuts in a dedicated BB sidebar. Folders can contain subfolders, threads, and project shortcuts.

<img src="screenshots/tree-en.png" width="446" alt="Thread Organizer showing thread statuses, filters and counts for collapsed folders">

*Example workspace with fictional projects and threads.*

Collapsed folders show running and attention counts on the right, including subfolders. Questions and errors appear first. Completed threads keep their position before and after reading.

## Install

Search for **Thread Organizer** in the BB Community marketplace after
the release is listed. You can also install the tagged release from GitHub.

```sh
bb plugin install nested-status@bb-community
```

Requires BB 0.51 or later and BB Plugin SDK 0.6.216 or later.

## Use

A pencil before the title marks an unsent draft on this device. In Thread Organizer settings, choose **Agent**, **Generated** or **Hidden** for chat icons. Enable **Generate folder icons** separately. **Generated icon style** applies to both: Outline (Hugeicons), Color (Flat Color Icons) or Emoji. Topics are matched locally using English and Russian keywords. Unmatched chats use a speech bubble; unmatched folders get a consistent symbol based on their name.
The pencil beside **All** appears when another chat has a draft. Click it to show all chats with drafts, or click it again to clear the filter. **Last activity** uses the latest attention event or status change for both root and child threads, not read or rename times.

Use the icons on the right of the search field to switch between **Folders** and **Flat list** or sort threads. In **Flat list**, the same bar lets you select **Active**, **Archived** or **All**. Each view remembers its sort order on this device. Choose **Manual** in Folders to see your drag-and-drop order.

New folders stay visible until their first thread is filed. Folder counts include visible threads in subfolders, not archived threads or project shortcuts. Turn off **Hide empty folders** in Settings → Plugins → Thread Organizer to see all empty folders and those containing only archived threads.

Select **Thread Organizer** under **Settings → Appearance → Sidebar**, or use
**Sidebar views** in the sidebar footer to switch between Thread Organizer,
Recent Activity, Projects, and Sections. Recent Activity shows one list, newest
activity first by default. Text search covers both active and archived threads regardless of the list filter. Projects and Sections
use BB's bundled thread list.

In Thread Organizer and Recent Activity, choosing a status replaces the previous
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

- Drop a folder heading near the top or bottom of another heading to reorder it, or in the center to nest it. Drag project shortcuts above or below each other to reorder them.
- In **Folders**, drag a thread by its icon, title or status with a mouse or trackpad. Press Escape to cancel. On touchscreens, use **Move to folder** instead.
- Drop a thread above or below another thread to switch to Manual order, including across folders. Drop it on a folder heading to file it without changing the sort mode. Drag between pinned rows to update their shared order.
- Click **+** beside a folder’s **⋯** menu or choose **New thread here** from that menu. The composer shows the destination above the prompt. Pick a project or personal workspace, then send to create the thread in that folder.
- A folder’s **⋯** menu has **Collapse all** and **Expand all** for that folder and its subfolders.
- Hover over a folder and click **Archive** to the right of **⋯** to review and archive matching threads directly in that folder, excluding subfolders.
- Use **New folder** at the end of the list, or **New subfolder** in a folder's menu.
- Use **Move to folder** from a thread’s **⋯** menu in any sidebar view. Choose a folder by its full path or choose **Unfiled** to remove the assignment.
- Choose **New folder…** in **Move to folder**, enter a name, and choose a parent folder or **Top level**. **Create and move** creates the folder and files the thread in it.
- Use **File thread** or **File project** in a folder's menu to put something inside.
  You can also drag an existing project shortcut onto another folder heading.
- The folder menu also lets you rename, move, or delete it.

## Sidebar views and search

**Flat list** · Pinned chats appear first. The chosen sort applies within each group.

<img src="screenshots/flat-en.png" width="446" alt="Flat list with the Active filter and view and sort controls in the search bar">

**Drafts** · Select the pencil to show only conversations with unsent messages.

<img src="screenshots/draft-tree-en.png" width="446" alt="Drafts grouped by folder">
<img src="screenshots/drafts-en.png" width="446" alt="Drafts in the flat list sorted by last activity">
**Folder menu** · Start a thread here, create a subfolder, or collapse an entire branch.

<img src="screenshots/menu-en.png" width="446" alt="Atlas folder menu with thread and subfolder actions">

**Search** · Find active and archived threads together.

<img src="screenshots/search-en.png" width="446" alt="Search results for release in active and archived threads">

## Optional folder agent

In **Settings → Plugins → Thread Organizer**, enable automatic filing after pausing any other filing automation. After a user turn finishes, the agent classifies a visible top-level chat by title and reuses or creates a topic under its project. Chats linked directly to the project root are eligible, including chats created via Thread Organizer. Manual assignments to subfolders stay put. This does not bulk-process old chats.

Turn off **Use current chat agent and model** to choose **Custom agent and model** directly below the switch. Turning it back on hides the picker and uses the current chat’s agent and model. The agent must be available in BB in the chat’s environment. Filing runs in a temporary hidden chat in that environment, with the agent’s normal project context. It receives the title, topic names and naming instructions; usage may incur charges. The plugin requests no tools, but this is not a sandbox. Disable folder creation to restrict filing to existing project topics.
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

Click the pin icon in Flat list or Folders to unpin a thread, or choose **Pin** or **Unpin** from its **⋯** menu. Pinned threads appear
first in **Flat list** regardless of sort order, and at the top of their folder, each ancestor folder, and the sidebar’s **Pinned** group.
Unpinning from any copy clears the pin at every level.

## License

MIT. Adapted from [Nested Sidebar Folders](https://github.com/PvUtrix/bb-plugin-nested-sidebar-folders), including its example screenshots, and [Simple Sidebar Folders](https://github.com/chug2k/bb-plugin-simple-sidebar-folders) by Charles Lee.
