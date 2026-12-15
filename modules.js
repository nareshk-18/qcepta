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
  }
];
