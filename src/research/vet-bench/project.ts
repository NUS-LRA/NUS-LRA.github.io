import type { ResearchProject } from '@/src/types.ts';
import video from './cover.mp4?url';

export default {
  title: "Can Vision-Language Models Solve the Shell Game?",
  abstract: "The Visual Entity Tracking Benchmark (VET-Bench) is a synthetic diagnostic benchmark that simulates the classic shell game using visually indistinguishable objects, isolating an agent's ability to track object identity through occlusion and motion. State-of-the-art vision-language models perform at close to random chance on this task, revealing a fundamental gap in visual reasoning. Our proposed Molmo2-SGCoT, which couples structured grounding with chain-of-thought reasoning, achieves over 90% accuracy.",
  date: "2026-03-09",
  venue: "EMNLP 2026",
  media: { video },
  tags: ["Vision-Language Models", "Visual Reasoning", "Benchmark"],
  links: [
    { label: "Project page", url: "https://vetbench.github.io/", logo: "research/logos/vet-bench.svg" },
    { label: "arXiv", url: "https://arxiv.org/abs/2603.08436" },
    { label: "GitHub", url: "https://github.com/liutiedong/shellgame" },
    { label: "Dataset", url: "https://huggingface.co/datasets/tiedong/vetbench" },
    { label: "Model", url: "https://huggingface.co/tiedong/Molmo2-SGCoT" },
    { label: "Demo", url: "https://huggingface.co/spaces/tiedong/Molmo2-SGCoT-Demo" }
  ]
} satisfies ResearchProject;
