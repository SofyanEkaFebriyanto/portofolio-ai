import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { InvalidDossierNotice } from '../components/InvalidDossierNotice';
import { UI_COPY } from '../data/i18n';
import { PROJECTS } from '../data/projects';

describe('Header, Hero, EcosystemTopology & InvalidDossierNotice', () => {
  it('switches language via EN/ID buttons and toggles labeled mobile Menu with Escape support', () => {
    const onSetLocale = vi.fn();
    render(<Header locale="en" copy={UI_COPY.en} onSetLocale={onSetLocale} />);

    fireEvent.click(screen.getByRole('button', { name: 'ID' }));
    expect(onSetLocale).toHaveBeenCalledWith('id');

    const menuBtn = screen.getByRole('button', { name: 'Menu' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('mobile-nav')).not.toBeInTheDocument();
    fireEvent.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
    const mobileNav = document.getElementById('mobile-nav');
    expect(mobileNav).toBeInTheDocument();
    expect(within(mobileNav!).getByRole('link', { name: 'Projects' })).toBeInTheDocument();
    expect(within(mobileNav!).getByRole('link', { name: 'Architecture' })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('mobile-nav')).not.toBeInTheDocument();
    expect(menuBtn).toHaveFocus();
  });

  it('renders single H1 and hub-and-spoke interactive buttons for all 4 projects', () => {
    const onSelectProject = vi.fn();
    render(
      <Hero
        copy={UI_COPY.en}
        projects={PROJECTS}
        activeSlug={null}
        onSelectProject={onSelectProject}
      />
    );

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Sofyan Eka Febriyanto');
    expect(screen.getByText(UI_COPY.en.heroRole)).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(4);

    const noirAppNode = screen.getByRole('button', { name: /01.*Noir App/i });
    const noirskalaNode = screen.getByRole('button', { name: /04.*Noirskala/i });
    fireEvent.click(noirAppNode);
    expect(onSelectProject).toHaveBeenCalledWith('noir-app', noirAppNode);
    fireEvent.click(noirskalaNode);
    expect(onSelectProject).toHaveBeenCalledWith('noirskala', noirskalaNode);
  });

  it('renders Obsidian local memory and LAN router context labels as non-interactive topology context', () => {
    render(
      <Hero
        copy={UI_COPY.en}
        projects={PROJECTS}
        activeSlug="noir-app"
        onSelectProject={vi.fn()}
      />
    );

    expect(screen.getByText(UI_COPY.en.topologyObsidianLabel)).toBeInTheDocument();
    expect(screen.getByText(UI_COPY.en.topologyLanLabel)).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: UI_COPY.en.topologyObsidianLabel })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: UI_COPY.en.topologyLanLabel })
    ).not.toBeInTheDocument();
  });

  it('renders accessible role="alert" banner for invalid dossier slug and triggers view systems or dismiss', () => {
    const onViewSystems = vi.fn();
    const onDismiss = vi.fn();
    render(
      <InvalidDossierNotice
        invalidSlug="otnay-agent"
        copy={UI_COPY.en}
        onViewSystems={onViewSystems}
        onDismiss={onDismiss}
      />
    );

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('otnay-agent');
    fireEvent.click(screen.getByRole('button', { name: UI_COPY.en.invalidHashReset }));
    expect(onViewSystems).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: UI_COPY.en.dismissLabel }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
