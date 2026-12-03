import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

describe('Full AI Portfolio App Integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
    document.documentElement.lang = 'en';
  });

  it('opens DossierDrawer from ledger, navigates Prev/Next, copies link, and restores focus on Escape', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    const systemsSection = document.getElementById('systems')!;
    const triggerBtn = within(systemsSection).getByRole('button', {
      name: 'Inspect Dossier: Kantor AI',
    });
    triggerBtn.focus();
    fireEvent.click(triggerBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(window.location.hash).toBe('#project/kantor-ai');
    const closeBtn = screen.getByRole('button', { name: 'Close' });
    expect(closeBtn).toHaveFocus();

    const nextBtn = screen.getByRole('button', { name: 'Next' });
    nextBtn.focus();
    fireEvent.click(nextBtn);
    expect(window.location.hash).toBe('#project/noir-app');
    expect(dialog).toHaveTextContent('Noir App');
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

  it('toggles language EN -> ID across headings, capabilities, and local prototype notice', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'ID' }));

    expect(document.documentElement.lang).toBe('id');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Sistem AI yang dirancang dari spesifikasi hingga runtime produksi.'
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Buka Dossier: Trading AI: XAUUSD RSI Gatekeeper' })
    );
    expect(screen.getByRole('dialog')).toHaveTextContent(
      'Repositori lokal (prototipe privat, tidak dipublikasikan di GitHub).'
    );
  });

  it('shows recovery alert when loaded with an invalid #project/<unknown> hash', () => {
    window.location.hash = '#project/unknown-repo';
    render(<App />);

    expect(screen.getByRole('alert')).toHaveTextContent('unknown-repo');
    fireEvent.click(screen.getByRole('button', { name: 'View All Systems' }));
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

    const capabilitiesSection = document.getElementById('capabilities')!;
    const proofChip = within(capabilitiesSection).getByRole('button', { name: /01 Kantor AI/i });
    fireEvent.click(proofChip);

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

    // Simulate clicking non-focusable prose so focus falls back to document.body
    (document.activeElement as HTMLElement | null)?.blur();
    expect(document.activeElement).toBe(document.body);
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(prevBtn).toHaveFocus();

    (document.activeElement as HTMLElement | null)?.blur();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(lastFocusable).toHaveFocus();
  });
});
