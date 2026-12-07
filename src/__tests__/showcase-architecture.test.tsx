import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ProjectShowcase } from '../components/ProjectShowcase';
import { SystemArchitecture } from '../components/SystemArchitecture';
import { UI_COPY } from '../data/i18n';
import { CAPABILITY_PILLARS, ECOSYSTEM_TRADEOFFS, PROJECTS } from '../data/projects';

describe('ProjectShowcase & SystemArchitecture', () => {
  it('renders all 4 project plates with live WebP screenshots on Noir App & Kantor AI and honest upstream ARTEX attribution', () => {
    const onSelectProject = vi.fn();
    render(
      <ProjectShowcase
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        onSelectProject={onSelectProject}
      />
    );

    expect(screen.getByRole('heading', { name: UI_COPY.en.workTitle })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Noir App' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Kantor AI' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Noir Studio Content Engine' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Noirskala' })).toBeInTheDocument();

    const noirImg = screen.getByRole('img', { name: PROJECTS[0].previewImage!.alt.en });
    expect(noirImg).toHaveAttribute('src', './assets/noir-app-live.webp');
    expect(noirImg).toHaveAttribute('width', '1280');
    expect(noirImg).toHaveAttribute('height', '800');

    const kantorImg = screen.getByRole('img', { name: PROJECTS[1].previewImage!.alt.en });
    expect(kantorImg).toHaveAttribute('src', './assets/kantor-ai-live.webp');
    expect(kantorImg).toHaveAttribute('width', '1280');
    expect(kantorImg).toHaveAttribute('height', '800');

    expect(screen.getAllByText(/upstream ARTEX/i).length).toBeGreaterThanOrEqual(2);

    const inspectNoir = screen.getByRole('button', {
      name: `${UI_COPY.en.inspectDossier}: Noir App`,
    });
    const inspectNoirskala = screen.getByRole('button', {
      name: `${UI_COPY.en.inspectDossier}: Noirskala`,
    });
    fireEvent.click(inspectNoir);
    expect(onSelectProject).toHaveBeenCalledWith('noir-app', inspectNoir);
    fireEvent.click(inspectNoirskala);
    expect(onSelectProject).toHaveBeenCalledWith('noirskala', inspectNoirskala);
  });

  it('renders 4 interactive SystemArchitecture nodes, non-interactive Obsidian/LAN context, Strengths & Limitations, and 4 discipline proof buttons', () => {
    const onSelectProject = vi.fn();
    render(
      <SystemArchitecture
        locale="en"
        copy={UI_COPY.en}
        projects={PROJECTS}
        pillars={CAPABILITY_PILLARS}
        tradeoffs={ECOSYSTEM_TRADEOFFS}
        activeSlug={null}
        onSelectProject={onSelectProject}
      />
    );

    expect(screen.getByText(UI_COPY.en.topologyInfraSummary)).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Obsidian Local Memory Vault/i })
    ).not.toBeInTheDocument();

    expect(screen.getByRole('heading', { name: UI_COPY.en.ecosystemTradeoffsTitle })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: UI_COPY.en.disciplinesTitle })).toBeInTheDocument();

    const studioNodes = screen.getAllByRole('button', {
      name: /03\s*Noir Studio Content Engine/i,
    });
    const studioNode = studioNodes[0];
    const kantorNodes = screen.getAllByRole('button', { name: /02\s*Kantor AI/i });
    expect(kantorNodes).toHaveLength(2);
    expect(studioNodes).toHaveLength(2);

    fireEvent.click(studioNode);
    expect(onSelectProject).toHaveBeenCalledWith('noirstudio-content-engine', studioNode);
    fireEvent.click(kantorNodes[1]);
    expect(onSelectProject).toHaveBeenCalledWith('kantor-ai', kantorNodes[1]);
  });
});
