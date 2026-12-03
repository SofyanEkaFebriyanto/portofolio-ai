import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FlagshipSpotlight } from '../components/FlagshipSpotlight';
import { SystemsLedger } from '../components/SystemsLedger';
import { UI_COPY } from '../data/i18n';
import { DOMAIN_COUNTS, PROJECTS } from '../data/projects';

describe('FlagshipSpotlight & SystemsLedger', () => {
  it('renders Kantor AI lead with live office link and stacked companions', () => {
    const onSelectProject = vi.fn();
    render(
      <FlagshipSpotlight
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        onSelectProject={onSelectProject}
      />
    );

    const liveLink = screen.getByRole('link', { name: UI_COPY.en.openLiveOffice });
    expect(liveLink).toHaveAttribute('href', 'https://sefy.my.id/kantorv3/');
    expect(screen.getByText('Noir App')).toBeInTheDocument();
    expect(screen.getByText('Noir Studio Content Engine')).toBeInTheDocument();

    const inspectButtons = screen.getAllByRole('button', { name: UI_COPY.en.inspectDossier });
    expect(inspectButtons).toHaveLength(3);
    fireEvent.click(inspectButtons[0]);
    expect(onSelectProject).toHaveBeenCalledWith('kantor-ai', inspectButtons[0]);
  });

  it('filters by ARIA tabs + keyboard arrows, searches by query, and recovers via Reset Filters', () => {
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

    const allTab = screen.getByRole('tab', { name: /All \(8\)/i });
    const agentsTab = screen.getByRole('tab', { name: /Agents \(3\)/i });
    const mlTab = screen.getByRole('tab', { name: /ML & Infra \(3\)/i });

    allTab.focus();
    fireEvent.keyDown(allTab, { key: 'ArrowRight' });
    expect(agentsTab).toHaveFocus();
    expect(agentsTab).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(agentsTab, { key: 'End' });
    expect(mlTab).toHaveFocus();
    fireEvent.keyDown(mlTab, { key: 'Home' });
    expect(allTab).toHaveFocus();

    fireEvent.click(agentsTab);
    expect(screen.getByText(/Showing 3 of 8 systems/i)).toBeInTheDocument();

    const search = screen.getByLabelText(UI_COPY.en.searchLabel);
    fireEvent.change(search, { target: { value: 'zzzz-no-match' } });

    expect(screen.getByText(/No systems matched/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: UI_COPY.en.resetFiltersLabel }));

    expect(screen.getByText(/Showing 8 of 8 systems/i)).toBeInTheDocument();
    expect(search).toHaveValue('');

    const inspectKantor = screen.getByRole('button', {
      name: `${UI_COPY.en.inspectDossier}: Kantor AI`,
    });
    fireEvent.click(inspectKantor);
    expect(onSelectProject).toHaveBeenCalledWith('kantor-ai', inspectKantor);
  });
});
