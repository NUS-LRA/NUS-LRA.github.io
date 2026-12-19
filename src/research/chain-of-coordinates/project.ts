import type { ResearchProject } from '@/src/types.ts';
import image from './figure.webp?url';

export default {
  title: "Visual Reasoning with Chain-of-Coordinates",
  abstract: "Chain-of-Coordinates (CoC) lets vision-language models reason by autoregressively generating sequences of image coordinates. We analyze its representability, learnability, and advantage over direct answering on connectivity problems, and train it with two-stage RL using a Fréchet-based geometric reward. Across six tasks, CoC improves curve tracing and consistently outperforms direct-answer training on reasoning tasks, with further gains from RL.",
  date: "2026-09-18",
  venue: "ICLR 2027",
  media: { image },
  tags: ["Vision-Language Models", "Visual Reasoning", "Chain-of-Thought"],
  links: [
    { label: "OpenReview", url: "https://openreview.net/forum?id=fEtkAPkvSO" }
  ]
} satisfies ResearchProject;
