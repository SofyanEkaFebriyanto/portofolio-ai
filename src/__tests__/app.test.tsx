import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

describe('Full AI Portfolio App Integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
    document.documentElement.lang = 'en';
  });

  it('opens DossierDrawer from ProjectShowcase, shows core components, tradeoffs, bidirectional SVG edge, Prev/Next, copies link, and restores focus on Escape', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    const workSection = document.getElementById('systems')!;
    const triggerBtn = within(workSection).getByRole('button', {
      name: 'Inspect Dossier: Noir App',
    });
    triggerBtn.focus();
    fireEvent.click(triggerBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(window.location.hash).toBe('#project/noir-app');
    expect(dialog).toHaveTextContent('Core Components');
    expect(dialog).toHaveTextContent('Web App + Android App (Full Voice)');
    expect(dialog).toHaveTextContent('Strengths & Limitations');
    expect(dialog.querySelector('line[data-bidirectional="true"]')).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: 'Close' });
    expect(closeBtn).toHaveFocus();

    const nextBtn = screen.getByRole('button', { name: 'Next' });
    nextBtn.focus();
    fireEvent.click(nextBtn);
    expect(window.location.hash).toBe('#project/kantor-ai');
    expect(dialog).toHaveTextContent('Kantor AI');
    expect(dialog).toHaveTextContent('Controlled via Noir App');
    expect(nextBtn).toHaveFocus();
    expect(closeBtn).not.toHaveFocus();

    fireEvent.click(screen.getByRole('button', { name: 'Copy Dossier Link' }));
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1);
    });
    expect(dialog).toHaveTextContent('Dossier link copied to clipboard.');

    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(window.location.hash).toBe('');
    expect(triggerBtn).toHaveFocus();
  });

  it('toggles language EN -> ID across Hero, Showcase, Architecture, Footer copyright, and Noirskala dossier', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'ID' }));

    expect(document.documentElement.lang).toBe('id');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Sofyan Eka Febriyanto');
    expect(
      screen.getByText(/Membangun agen suara self-hosted/i)
    ).toBeInTheDocument();
    expect(screen.getAllByText('Tersedia untuk AI Engineering & Freelance').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('heading', { name: 'Karya Terpilih' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cara keempat sistem terhubung' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Kelebihan & Kekurangan Ekosistem' })
    ).toBeInTheDocument();
    expect(screen.getByText('© 2026 Sofyan Eka Febriyanto. All rights reserved.')).toBeInTheDocument();

    const workSection = document.getElementById('systems')!;
    fireEvent.click(
      within(workSection).getByRole('button', { name: 'Buka Dossier: Noirskala' })
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveTextContent('Dikendalikan via Noir App');
    expect(dialog).toHaveTextContent('upstream ARTEX');
    expect(dialog).toHaveTextContent('Kelebihan & Kekurangan');
    expect(dialog).toHaveTextContent('vibe coding');
  });

  it('shows recovery alert when loaded with a retired or unknown #project/<slug> hash', () => {
    window.location.hash = '#project/otnay-agent';
    render(<App />);

    expect(screen.getByRole('alert')).toHaveTextContent('otnay-agent');
    fireEvent.click(screen.getByRole('button', { name: 'View Selected Work' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(window.location.hash).toBe('');
  });

  it('dismisses invalid dossier notice with Dismiss button', () => {
    window.location.hash = '#project/unknown-repo';
    render(<App />);

    expect(screen.getByRole('alert')).toHaveTextContent('unknown-repo');
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notice' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(window.location.hash).toBe('');
  });

  it('traps Tab and Shift+Tab inside DossierDrawer including when document.body is focused', () => {
    render(<App />);

    const archSection = document.getElementById('architecture')!;
    const nodeBtn = within(archSection).getAllByRole('button', { name: /02.*Kantor AI/i })[0];
    fireEvent.click(nodeBtn);

    const dialog = screen.getByRole('dialog');
    const prevBtn = within(dialog).getByRole('button', { name: 'Prev' });
    const links = within(dialog).getAllByRole('link');
    const lastFocusable = links[links.length - 1];

    lastFocusable.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(prevBtn).toHaveFocus();

    prevBtn.focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(lastFocusable).toHaveFocus();

    (document.activeElement as HTMLElement | null)?.blur();
    expect(document.activeElement).toBe(document.body);
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(prevBtn).toHaveFocus();

    (document.activeElement as HTMLElement | null)?.blur();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(lastFocusable).toHaveFocus();
  });

  it('orders Selected Work before System Map and Footer, and opens dossiers from SystemArchitecture nodes and disciplines', () => {
    render(<App />);

    const systemsSection = document.getElementById('systems')!;
    const architectureSection = document.getElementById('architecture')!;
    expect(
      Boolean(
        systemsSection.compareDocumentPosition(architectureSection) &
          Node.DOCUMENT_POSITION_FOLLOWING
      )
    ).toBe(true);

    const nodeButtons = within(architectureSection).getAllByRole('button', {
      name: /03.*Noir Studio Content Engine/i,
    });
    fireEvent.click(nodeButtons[0]);
    expect(window.location.hash).toBe('#project/noirstudio-content-engine');
    expect(screen.getByRole('dialog')).toHaveTextContent('Noir Studio Content Engine');

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const skalaButtons = within(architectureSection).getAllByRole('button', {
      name: /04.*Noirskala/i,
    });
    fireEvent.click(skalaButtons[skalaButtons.length - 1]);
    expect(window.location.hash).toBe('#project/noirskala');
    expect(screen.getByRole('dialog')).toHaveTextContent('Noirskala');
  });
});
