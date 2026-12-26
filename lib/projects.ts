export type ProjectPhoto = {
  src: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  cover?: string;
  gallery: ProjectPhoto[];
};

// Images live in public/projects/<id>/. Texts are in messages/<locale>.json under projects.items.<id>.
export const projects: Project[] = [
  {
    id: 'sports-factory',
    cover: '/projects/sports-factory/cover.jpg',
    gallery: [
      { src: '/projects/sports-factory/01.jpg', width: 2000, height: 1507 },
      { src: '/projects/sports-factory/02.jpg', width: 1672, height: 883 },
      { src: '/projects/sports-factory/03.jpg', width: 1514, height: 1875 },
      { src: '/projects/sports-factory/04.jpg', width: 1607, height: 883 },
      { src: '/projects/sports-factory/05.jpg', width: 1607, height: 879 },
      { src: '/projects/sports-factory/06.jpg', width: 1526, height: 1876 }
    ]
  },
  {
    id: 'die-perfekte-schwelle',
    cover: '/projects/die-perfekte-schwelle/cover.jpg',
    gallery: [
      { src: '/projects/die-perfekte-schwelle/01.jpg', width: 2000, height: 1507 },
      { src: '/projects/die-perfekte-schwelle/02.jpg', width: 2000, height: 1412 },
      { src: '/projects/die-perfekte-schwelle/03.jpg', width: 1536, height: 1867 },
      { src: '/projects/die-perfekte-schwelle/04.jpg', width: 1615, height: 883 },
      { src: '/projects/die-perfekte-schwelle/05.jpg', width: 1616, height: 883 }
    ]
  },
  {
    id: 'freiraum',
    cover: '/projects/freiraum/cover.jpg',
    gallery: [
      { src: '/projects/freiraum/01.jpg', width: 1755, height: 1867 },
      { src: '/projects/freiraum/02.jpg', width: 1535, height: 1875 },
      { src: '/projects/freiraum/03.jpg', width: 2000, height: 1951 },
      { src: '/projects/freiraum/04.jpg', width: 1535, height: 1876 },
      { src: '/projects/freiraum/05.jpg', width: 1621, height: 883 }
    ]
  },
  { id: 'freier-entwurf', gallery: [] },
  { id: 'holzbau', gallery: [] }
];

export const associatedProjects = ['034', '047', '049', '050'] as const;

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}
