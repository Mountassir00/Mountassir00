import type { ExperienceDefinition } from '@sdk';
import { wrap } from '../thumbs';

/* Thumbnail: a grid of department tiles, three tones for the three stages. */
const TONES = ['#13915f', '#2e6fe0', '#c9c9d1'];
const THUMB = wrap(
  `<rect x="8" y="10" width="304" height="160" rx="12" fill="#ffffff" stroke="#e2e2e7"/>` +
    `<rect x="18" y="20" width="90" height="7" rx="3.5" fill="#0f0f12"/>` +
    Array.from({ length: 32 }, (_, i) => {
      const x = 18 + (i % 8) * 36, y = 36 + Math.floor(i / 8) * 32;
      const t = [1, 8, 14, 22, 25].includes(i) ? 0 : [0, 2, 3, 4, 7, 9, 10, 15, 20, 30, 31].includes(i) ? 1 : 2;
      return `<rect x="${x}" y="${y}" width="30" height="26" rx="5" fill="#f4f4f6"/><rect x="${x + 4}" y="${y + 5}" width="14" height="3.5" rx="1.7" fill="#3f3f46"/><circle cx="${x + 22}" cy="${y + 19}" r="3.2" fill="${TONES[t]}"/>`;
    }).join(''),
);

export const definitions: ExperienceDefinition[] = [
  {
    manifest: {
      id: 'departements',
      name: 'Départements',
      description: 'Les 32 départements de MOUNTASSIR ONE : mission, maturité vérifiée, ce qui fonctionne réellement et dépendances.',
      version: '0.1.0',
      thumbnail: THUMB,
      family: 'dashboard',
      renderer: 'dom',
      status: 'prototype',
      graphics: [
        { type: 'boolean', key: 'showEmpty', label: 'Afficher les départements vides (M0)', default: true, group: 'Contenu' },
      ],
      components: ['StatusPill'],
      layout: { kind: 'grid', zoomPan: false, minimap: false, minWidth: 320 },
      accessibility: { keyboard: true, screenReaderSummary: true, reducedMotion: 'full', contrast: 'AA' },
      dependencies: { sdk: '^1.0.0', libraries: [] },
      performance: { cost: 'low', maxNodes: 400, targetFps: 0, animated: false },
      devices: { desktop: 'full', tablet: 'full', mobile: 'full' },
      createdAt: '2026-12-14',
    },
    load: () => import('./Departements'),
  },
];
