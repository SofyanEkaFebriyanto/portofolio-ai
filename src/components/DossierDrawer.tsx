import { useEffect, useRef, useState } from 'react';
import type { Locale, ProjectDossier, ProjectStatus, UiCopy } from '../data/types';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface DossierDrawerProps {
  project: ProjectDossier | null;
  allProjects: readonly ProjectDossier[];
  locale: Locale;
  copy: UiCopy;
  onClose: () => void;
  onSelectProject: (slug: string) => void;
}

function statusTone(status: ProjectStatus): 'ok' | 'info' {
  return status === 'live' || status === 'active' ? 'ok' : 'info';
}

export function DossierDrawer({
  project,
  allProjects,
  locale,
  copy,
  onClose,
  onSelectProject,
}: DossierDrawerProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const isOpen = project !== null;

  useEffect(() => {
    setCopyStatus('idle');
  }, [project?.slug]);

  useEffect(() => {
    if (!isOpen) {
      wasOpenRef.current = false;
      return;
    }

    if (!wasOpenRef.current) {
      closeBtnRef.current?.focus();
    }
    wasOpenRef.current = true;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      }
    };

    const handleTabTrap = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!panelRef.current.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('keydown', handleTabTrap);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('keydown', handleTabTrap);
    };
  }, [isOpen]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((item) => item.slug === project.slug);
  const hasNav = allProjects.length > 0 && currentIdx !== -1;
  const prevProject = hasNav
    ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
    : null;
  const nextProject = hasNav ? allProjects[(currentIdx + 1) % allProjects.length] : null;
  const tone = statusTone(project.status);

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#project/${project.slug}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setCopyStatus('copied');
        return;
      }
      setCopyStatus('error');
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <div
      className="drawer-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
      >
        <div className="drawer-header">
          <div className="drawer-nav-group">
            <button
              type="button"
              className="btn btn-ghost"
              disabled={!prevProject}
              onClick={() => prevProject && onSelectProject(prevProject.slug)}
            >
              {copy.drawerPrev}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              disabled={!nextProject}
              onClick={() => nextProject && onSelectProject(nextProject.slug)}
            >
              {copy.drawerNext}
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleCopyLink}>
              {copy.drawerCopyLink}
            </button>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="btn btn-primary"
            onClick={onClose}
          >
            {copy.drawerClose}
          </button>
        </div>

        <div className="drawer-body">
          <div aria-live="polite" aria-atomic="true">
            {copyStatus === 'copied' && (
              <p className="copy-feedback" data-tone="ok">
                {copy.drawerLinkCopied}
              </p>
            )}
            {copyStatus === 'error' && (
              <p className="copy-feedback" data-tone="info">
                {copy.drawerLinkCopyError}
              </p>
            )}
          </div>

          <div>
            <div className="drawer-meta-bar">
              <span className="plate-index">
                {project.index} / {copy.domainLabels[project.domain]}
                {project.controlledByNoirApp ? ` · ${copy.controlledBadgeLabel}` : ''}
              </span>
              <span className="status-inline" data-tone={tone}>
                <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />
                {copy.statusLabels[project.status]}
              </span>
            </div>
            <h2 id="dossier-title" className="drawer-title">
              {project.name}
            </h2>
            <p className="plate-summary" style={{ marginTop: '8px' }}>
              {project.summary[locale]}
            </p>
          </div>

          <dl className="plate-specs">
            <div className="plate-spec-row">
              <dt className="plate-spec-key">{copy.drawerRoleLabel}</dt>
              <dd className="plate-spec-val">{project.roleNote[locale]}</dd>
            </div>
            <div className="plate-spec-row">
              <dt className="plate-spec-key">{copy.drawerStackLabel}</dt>
              <dd className="plate-spec-val mono">{project.stack.join(', ')}</dd>
            </div>
          </dl>

          <div>
            <h3 className="drawer-section-label">{copy.drawerComponentsLabel}</h3>
            <ul className="drawer-components-list">
              {project.coreComponents[locale].map((component) => (
                <li key={component} className="drawer-component-item">
                  {component}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerArchitectureLabel}</h3>
            <ArchitectureDiagram
              graph={project.graph}
              title={project.name}
              diagramLabel={copy.architectureDiagramLabel}
            />
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerProblemLabel}</h3>
            <p className="plate-summary">{project.problem[locale]}</p>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerSolutionLabel}</h3>
            <p>{project.solution[locale]}</p>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerDecisionsLabel}</h3>
            <ul className="drawer-decisions">
              {project.decisions[locale].map((decision, idx) => (
                <li key={decision} className="drawer-decision-item">
                  <span className="drawer-decision-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerTradeoffsLabel}</h3>
            <div className="drawer-tradeoffs-grid">
              <div className="tradeoffs-col">
                <h4 className="tradeoffs-heading" data-polarity="strength">
                  {copy.strengthsLabel}
                </h4>
                <ul className="tradeoffs-list">
                  {project.strengths[locale].map((item) => (
                    <li key={item} className="tradeoffs-item">
                      <span className="tradeoffs-marker" data-polarity="strength" aria-hidden="true">
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tradeoffs-col">
                <h4 className="tradeoffs-heading" data-polarity="limitation">
                  {copy.limitationsLabel}
                </h4>
                <ul className="tradeoffs-list">
                  {project.limitations[locale].map((item) => (
                    <li key={item} className="tradeoffs-item">
                      <span
                        className="tradeoffs-marker"
                        data-polarity="limitation"
                        aria-hidden="true"
                      >
                        -
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="drawer-section-label">{copy.drawerLinksLabel}</h3>
            {project.isLocalOnly || project.links.length === 0 ? (
              <p className="plate-summary">{copy.drawerLocalOnlyNotice}</p>
            ) : (
              <div className="drawer-links-row">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className={link.kind === 'live' ? 'btn btn-primary' : 'btn btn-ghost'}
                  >
                    {link.label[locale]}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
