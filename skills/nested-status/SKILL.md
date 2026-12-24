---
name: nested-status
description: Put BB sidebar projects into folders with `bb nested-status`. Use when the user asks to group, file, sort, or tidy sidebar projects, to create, rename, reorder, or delete a sidebar folder, or asks which folder a project is in.
---

# Thread Organizer

Folders hold subfolders, project shortcuts, and thread links. Moving a link
never changes the project's files or working directory.

Start with `bb nested-status list`. It prints every folder with its id and member
projects, then the unfiled projects. Folder ids are short random strings, so
take them from this output.

```sh
bb nested-status list [--json]
bb nested-status create <name>
bb nested-status rename <folder-id> <name>
bb nested-status delete <folder-id>             # its projects become unfiled
bb nested-status move <folder-id> up|down       # order of folders in the sidebar
bb nested-status assign <project-id> <folder-id|none>
```

A project is in one folder at most. `assign` moves it out of its old folder.
Get project ids from `bb nested-status list` or `bb project list`.

In the sidebar, drag a project shortcut onto a folder to move it, or click
its remove button to unfile it. Folding a folder is a
per-client choice the user makes in the sidebar. No command changes it.

Use `bb nested-status create <name> --parent <folder-id>` for subfolders.
Use `bb nested-status reparent <folder-id> <parent-id|none>` to change a
folder's parent, or `bb nested-status assign-thread <thread-id> <folder-id|none>`
to file or remove a link to an existing thread. Thread links leave the
conversation and workspace in its original project. Deleting a folder
promotes its immediate subfolders.
