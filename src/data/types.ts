export type Locale = 'en' | 'id';

export type ProjectDomain = 'hub' | 'controlled';
export type DomainKey = 'all' | ProjectDomain;

export type ProjectStatus = 'live' | 'active' | 'fork-adaptation';

export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, readonly string[]>;

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  col: number;
  row: number;
  tone?: 'gold' | 'ok' | 'info' | 'default';
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  bidirectional?: boolean;
}

export interface ArchitectureGraph {
  cols: number;
  rows: number;
  nodes: readonly ArchitectureNode[];
  edges: readonly ArchitectureEdge[];
}

export interface ProjectLink {
  label: LocalizedText;
  url: string;
  kind: 'live' | 'github';
}

export interface ProjectDossier {
  index: string;
  slug: string;
  name: string;
  domain: ProjectDomain;
  status: ProjectStatus;
  isLocalOnly: boolean;
  controlledByNoirApp: boolean;
  roleNote: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  coreComponents: LocalizedList;
  decisions: LocalizedList;
  strengths: LocalizedList;
  limitations: LocalizedList;
  stack: readonly string[];
  links: readonly ProjectLink[];
  graph: ArchitectureGraph;
}

export interface CapabilityPillar {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  projectSlugs: readonly string[];
}

export interface EcosystemTradeoff {
  strengths: LocalizedList;
  limitations: LocalizedList;
}

export interface UiCopy {
  metaTitle: string;
  skipToMain: string;
  navAriaLabel: string;
  langSwitchAriaLabel: string;
  navSystems: string;
  navArchitecture: string;
  navCapabilities: string;
  navContact: string;
  menuLabel: string;
  closeMenuLabel: string;
  availabilityShort: string;
  availabilityFull: string;
  heroTitle: string;
  heroRole: string;
  heroSummary: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  topologyTitle: string;
  topologyHint: string;
  topologyHubLabel: string;
  topologyHubSublabel: string;
  topologyObsidianLabel: string;
  topologyLanLabel: string;
  invalidHashTitle: string;
  invalidHashBodyPrefix: string;
  invalidHashReset: string;
  dismissLabel: string;
  spotlightTitle: string;
  spotlightSubtitle: string;
  spotlightComponentsLabel: string;
  spotlightRoutingLabel: string;
  spotlightLanLabel: string;
  spotlightLanDetail: string;
  spotlightInfraTag: string;
  controlledBadgeLabel: string;
  openLiveOffice: string;
  inspectDossier: string;
  ledgerTitle: string;
  ledgerSubtitle: string;
  domainLabels: Record<DomainKey, string>;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearchLabel: string;
  countPrefix: string;
  countMiddle: string;
  countSuffix: string;
  emptyStatePrefix: string;
  emptyStateMiddle: string;
  resetFiltersLabel: string;
  statusLabels: Record<ProjectStatus, string>;
  capabilitiesTitle: string;
  capabilitiesSubtitle: string;
  capabilitiesProofLabel: string;
  ecosystemTradeoffsTitle: string;
  ecosystemTradeoffsSubtitle: string;
  strengthsLabel: string;
  limitationsLabel: string;
  drawerPrev: string;
  drawerNext: string;
  drawerCopyLink: string;
  drawerLinkCopied: string;
  drawerLinkCopyError: string;
  drawerClose: string;
  drawerRoleLabel: string;
  drawerComponentsLabel: string;
  drawerProblemLabel: string;
  drawerSolutionLabel: string;
  drawerArchitectureLabel: string;
  architectureDiagramLabel: string;
  drawerDecisionsLabel: string;
  drawerTradeoffsLabel: string;
  drawerStackLabel: string;
  drawerLinksLabel: string;
  drawerLocalOnlyNotice: string;
  footerTitle: string;
  footerBody: string;
  footerPrimaryCta: string;
  footerLinks: {
    github: string;
    website: string;
    kantor: string;
    instagram: string;
  };
  footerHallmark: string;
  footerOwnerNote: string;
}
