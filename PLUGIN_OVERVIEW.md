## See which threads need you

Look for a pencil to the right of a thread’s status in Folders or Flat list. It marks an unsent draft on this device. Search results show the pencil next to the title.
When another chat has a draft, click the pencil next to **All** to show only chats with drafts. **Last activity** includes status changes for both top-level and child threads.

Collapsed folders count running threads and items that need attention, including
those in subfolders. Questions and errors appear first by default. Filter by status or
hide a status while keeping your current thread visible. Search titles and
messages across active and archived threads to find a conversation and its folder.

## Keep work organized by topic

Create folders and subfolders for clients, operations, and personal work. A
folder can hold threads from different BB projects and shortcuts for starting
new threads in those projects. Each conversation opens in its original workspace.

Use **Organize into folders** to link unassigned projects to folders with matching
names. Threads follow matching subfolders by title or checkout name. Manual
assignments take precedence.

Start a conversation from a folder’s **New thread here** action. BB opens its
composer with the destination folder shown above the prompt. You can choose a
project or personal workspace before sending.

Use **Move to folder** from a thread’s menu in any sidebar view to pick an
existing folder or create one under any parent. Drag threads to reorder them or
move them between folders. Threads without a folder appear in **Unfiled**.
Pinned threads appear in their folder, in each ancestor folder, and in
**Pinned** at the top. Drag a pinned row to change its order in all those places.

## Switch views from the sidebar

Choose **Nested Status** in Settings → Appearance → Sidebar. Use **Sidebar
views** in the footer to switch between Nested Status, Recent Activity, and
BB’s native Projects and Sections views. The search bar switches between **Folders** and **Flat list**. Sort by attention, last activity, creation date or title. Each view remembers its own order. Flat list also offers Active, Archived and All filters for browsing; text search always covers both active and archived chats.

Drag a folder onto another folder to move the entire branch. Choose **Manual** in Folders to see your drag-and-drop thread order. New empty folders stay visible until you file the first thread.
Folder assignments sync through your BB server. Expanded folders are remembered
on each client.

## Archive and hide empty folders

Use the archive button beside a folder’s menu to review and archive matching threads directly in that folder. Archived threads do not count toward folder totals. Empty branches are hidden by default. Turn off **Hide empty folders** to manage them.

## Optional AI filing

Enable **Automatically organize chats with an agent** in Settings → Plugins → Nested Status. Pause any other filing automation first. After a user turn finishes, the agent uses the title of a visible top-level chat to pick a topic under its project. It can create missing folders or use existing ones only.

The agent sorts unfiled chats and chats linked directly to the project root, including those created via Nested Status. It preserves manual assignments to subfolders. There is no scheduled scan: a chat needs a title and a new completed turn. Unsupported models are skipped. If the CLI times out after 60 seconds, the chat stays where it is.

## Requirements

Requires BB 0.51 or later and BB Plugin SDK 0.6.216 or later. AI filing is off by default. It requires an authenticated Codex, Pi or OMP CLI on the BB server. Choose the chat model or a separate model. The provider receives the chat title, topic names and naming instructions. Usage may incur charges.
