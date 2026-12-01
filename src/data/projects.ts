import type { Project } from "../types";

/**
 * Editable sample projects.
 * Replace titles, descriptions, tools, and optional `href` values with your own work.
 * Cards without an `href` intentionally render no external link.
 */
export const projects: Project[] = [
  {
    id: "biology-sample",
    index: "01",
    title: "Visology",
    description: "A Project that help visualize Molecular Stuctures ",
    category: "BIOLOGY / SCIENCE",
    tools: ["Research", "Data", "Visualization"],
    visual: "molecule",
    isPlaceholder: true,
  },
  {
    id: "gaming-sample",
    index: "02",
    title: "Gamerent",
    description:
      "A placeholder for a game concept, interactive experiment, or community project.",
    category: "GAMING / INTERACTIVE",
    tools: [],
    visual: "hud",
    isPlaceholder: true,
  },
  {
    id: "creative-sample",
    index: "03",
    title: "Personal Website",
    description: "Portfolio",
    category: "PERSONAL / CREATIVE",
    tools: ["Design", "Motion", "Curiosity"],
    visual: "wave",
    isPlaceholder: true,
  },
];
