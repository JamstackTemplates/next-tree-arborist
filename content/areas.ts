/**
 * Service area neighborhoods pinned on the Forest Park topographic map and published in LocalBusiness JSON-LD.
 * mapX and mapY are percentages (0–100) matching the topo map SVG coordinate grid.
 */
export interface ServiceArea {
  /** Stable URL-safe unique identifier. */
  id: string;
  /** Neighborhood or district display name. */
  name: string;
  /** Horizontal position (0–100) on the topo map. */
  mapX: number;
  /** Vertical position (0–100) on the topo map. */
  mapY: number;
}

export const areas: readonly ServiceArea[] = [
  { id: 'st-johns', name: 'St. Johns', mapX: 38, mapY: 12 },
  { id: 'cathedral-park', name: 'Cathedral Park', mapX: 56, mapY: 31 },
  { id: 'linnton', name: 'Linnton', mapX: 20, mapY: 26 },
  { id: 'forest-park', name: 'Forest Park edge', mapX: 26, mapY: 49 },
  { id: 'northwest-heights', name: 'Northwest Heights', mapX: 20, mapY: 68 },
  { id: 'nob-hill', name: 'Nob Hill', mapX: 60, mapY: 71 },
  { id: 'kenton', name: 'Kenton', mapX: 80, mapY: 22 },
  { id: 'arbor-lodge', name: 'Arbor Lodge', mapX: 78, mapY: 47 },
  { id: 'sylvan', name: 'Sylvan Highlands', mapX: 38, mapY: 86 },
];
