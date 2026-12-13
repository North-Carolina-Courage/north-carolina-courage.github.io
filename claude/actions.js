// One-click Claude desktop links for NC Courage staff (team.nccourage.com/claude/<action>/).
// Add a new link: add one line here, then copy any action folder and change its data-action.
// Only actions listed here can open. The page never takes text from the address, so no one
// can make a Club link that types something else into someone's Claude.
window.CLAUDE_ACTIONS = {
  "brain-update": { title: "Update your brain", prompt: "brain skill update" },
  "asana": { title: "Work on Asana in Claude Code", prompt: "Use the brain-setup skill to work on my Asana tasks with my brain's Asana job (asana.md, live commands). Start from the Asana section of today's morning brief (Claude/Briefs/Latest Morning Brief.md in my OneDrive): its overdue and due this week tasks with the Suggested change under each, in that order, so we work on exactly what the brief showed me. Go through them with me one at a time here in Claude, not in Asana, and change nothing in Asana without my yes. If the brief is missing or older than today, say so and use my newest Asana run records instead." },
  "brief": { title: "Talk through my brief", prompt: "Walk me through today's morning brief: read Claude/Briefs/Latest Morning Brief.md in my OneDrive and go through what needs me today, one item at a time. Don't rebuild the brief or gather my email again." }
};
