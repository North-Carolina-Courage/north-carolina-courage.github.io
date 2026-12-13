# One-click Claude desktop links

`team.nccourage.com/claude/<action>/` opens the Claude desktop app with a fixed prompt typed in (not sent).
Email cannot carry `claude://` links (the Microsoft 365 connector removes them and Outlook does not make them
clickable, tested 2026-12-13), so emails link here and this page hands off to the app.

- Add a link: one line in `actions.js`, then copy `brain-update/` to a folder named for the action and change
  `data-action`. Only listed actions open; the page reads nothing from the address.
- Used by the brain-setup morning brief: the upgrade line (`brain-update`, shared rules 1.7.70), and the buttons
  "Work on my Asana tasks" (`asana`) and "Talk through my brief" (`brief`) (Roman Bediner, 2026-12-13).
