import type { ResearchProject } from '@/src/types.ts';
import image from './figure.webp?url';

export default {
  title: "Rational Clarification by Assistive Agents via Value-of-Information Reasoning",
  abstract: "When a user's request is ambiguous, should an assistant ask or act? REVOIR maintains a belief over the user's intent and decides by reasoning about the value of information of a question: the expected improvement in task reward from the answer, weighed against the costs of asking and acting. On ambiguous question answering and household task planning, it succeeds more often with fewer questions than prompting, fine-tuning, or information-gain baselines, without any training.",
  date: "2026-09-29",
  venue: "ICLR 2027",
  media: { image },
  tags: ["Assistive Agents", "Value of Information", "Cooperative AI"],
  links: [
    { label: "OpenReview", url: "https://openreview.net/forum?id=KjsCl9HgWS" },
    { label: "arXiv", url: "https://arxiv.org/abs/2609.37588" }
  ]
} satisfies ResearchProject;
