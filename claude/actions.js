// One-click Claude desktop links for NC Courage staff (team.nccourage.com/claude/<action>/).
// Add a new link: add one line here, then copy any action folder and change its data-action.
// Only actions listed here can open. The page never takes text from the address, so no one
// can make a Club link that types something else into someone's Claude.
window.CLAUDE_ACTIONS = {
  "brain-update": { title: "Update your brain", prompt: "brain skill update" },
  "asana": { title: "Work on my Asana tasks", prompt: "Work on my Asana tasks: show me what is overdue and what is due this week, then go through them with me one at a time. Change nothing in Asana without my yes." },
  "brief": { title: "Talk through my brief", prompt: "Walk me through today's morning brief: read Claude/Briefs/Latest Morning Brief.md in my OneDrive and go through what needs me today, one item at a time. Don't rebuild the brief or gather my email again." }
};
