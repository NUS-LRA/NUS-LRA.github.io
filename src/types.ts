export interface Member {
  id: string;
  name: string;
  role: 'faculty' | 'phd' | 'postdoc' | 'ra' | 'alumni';
  title: string;
  avatar?: string;
  bio?: string;
  email?: string;
  website?: string;
  googleScholar?: string;
  github?: string;
  researchInterests?: string[];
  now?: string;
}

export interface ResearchProject {
  title: string;
  abstract: string;
  date: `${number}-${number}-${number}`;
  venue?: string;
  tags?: string[];
  media?: { image: string } | { video: string; poster?: string };
  links?: { label: string; url: `https://${string}`; logo?: string }[];
}

export interface Research extends Omit<ResearchProject, 'date'> {
  id: string;
  date?: ResearchProject['date'];
}

export interface ContactInquiry {
  name: string;
  email: string;
  affiliation: string;
  subject: string;
  message: string;
}

export interface NewsItem {
  date: `${number}-${number}-${number}`;
  title: string;
  summary?: string;
  // Folder names under src/research/. Each paper is shown with its title, figure, and links.
  research?: string[];
}
