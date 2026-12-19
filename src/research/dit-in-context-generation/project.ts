import type { ResearchProject } from '@/src/types.ts';
import image from './figure.webp?url';

export default {
  title: "Diffusion Transformers are Provably Optimal In-context Generators",
  abstract: "A few demonstrations may be consistent with several tasks, so an in-context generator should sample from the posterior predictive distribution that reflects this uncertainty. We prove that a Diffusion Transformer pretrained across tasks learns this distribution through score estimation, using attention to aggregate the demonstrations, and, with sufficient model size, pretraining, and sampling steps, attains the minimax-optimal rate in the prompt length over a Hölder class of tasks.",
  date: "2026-10-04",
  venue: "ICLR 2027",
  media: { image },
  tags: ["Learning Theory", "Diffusion Models", "In-Context Learning"],
  links: [
    { label: "OpenReview", url: "https://openreview.net/forum?id=CSKf1yaCpE" },
    { label: "arXiv", url: "https://arxiv.org/abs/2610.05333" }
  ]
} satisfies ResearchProject;
