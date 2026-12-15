/**
 * Central catalog of interactive qcepta modules.
 * Add new modules here to automatically list them on the home hub.
 */
export const MODULES = [
  {
    id: 'direction-cosines',
    title: 'Direction Cosines & Ratios',
    subject: 'Mathematics',
    category: '3D Geometry',
    problemCount: 8,
    description:
      'Interactive 3D scenes for cube diagonals, simultaneous (l, m, n) equations, and 3D triangle geometry with step-by-step proofs.',
    tags: ['Cube Diagonals', 'Angle Proofs', '3D Triangles'],
    path: './maths/direction-cosines/',
    preview: 'cube-ray'
  },
  {
    id: 'vectors-3d',
    title: '3D Vectors',
    subject: 'Mathematics',
    category: 'Vectors',
    problemCount: 6,
    description:
      'Visualize dot product projections, cross product normals, parallelogram areas, and parallelepiped volumes in 3D.',
    tags: ['Dot Product', 'Cross Product', 'Triple Product'],
    path: './maths/vectors-3d/',
    preview: 'vectors-3d'
  }
];
