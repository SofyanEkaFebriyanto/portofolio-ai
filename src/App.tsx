import { useCallback, useRef } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ControlHubSpotlight } from './components/ControlHubSpotlight';
import { DossierDrawer } from './components/DossierDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InvalidDossierNotice } from './components/InvalidDossierNotice';
import { SystemsLedger } from './components/SystemsLedger';
import { UI_COPY } from './data/i18n';
import {
  CAPABILITY_PILLARS,
  DOMAIN_COUNTS,
  ECOSYSTEM_TRADEOFFS,
  PROJECTS,
} from './data/projects';
import { useDossierHash } from './hooks/useDossierHash';
import { useLocale } from './hooks/useLocale';

export function App() {
  const { locale, setLocale, isTransitioning } = useLocale();
  const { activeProject, invalidSlug, openProject, closeProject, dismissInvalidSlug } =
    useDossierHash(PROJECTS);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const copy = UI_COPY[locale];

  const handleSelectProject = useCallback(
    (slug: string, trigger: HTMLElement | null) => {
      if (trigger) {
        lastTriggerRef.current = trigger;
      }
      openProject(slug);
    },
    [openProject]
  );

  const handleCloseDrawer = useCallback(() => {
    closeProject();
    const opener = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (opener && opener.isConnected) {
      opener.focus();
    }
  }, [closeProject]);

  const handleViewAllSystems = useCallback(() => {
    dismissInvalidSlug();
    document.getElementById('systems')?.scrollIntoView?.({ behavior: 'smooth' });
  }, [dismissInvalidSlug]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {copy.skipToMain}
      </a>

      <Header locale={locale} copy={copy} onSetLocale={setLocale} />

      <div className="copy-region" data-transitioning={isTransitioning}>
        <main id="main-content" tabIndex={-1}>
          {invalidSlug && (
            <InvalidDossierNotice
              invalidSlug={invalidSlug}
              copy={copy}
              onViewSystems={handleViewAllSystems}
              onDismiss={dismissInvalidSlug}
            />
          )}

          <Hero
            copy={copy}
            projects={PROJECTS}
            activeSlug={activeProject?.slug ?? null}
            onSelectProject={handleSelectProject}
          />

          <SystemsLedger
            locale={locale}
            copy={copy}
            projects={PROJECTS}
            domainCounts={DOMAIN_COUNTS}
            onSelectProject={handleSelectProject}
          />

          <ControlHubSpotlight
            locale={locale}
            copy={copy}
            projects={PROJECTS}
            onSelectProject={handleSelectProject}
          />

          <CapabilitiesSection
            locale={locale}
            copy={copy}
            pillars={CAPABILITY_PILLARS}
            projects={PROJECTS}
            tradeoffs={ECOSYSTEM_TRADEOFFS}
            onSelectProject={handleSelectProject}
          />
        </main>

        <Footer copy={copy} />
      </div>

      <DossierDrawer
        project={activeProject}
        allProjects={PROJECTS}
        locale={locale}
        copy={copy}
        onClose={handleCloseDrawer}
        onSelectProject={(slug) => openProject(slug)}
      />
    </>
  );
}

export default App;
