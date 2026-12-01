import type { Research, ResearchProject } from '../types.ts';

const projects = import.meta.glob<ResearchProject>('./*/project.ts', {
  eager: true,
  import: 'default'
});

function isPublicationDate(date: string) {
  const time = Date.parse(date);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === date;
}

export const RESEARCH: Research[] = Object.entries(projects)
  .map(([path, project]) => ({
    ...project,
    id: path.split('/')[1],
    date: isPublicationDate(project.date) ? project.date : undefined
  }))
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '') || a.id.localeCompare(b.id));
