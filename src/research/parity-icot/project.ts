import type { ResearchProject } from '@/src/types.ts';
import image from './figure.webp?url';

export default {
  title: "Transformers Provably Solve Parity by Internalizing Chain-of-Thought",
  abstract: "Implicit chain-of-thought trains a model to reason without emitting intermediate tokens by removing them gradually during training. For a one-layer multi-head transformer, we prove that removing one token at a time lets ordinary gradient descent solve parity with polynomially many samples and updates, as each newly missing bit recruits a new attention head, whereas training on final answers alone leaves high prediction error.",
  date: "2026-09-18",
  venue: "ICLR 2027",
  media: { image },
  tags: ["Learning Theory", "Transformers", "Chain-of-Thought"],
  links: [
    { label: "OpenReview", url: "https://openreview.net/forum?id=rSqD3QKNzo" }
  ]
} satisfies ResearchProject;
