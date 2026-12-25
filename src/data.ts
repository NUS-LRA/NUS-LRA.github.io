import type { Member } from './types.ts';

export const LAB_INFO = {
  name: "Learning and Reasoning Agent Group",
  abbreviation: "LRA",
  department: "School of Computing",
  institution: "National University of Singapore",
  location: "School of Computing, National University of Singapore, 13 Computing Drive, Singapore 117417, Republic of Singapore",
  office: "COM3 02-28",
  email: "dcsleews@nus.edu.sg",
  phone: "+65 6516 4526",
  fax: "+65 6779 4580",
  pi: "Prof. LEE Wee Sun",
  tagline: "We build agents that learn from experience and reason to make robust decisions.",
  aboutText: "we study how agents learn from data and reason about the world to act effectively. We develop the foundations and algorithms that enable intelligent systems to learn, reason, and make robust decisions in complex environments."
};

export const MEMBERS: Member[] = [
  {
    id: "lee-wee-sun",
    name: "LEE Wee Sun",
    role: "faculty",
    title: "Professor · Principal Investigator",
    avatar: "https://www.comp.nus.edu.sg/~leews/leews.jpg",
    email: "dcsleews@nus.edu.sg",
    website: "https://www.comp.nus.edu.sg/cs/people/leews/",
    googleScholar: "https://scholar.google.com.sg/citations?hl=en&user=8PCrLgwAAAAJ",
    researchInterests: ["Machine Learning", "Planning Under Uncertainty"]
  },
  {
    id: "fu-guoji",
    name: "Fu Guoji",
    role: "phd",
    title: "PhD Student",
    email: "guoji.fu@u.nus.edu",
    googleScholar: "https://scholar.google.com/citations?hl=zh-CN&user=a8CLpC0AAAAJ&view_op=list_works&sortby=pubdate",
    bio: "My research aims to understand the fundamental principles of learning, generation, and adaptation in modern AI models, and to translate these insights into principled and effective learning algorithms.",
    researchInterests: ["Machine Learning", "Generative Modeling and Sampling", "In-Context Learning"]
  },
  {
    id: "kang-liwei",
    name: "Kang Liwei",
    role: "phd",
    title: "PhD Student",
    avatar: "people/kang-liwei.jpg",
    email: "liwei.kang@u.nus.edu",
    bio: "Liwei works on understanding and improving reasoning in large language models."
  },
  {
    id: "liu-tiedong",
    name: "Liu Tiedong",
    role: "phd",
    title: "PhD Student",
    avatar: "https://knmnyn.github.io/cs3244-2210/images/tiedong.jpg",
    email: "tiedong.liu@u.nus.edu",
    github: "liutiedong"
  },
  {
    id: "liu-wei",
    name: "Liu Wei",
    role: "postdoc",
    email: "weiliu87@nus.edu.sg",
    title: "Postdoctoral Research Fellow",
    bio: "I study the reliability of AI models",
    avatar: "https://github.com/WeiLiu876/WeiLiu876.github.io/blob/main/images/dengjizhao2.png",
    website: "https://weiliu876.github.io/",
    researchInterests: ["LLMs", "Reliability"]
  },
  {
    id: "ma-jianfei",
    name: "Ma Jianfei",
    role: "phd",
    title: "PhD Student",
    avatar: "https://magifeeney.github.io/photos/forestview-square.png",
    email: "feeneymagi@gmail.com",
    website: "https://magifeeney.github.io",
    github: "MagiFeeney",
    bio: "Jianfei works on sample-efficient and scalable systems that learn from experience.",
    researchInterests: ['Reinforcement Learning', 'World Models', 'Intrinsic Motivation'],
  },
  {
    id: "meng-ziqiao",
    name: "Meng Ziqiao",
    role: "postdoc",
    title: "Postdoctoral Research Fellow",
    email: "zq-meng@nus.edu.sg",
    googleScholar: "https://scholar.google.com/citations?user=NY3OA7sAAAAJ&hl=en",
    bio: "I mainly study generative models and geometric deep learning for materials, chemistry, and 3D.",
    researchInterests: ["Generative Models", "Geometric Deep Learning", "AI for Materials and Chemistry"]
  },
  {
    id: "nguyen-hien-tuan-duy",
    name: "T. Duy Nguyen-Hien",
    role: "phd",
    title: "PhD Student",
    email: "duynht@u.nus.edu",
    avatar: "https://duynht.github.io/images/portrait.jpg",
    website: "https://duynht.github.io",
    github: "duynht",
    bio: "Duy studies uncertainty and calibration towards building safe and reliable cooperative AI that can integrate into human societies.",
    researchInterests: ["Uncertainty", "Calibration", "Multi-agent Systems", "AI Safety and Alignment"]
  },
  {
    id: "qi-penghui",
    name: "Qi Penghui",
    role: "phd",
    title: "PhD Student",
    email: "qiph@sea.com"
  },
  {
    id: "tan-chee-heng",
    name: "Tan Chee Heng",
    role: "phd",
    title: "PhD Student",
    email: "e0764286@u.nus.edu"
  },
  {
    id: "quanpham",
    name: "Quan Pham",
    role: "phd",
    title: "PhD Student",
    avatar: "https://ngocquan.com/images/profile.jpg",
    email: "quanpham@u.nus.edu",
    website: "https://quanphamnus.github.io",
    github: "quanphamnus",
    bio: "I study Self-Evolving Agents and Reinforcement Learning.",
    researchInterests: ["Self-Evolving Agents", "Large Language Models", "Reinforcement Learning"]
  },
  {
    id: "dixant-mittal",
    name: "Dixant Mittal",
    role: "alumni",
    title: "Alumni",
    website: "https://www.dixantmittal.com/"
  },
  {
    id: "dong-yanfei",
    name: "Dong Yanfei",
    role: "alumni",
    title: "Alumni",
    website: "https://www.linkedin.com/in/yanfei-d-47431a89/"
  },
  {
    id: "goh-yong-liang",
    name: "Goh Yong Liang",
    role: "alumni",
    title: "Alumni",
    website:"https://www.linkedin.com/in/goh-yong-liang-9715bb106/"
  },
  {
    id: "liu-zichen",
    name: "Liu Zichen",
    role: "alumni",
    title: "Alumni",
    website: "https://lkevinzc.github.io/"
  },
  {
    id: "mohammed-haroon-dupty",
    name: "Mohammed Haroon Dupty",
    role: "alumni",
    title: "Alumni",
    website: "https://dmharoon.github.io/"
  },
  {
    id: "zhao-zirui",
    name: "Zhao Zirui",
    role: "alumni",
    title: "Alumni",
    website: "https://1989ryan.github.io/"
  }
];
