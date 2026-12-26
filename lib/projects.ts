export type Project = {
  id: string;
  location: string;
  period: string;
  cover?: string;
  gallery: string[];
};

// Images go into public/projects/<id>/ and are referenced as '/projects/<id>/<file>'.
export const projects: Project[] = [
  { id: 'vita-tuebingen', location: 'Tübingen', period: '2025', gallery: [] },
  { id: 'berufsschule-rottenburg', location: 'Rottenburg', period: '2025', gallery: [] },
  { id: 'wohnhaus-stuttgart', location: 'Stuttgart', period: '2024', gallery: [] },
  { id: 'kulturzentrum-aachen', location: 'Aachen', period: '2024', gallery: [] },
  { id: 'bibliothek-karlsruhe', location: 'Karlsruhe', period: '2023', gallery: [] },
  { id: 'museum-koeln', location: 'Köln', period: '2023', gallery: [] }
];

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}
