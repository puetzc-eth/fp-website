export type ProjectPhoto = {
  src: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  thumbnail?: string;
  thumbnailFit?: 'cover' | 'contain';
  cover?: string;
  gallery: ProjectPhoto[];
};

// Images live in public/projects/<id>/. Texts are in messages/<locale>.json under projects.items.<id>.
export const projects: Project[] = [
  {
    id: 'sports-factory',
    thumbnail: '/projects/sports-factory/thumb.jpg',
    cover: '/projects/sports-factory/hero.jpg',
    gallery: [
      { src: '/projects/sports-factory/01.jpg', width: 2400, height: 1809 },
      { src: '/projects/sports-factory/02.jpg', width: 2400, height: 1385 },
      { src: '/projects/sports-factory/03.jpg', width: 1514, height: 1875 },
      { src: '/projects/sports-factory/04.jpg', width: 2400, height: 696 },
      { src: '/projects/sports-factory/05.jpg', width: 2050, height: 850 },
      { src: '/projects/sports-factory/06.jpg', width: 2400, height: 665 },
      { src: '/projects/sports-factory/07.jpg', width: 2000, height: 875 },
      { src: '/projects/sports-factory/08.jpg', width: 2400, height: 1018 },
      { src: '/projects/sports-factory/09.jpg', width: 1700, height: 1200 },
      { src: '/projects/sports-factory/10.jpg', width: 1526, height: 1876 },
      { src: '/projects/sports-factory/11.jpg', width: 1615, height: 883 },
      { src: '/projects/sports-factory/12.jpg', width: 1607, height: 883 },
      { src: '/projects/sports-factory/13.jpg', width: 1531, height: 1875 },
      { src: '/projects/sports-factory/14.jpg', width: 1672, height: 883 },
      { src: '/projects/sports-factory/15.jpg', width: 1607, height: 879 }
    ]
  },
  {
    id: 'die-perfekte-schwelle',
    thumbnail: '/projects/die-perfekte-schwelle/thumb.jpg',
    cover: '/projects/die-perfekte-schwelle/hero.jpg',
    gallery: [
      { src: '/projects/die-perfekte-schwelle/01.jpg', width: 2400, height: 1809 },
      { src: '/projects/die-perfekte-schwelle/02.jpg', width: 2400, height: 1036 },
      { src: '/projects/die-perfekte-schwelle/03.jpg', width: 2400, height: 1694 },
      { src: '/projects/die-perfekte-schwelle/04.jpg', width: 1550, height: 1900 },
      { src: '/projects/die-perfekte-schwelle/05.jpg', width: 1700, height: 900 },
      { src: '/projects/die-perfekte-schwelle/06.jpg', width: 2025, height: 1900 },
      { src: '/projects/die-perfekte-schwelle/07.jpg', width: 1536, height: 1867 },
      { src: '/projects/die-perfekte-schwelle/08.jpg', width: 1616, height: 883 },
      { src: '/projects/die-perfekte-schwelle/09.jpg', width: 1615, height: 883 }
    ]
  },
  {
    id: 'freiraum',
    thumbnail: '/projects/freiraum/thumb.jpg',
    thumbnailFit: 'contain',
    cover: '/projects/freiraum/hero.jpg',
    gallery: [
      { src: '/projects/freiraum/01.jpg', width: 1755, height: 1867 },
      { src: '/projects/freiraum/02.jpg', width: 1300, height: 1900 },
      { src: '/projects/freiraum/03.jpg', width: 1800, height: 1050 },
      { src: '/projects/freiraum/04.jpg', width: 1000, height: 1875 },
      { src: '/projects/freiraum/05.jpg', width: 1500, height: 1500 },
      { src: '/projects/freiraum/06.jpg', width: 1475, height: 1500 },
      { src: '/projects/freiraum/07.jpg', width: 1325, height: 1800 },
      { src: '/projects/freiraum/08.jpg', width: 1300, height: 1800 },
      { src: '/projects/freiraum/09.jpg', width: 1535, height: 1875 },
      { src: '/projects/freiraum/10.jpg', width: 1535, height: 1876 },
      { src: '/projects/freiraum/11.jpg', width: 1621, height: 883 }
    ]
  },
  { id: 'freier-entwurf', gallery: [] },
  { id: 'holzbau', gallery: [] }
];

export const associatedProjects = ['034', '047', '049', '050'] as const;

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}
