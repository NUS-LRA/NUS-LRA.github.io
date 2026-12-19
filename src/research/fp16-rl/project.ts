import type { ResearchProject } from '@/src/types.ts';
import image from './figure.webp?url';

export default {
  title: "Defeating the Training-Inference Mismatch via FP16",
  abstract: "RL fine-tuning of LLMs is often unstable because the training and inference engines compute slightly different policies. We trace much of this mismatch to BF16 rounding error and show that simply switching to FP16, a few lines of code, substantially reduces it, yielding more stable optimization, faster convergence, and stronger results across tasks, algorithms, and frameworks.",
  date: "2025-10-30",
  venue: "ICLR 2027",
  media: { image },
  tags: ["Reinforcement Learning", "Large Language Models", "Numerical Precision"],
  links: [
    { label: "OpenReview", url: "https://openreview.net/forum?id=VCa6ExL3Zg" },
    { label: "arXiv", url: "https://arxiv.org/abs/2510.26788" },
    { label: "GitHub", url: "https://github.com/sail-sg/Precision-RL" }
  ]
} satisfies ResearchProject;
