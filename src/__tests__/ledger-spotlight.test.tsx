import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ControlHubSpotlight } from '../components/ControlHubSpotlight';
import { SystemsLedger } from '../components/SystemsLedger';
import { UI_COPY } from '../data/i18n';
import { DOMAIN_COUNTS, PROJECTS } from '../data/projects';

describe('ControlHubSpotlight & SystemsLedger', () => {
  it('renders ControlHubSpotlight for Noir App with core components, controlled engines, and static LAN row', () => {
    const onSelectProject = vi.fn();
    render(
      <ControlHubSpotlight
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        onSelectProject={onSelectProject}
      />
    );

    expect(screen.getByRole('heading', { name: UI_COPY.en.spotlightTitle })).toBeInTheDocument();
    expect(screen.getByText('Web App + Android App (Full Voice)')).toBeInTheDocument();
    expect(screen.getByText('noir-brain Server (Armbian STB HG680P)')).toBeInTheDocument();
    expect(screen.getByText('Obsidian Local Memory (Hermes-style)')).toBeInTheDocument();

    const liveLink = screen.getByRole('link', { name: UI_COPY.en.openLiveOffice });
    expect(liveLink).toHaveAttribute('href', 'https://sefy.my.id/kantorv3/');

    expect(screen.getByText(UI_COPY.en.spotlightLanLabel)).toBeInTheDocument();
    expect(screen.getByText(UI_COPY.en.spotlightLanDetail)).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: new RegExp(UI_COPY.en.spotlightLanLabel, 'i') })
    ).not.toBeInTheDocument();

    const inspectNoirApp = screen.getByRole('button', {
      name: `${UI_COPY.en.inspectDossier}: Noir App`,
    });
    const inspectKantor = screen.getByRole('button', {
      name: `${UI_COPY.en.inspectDossier}: Kantor AI`,
    });
    const inspectStudio = screen.getByRole('button', {
      name: `${UI_COPY.en.inspectDossier}: Noir Studio Content Engine`,
    });
    const inspectNoirskala = screen.getByRole('button', {
      name: `${UI_COPY.en.inspectDossier}: Noirskala`,
    });

    fireEvent.click(inspectNoirApp);
    expect(onSelectProject).toHaveBeenCalledWith('noir-app', inspectNoirApp);
    fireEvent.click(inspectKantor);
    expect(onSelectProject).toHaveBeenCalledWith('kantor-ai', inspectKantor);
    fireEvent.click(inspectStudio);
    expect(onSelectProject).toHaveBeenCalledWith('noirstudio-content-engine', inspectStudio);
    fireEvent.click(inspectNoirskala);
    expect(onSelectProject).toHaveBeenCalledWith('noirskala', inspectNoirskala);
  });

  it('filters SystemsLedger by ARIA tabs and arrow keys, searches coreComponents and stack, and resets empty state', () => {
    const onSelectProject = vi.fn();
    render(
      <SystemsLedger
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        domainCounts={DOMAIN_COUNTS}
        onSelectProject={onSelectProject}
      />
    );

    const allTab = screen.getByRole('tab', { name: /All \(4\)/i });
    const hubTab = screen.getByRole('tab', { name: /Control Hub \(1\)/i });
    const controlledTab = screen.getByRole('tab', { name: /Controlled Engines \(3\)/i });

    allTab.focus();
    fireEvent.keyDown(allTab, { key: 'ArrowRight' });
    expect(hubTab).toHaveFocus();
    expect(hubTab).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(hubTab, { key: 'End' });
    expect(controlledTab).toHaveFocus();
    fireEvent.keyDown(controlledTab, { key: 'Home' });
    expect(allTab).toHaveFocus();

    fireEvent.click(controlledTab);
    expect(screen.getByText(/Showing 3 of 4 systems/i)).toBeInTheDocument();

    allTab.focus();
    fireEvent.keyDown(allTab, { key: 'ArrowLeft' });
    expect(controlledTab).toHaveFocus();

    fireEvent.click(allTab);
    const search = screen.getByLabelText(UI_COPY.en.searchLabel);
    fireEvent.change(search, { target: { value: 'Armbian' } });
    expect(screen.getByText(/Showing 1 of 4 systems/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: UI_COPY.en.clearSearchLabel }));
    expect(search).toHaveValue('');
    expect(screen.getByText(/Showing 4 of 4 systems/i)).toBeInTheDocument();

    fireEvent.change(search, { target: { value: 'zzzz-no-match' } });
    expect(screen.getByText(/No systems matched/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: UI_COPY.en.resetFiltersLabel }));

    expect(screen.getByText(/Showing 4 of 4 systems/i)).toBeInTheDocument();
    expect(search).toHaveValue('');
  });

  it('displays Controlled via Noir App indicator on controlled engines and upstream ARTEX note on Noirskala', () => {
    render(
      <SystemsLedger
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        domainCounts={DOMAIN_COUNTS}
        onSelectProject={vi.fn()}
      />
    );

    expect(screen.getAllByText(UI_COPY.en.controlledBadgeLabel)).toHaveLength(3);
    expect(screen.getByText(/upstream ARTEX/i)).toBeInTheDocument();
  });

  it('matches Noirskala when searching for advertised Pentest example in EN and ID', () => {
    const { rerender } = render(
      <SystemsLedger
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        domainCounts={DOMAIN_COUNTS}
        onSelectProject={vi.fn()}
      />
    );

    const enSearch = screen.getByLabelText(UI_COPY.en.searchLabel);
    fireEvent.change(enSearch, { target: { value: 'Pentest' } });
    expect(screen.getByText(/Showing 1 of 4 systems/i)).toBeInTheDocument();
    expect(screen.getByText('Noirskala')).toBeInTheDocument();

    rerender(
      <SystemsLedger
        locale="id"
        copy={UI_COPY.id}
        projects={PROJECTS}
        domainCounts={DOMAIN_COUNTS}
        onSelectProject={vi.fn()}
      />
    );

    const idSearch = screen.getByLabelText(UI_COPY.id.searchLabel);
    fireEvent.change(idSearch, { target: { value: 'Pentest' } });
    expect(screen.getByText(/Menampilkan 1 dari 4 sistem/i)).toBeInTheDocument();
    expect(screen.getByText('Noirskala')).toBeInTheDocument();
  });
});
