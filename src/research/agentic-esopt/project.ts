import type { ResearchProject } from '@/src/types.ts';
import image from './figure.webp?url';

export default {
  title: "Agentic ESOpt: Fine-Tuning Long-Horizon LLM Agents with Minimal GPU Memory Requirements",
  abstract: "Agentic ESOpt fine-tunes long-horizon LLM agents with evolution strategies instead of backpropagation, using only inference-level GPU memory and avoiding turn-level credit assignment. It outperforms the strongest agentic RL baseline by 13.19 percentage points in its longest-horizon Sudoku experiment, improves on Agentic GRPO for multi-turn tool use, and enables full-parameter fine-tuning of Qwen3-30B-A3B on four 80GB GPUs.",
  date: "2026-08-18",
  venue: "ICLR 2027",
  media: { image },
  tags: ["LLM Agents", "Evolution Strategies", "Efficient Fine-Tuning"],
  links: [
    { label: "OpenReview", url: "https://openreview.net/forum?id=LfIpbuIKLb" },
    { label: "arXiv", url: "https://arxiv.org/abs/2608.17310" },
    { label: "GitHub", url: "https://github.com/zz1358m/Agentic-ESOpt" }
  ]
} satisfies ResearchProject;
