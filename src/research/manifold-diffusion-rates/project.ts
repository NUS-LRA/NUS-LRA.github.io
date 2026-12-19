import type { ResearchProject } from '@/src/types.ts';
import image from './figure.webp?url';

export default {
  title: "Intrinsic Wasserstein Rates for Score-Based Diffusion Models on Smooth Manifolds",
  abstract: "Diffusion models learn scores in a high-dimensional ambient space, yet data often lie on low-dimensional manifolds. We prove that ambient ReLU score networks, without access to manifold coordinates, attain the intrinsic 1-Wasserstein rate with explicit polynomial dependence on the ambient dimension, and give a matching lower bound on the sample-size exponent.",
  date: "2026-05-15",
  venue: "ICLR 2027",
  media: { image },
  tags: ["Learning Theory", "Diffusion Models", "Manifold Hypothesis"],
  links: [
    { label: "OpenReview", url: "https://openreview.net/forum?id=9ZVvqVYAF6" },
    { label: "arXiv", url: "https://arxiv.org/abs/2605.15822" }
  ]
} satisfies ResearchProject;
