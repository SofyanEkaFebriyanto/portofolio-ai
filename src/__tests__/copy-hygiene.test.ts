import { describe, expect, it } from 'vitest';
import { CAPABILITY_PILLARS, DOMAIN_COUNTS, PROJECTS } from '../data/projects';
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
  it('contains exactly 8 verified projects matching domain totals', () => {
    expect(PROJECTS).toHaveLength(8);
    expect(DOMAIN_COUNTS.all).toBe(8);
    expect(DOMAIN_COUNTS.agents).toBe(3);
    expect(DOMAIN_COUNTS['voice-media']).toBe(2);
    expect(DOMAIN_COUNTS['ml-infra']).toBe(3);
    expect(DOMAIN_COUNTS.agents + DOMAIN_COUNTS['voice-media'] + DOMAIN_COUNTS['ml-infra']).toBe(8);
  });

  it('has zero em dashes and zero banned AI buzzwords across all bilingual strings', () => {
    const entries = [
      ...collectStrings(PROJECTS, 'PROJECTS'),
      ...collectStrings(CAPABILITY_PILLARS, 'CAPABILITY_PILLARS'),
      ...collectStrings(UI_COPY, 'UI_COPY'),
    ];

    for (const { path, text } of entries) {
      expect(text, `Em dash found at ${path}`).not.toContain('—');
      const lower = text.toLowerCase();
      for (const word of BANNED_BUZZWORDS) {
        expect(lower, `Banned buzzword "${word}" found at ${path}`).not.toContain(word);
      }
    }
  });

  it('has valid architecture graph node references and 3 decisions per project', () => {
    for (const project of PROJECTS) {
      const nodeIds = new Set(project.graph.nodes.map((n) => n.id));
      expect(project.decisions.en).toHaveLength(3);
      expect(project.decisions.id).toHaveLength(3);
      for (const edge of project.graph.edges) {
        expect(nodeIds.has(edge.from), `${project.slug} missing source node ${edge.from}`).toBe(true);
        expect(nodeIds.has(edge.to), `${project.slug} missing target node ${edge.to}`).toBe(true);
      }
    }
  });

  it('frames Noirskala fork honestly and marks local-only prototypes accurately', () => {
    const noirskala = PROJECTS.find((p) => p.slug === 'noirskala');
    expect(noirskala?.status).toBe('fork-localization');
    expect(noirskala?.roleNote.en).toContain('ARTEX');
    expect(noirskala?.roleNote.id).toContain('ARTEX');

    const localSlugs = PROJECTS.filter((p) => p.isLocalOnly).map((p) => p.slug);
    expect(localSlugs).toEqual(['trading-ai', 'collab-ollama']);
    for (const project of PROJECTS.filter((p) => p.isLocalOnly)) {
      expect(project.links).toHaveLength(0);
    }
  });

  it('maintains identical top-level and nested key parity between EN and ID UI copy', () => {
    const enKeys = collectStrings(UI_COPY.en).map((entry) => entry.path).sort();
    const idKeys = collectStrings(UI_COPY.id).map((entry) => entry.path).sort();
    expect(enKeys).toEqual(idKeys);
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
      for (const slug of pillar.projectSlugs) {
        expect(
          validSlugs.has(slug),
          `Capability pillar "${pillar.id}" references unknown project slug "${slug}"`
        ).toBe(true);
      }
    }
  });
});
