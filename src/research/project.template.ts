// Copy this file to src/research/my-project/project.ts.
// Uncomment a media import after adding the matching file beside project.ts.
import type { ResearchProject } from '@/src/types.ts';
// import image from './cover.webp?url';
// import video from './demo.mp4?url';

export default {
  title: "Your paper or project title",
  abstract: "Summarize the problem, your approach, and the main result.",
  date: "2026-01-01",
  // venue: "Conference or preprint",
  // tags: ["Topic"],
  // media: { image },
  // media: { video },
  // links: [{ label: "Project page", url: "https://example.com/" }]
} satisfies ResearchProject;
