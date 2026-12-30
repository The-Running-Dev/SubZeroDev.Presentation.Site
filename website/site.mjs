// One entry per site. Every statement comes from the named repository's source on 2026-12-30.
const gh = (r) => `https://github.com/The-Running-Dev/SubZeroDev.${r}`;

export const site = { name: "presentation", title: "Presentation", projects: "Presentation", group: "Developer Tools",
  card: "Not built yet.",
  headline: "Not Built Yet",
  intro: "The repository holds a name and nothing else.",
  picture: (h) => h.flow(["A name", "Not built yet"], "Where it stands"),
  overview: (h) => h.p("For slides from deck data, see UI Presentation, which is a separate project."),
  docs: (h) => h.p("There is nothing to document yet.") };
