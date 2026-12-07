import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { InvalidDossierNotice } from '../components/InvalidDossierNotice';
import { UI_COPY } from '../data/i18n';

describe('Header, Hero & InvalidDossierNotice', () => {
  it('switches language via EN/ID buttons and toggles labeled mobile Menu with 3 nav links and Escape support', () => {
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
    expect(within(mobileNav!).getByRole('link', { name: 'Work' })).toBeInTheDocument();
    expect(within(mobileNav!).getByRole('link', { name: 'System Map' })).toBeInTheDocument();
    expect(within(mobileNav!).getByRole('link', { name: 'Contact' })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('mobile-nav')).not.toBeInTheDocument();
    expect(menuBtn).toHaveFocus();
  });

  it('renders single H1 with Sofyan identity, role copy, and 4 hardware spec ledger rows', () => {
    render(<Hero copy={UI_COPY.en} />);

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Sofyan Eka Febriyanto');
    expect(screen.getByText(UI_COPY.en.heroRole)).toBeInTheDocument();
    expect(screen.getByText(UI_COPY.en.heroSpecValues.host)).toBeInTheDocument();
    expect(screen.getByText(UI_COPY.en.heroSpecValues.memory)).toBeInTheDocument();
    expect(screen.getByText(UI_COPY.en.heroSpecValues.systems)).toBeInTheDocument();
    expect(screen.getByText(UI_COPY.en.heroSpecValues.stack)).toBeInTheDocument();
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
