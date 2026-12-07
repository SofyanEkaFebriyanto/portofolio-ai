import { describe, expect, it } from 'vitest';
import {
  CAPABILITY_PILLARS,
  DOMAIN_COUNTS,
  ECOSYSTEM_TRADEOFFS,
  PROJECTS,
} from '../data/projects';
import { UI_COPY } from '../data/i18n';

const BANNED_BUZZWORDS = [
  'ai-powered',
  'ai powered',
  'revolutionary',
  'seamless',
  'cutting-edge',
  'cutting edge',
  'next-generation',
  'next generation',
  'unlock',
  'elevate',
  'game-changer',
  'game changer',
  'intelligent',
  'ultimate',
  'powerful',
  'effortless',
  'robust',
  'revolusioner',
  'terdepan',
  'tanpa batas',
];

const BANNED_GENERIC_CTAS = [
  'get started',
  'learn more',
  'try now',
  'explore',
  'discover',
];

function collectStrings(value: unknown, trail = ''): Array<{ path: string; text: string }> {
  if (typeof value === 'string') {
    return [{ path: trail, text: value }];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, idx) => collectStrings(item, `${trail}[${idx}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      collectStrings(child, trail ? `${trail}.${key}` : key)
    );
  }
  return [];
}

describe('Portfolio data & antislop copy hygiene', () => {
  it('contains exactly 4 core systems matching hub and controlled domain totals', () => {
    expect(PROJECTS).toHaveLength(4);
    expect(PROJECTS.map((p) => p.slug)).toEqual([
      'noir-app',
      'kantor-ai',
      'noirstudio-content-engine',
      'noirskala',
    ]);
    expect(DOMAIN_COUNTS.all).toBe(4);
    expect(DOMAIN_COUNTS.hub).toBe(1);
    expect(DOMAIN_COUNTS.controlled).toBe(3);
    expect(DOMAIN_COUNTS.hub + DOMAIN_COUNTS.controlled).toBe(4);
  });

  it('has zero em dashes and zero banned R-16 buzzwords across all bilingual strings', () => {
    const entries = [
      ...collectStrings(PROJECTS, 'PROJECTS'),
      ...collectStrings(CAPABILITY_PILLARS, 'CAPABILITY_PILLARS'),
      ...collectStrings(ECOSYSTEM_TRADEOFFS, 'ECOSYSTEM_TRADEOFFS'),
      ...collectStrings(UI_COPY, 'UI_COPY'),
    ];

    for (const { path, text } of entries) {
      expect(text, `Em dash found at ${path}`).not.toContain('\u2014');
      const lower = text.toLowerCase();
      for (const word of BANNED_BUZZWORDS) {
        expect(lower, `Banned buzzword "${word}" found at ${path}`).not.toContain(word);
      }
    }
  });

  it('has valid orthogonal architecture graph references, 3 decisions, core components, tradeoffs, and preview metadata', () => {
    for (const project of PROJECTS) {
      const nodeMap = new Map(project.graph.nodes.map((n) => [n.id, n]));
      expect(project.decisions.en).toHaveLength(3);
      expect(project.decisions.id).toHaveLength(3);
      expect(project.coreComponents.en.length).toBeGreaterThanOrEqual(3);
      expect(project.coreComponents.id.length).toBeGreaterThanOrEqual(3);
      expect(project.strengths.en).toHaveLength(3);
      expect(project.strengths.id).toHaveLength(3);
      expect(project.limitations.en).toHaveLength(3);
      expect(project.limitations.id).toHaveLength(3);

      if (project.previewImage) {
        expect(project.previewImage.width).toBeGreaterThan(0);
        expect(project.previewImage.height).toBeGreaterThan(0);
        expect(project.previewImage.src).toMatch(/\.webp$/);
      }

      for (const edge of project.graph.edges) {
        const fromNode = nodeMap.get(edge.from);
        const toNode = nodeMap.get(edge.to);
        expect(fromNode, `${project.slug} missing source node ${edge.from}`).toBeDefined();
        expect(toNode, `${project.slug} missing target node ${edge.to}`).toBeDefined();
        if (fromNode && toNode) {
          const isOrthogonal = fromNode.row === toNode.row || fromNode.col === toNode.col;
          expect(
            isOrthogonal,
            `${project.slug} non-orthogonal edge ${edge.from}->${edge.to}`
          ).toBe(true);
        }
      }
    }
  });

  it('frames Noirskala upstream ARTEX adaptation honestly and marks controlled engines accurately', () => {
    const noirApp = PROJECTS.find((p) => p.slug === 'noir-app');
    expect(noirApp?.domain).toBe('hub');
    expect(noirApp?.controlledByNoirApp).toBe(false);
    expect(noirApp?.previewImage?.src).toBe('./assets/noir-app-live.webp');

    const controlled = PROJECTS.filter((p) => p.domain === 'controlled');
    expect(controlled).toHaveLength(3);
    for (const engine of controlled) {
      expect(engine.controlledByNoirApp).toBe(true);
    }

    const noirskala = PROJECTS.find((p) => p.slug === 'noirskala');
    expect(noirskala?.status).toBe('fork-adaptation');
    expect(noirskala?.roleNote.en).toContain('ARTEX');
    expect(noirskala?.roleNote.id).toContain('ARTEX');

    for (const project of PROJECTS) {
      expect(project.isLocalOnly).toBe(false);
      expect(project.links.length).toBeGreaterThan(0);
    }
  });

  it('defines complete bilingual ecosystem strengths and limitations', () => {
    expect(ECOSYSTEM_TRADEOFFS.strengths.en).toHaveLength(4);
    expect(ECOSYSTEM_TRADEOFFS.strengths.id).toHaveLength(4);
    expect(ECOSYSTEM_TRADEOFFS.limitations.en).toHaveLength(4);
    expect(ECOSYSTEM_TRADEOFFS.limitations.id).toHaveLength(4);
  });

  it('maintains identical top-level and nested key parity between EN and ID UI copy', () => {
    const enKeys = collectStrings(UI_COPY.en).map((entry) => entry.path).sort();
    const idKeys = collectStrings(UI_COPY.id).map((entry) => entry.path).sort();
    expect(enKeys).toEqual(idKeys);
  });

  it('centers portfolio branding on Sofyan Eka Febriyanto, preserves exact footer copyright, and localizes ID availability', () => {
    expect(UI_COPY.en.heroTitle).toBe('Sofyan Eka Febriyanto');
    expect(UI_COPY.id.heroTitle).toBe('Sofyan Eka Febriyanto');
    expect(UI_COPY.en.footerCopyright).toBe('© 2026 Sofyan Eka Febriyanto. All rights reserved.');
    expect(UI_COPY.id.footerCopyright).toBe('© 2026 Sofyan Eka Febriyanto. All rights reserved.');
    expect(UI_COPY.id.availabilityFull).toContain('Tersedia');
  });

  it('has zero banned generic CTA labels and valid capability pillar project slugs', () => {
    const ctaEntries = [
      ...collectStrings(UI_COPY, 'UI_COPY'),
      ...PROJECTS.flatMap((project) =>
        collectStrings(
          project.links.map((link) => link.label),
          `PROJECTS.${project.slug}.links`
        )
      ),
    ];

    for (const { path, text } of ctaEntries) {
      const normalized = text.trim().toLowerCase();
      expect(
        BANNED_GENERIC_CTAS.includes(normalized),
        `Banned generic CTA "${text}" found at ${path}`
      ).toBe(false);
    }

    const validSlugs = new Set(PROJECTS.map((project) => project.slug));
    for (const pillar of CAPABILITY_PILLARS) {
      expect(pillar.projectSlugs.length).toBeGreaterThan(0);
      for (const slug of pillar.projectSlugs) {
        expect(
          validSlugs.has(slug),
          `Capability pillar "${pillar.id}" references unknown project slug "${slug}"`
        ).toBe(true);
      }
    }
  });
});
