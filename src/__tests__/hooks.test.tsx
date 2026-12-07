import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/i18n';
import { useDossierHash } from '../hooks/useDossierHash';
import { useLocale } from '../hooks/useLocale';

describe('useLocale', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = 'en';
    document.title = '';
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('defaults to English and updates localStorage, html lang, and document title when toggled', () => {
    const { result } = renderHook(() => useLocale());
    expect(result.current.locale).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe(UI_COPY.en.metaTitle);

    act(() => {
      result.current.toggleLocale();
    });

    expect(result.current.locale).toBe('id');
    expect(window.localStorage.getItem('noir-portfolio-lang')).toBe('id');
    expect(document.documentElement.lang).toBe('id');
    expect(document.title).toBe(UI_COPY.id.metaTitle);
  });

  it('hydrates persisted locale from localStorage and clears isTransitioning after 160ms', () => {
    vi.useFakeTimers();
    window.localStorage.setItem('noir-portfolio-lang', 'id');

    const { result } = renderHook(() => useLocale());
    expect(result.current.locale).toBe('id');
    expect(document.documentElement.lang).toBe('id');
    expect(document.title).toBe(UI_COPY.id.metaTitle);
    expect(result.current.isTransitioning).toBe(false);

    act(() => {
      result.current.setLocale('en');
    });
    expect(result.current.locale).toBe('en');
    expect(result.current.isTransitioning).toBe(true);

    act(() => {
      vi.advanceTimersByTime(160);
    });
    expect(result.current.isTransitioning).toBe(false);
  });
});

describe('useDossierHash', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('resolves valid #project/<slug> hash and supports open/close transitions', () => {
    window.location.hash = '#project/kantor-ai';
    const { result } = renderHook(() => useDossierHash(PROJECTS));

    expect(result.current.activeProject?.slug).toBe('kantor-ai');
    expect(result.current.invalidSlug).toBeNull();

    act(() => {
      result.current.openProject('noir-app');
    });
    expect(window.location.hash).toBe('#project/noir-app');
    expect(result.current.activeProject?.slug).toBe('noir-app');

    act(() => {
      result.current.closeProject();
    });
    expect(window.location.hash).toBe('');
    expect(result.current.activeProject).toBeNull();
  });

  it('flags unknown or retired #project/<slug> hashes cleanly and resets on dismiss', () => {
    window.location.hash = '#project/otnay-agent';
    const { result } = renderHook(() => useDossierHash(PROJECTS));

    expect(result.current.activeProject).toBeNull();
    expect(result.current.invalidSlug).toBe('otnay-agent');

    act(() => {
      result.current.dismissInvalidSlug();
    });

    expect(result.current.invalidSlug).toBeNull();
    expect(window.location.hash).toBe('');
  });

  it('syncs on hashchange events and ignores non-project section hashes', () => {
    window.location.hash = '#systems';
    const { result } = renderHook(() => useDossierHash(PROJECTS));

    expect(result.current.activeProject).toBeNull();
    expect(result.current.invalidSlug).toBeNull();

    act(() => {
      window.location.hash = '#project/noirskala';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(result.current.activeProject?.slug).toBe('noirskala');
    expect(result.current.invalidSlug).toBeNull();
  });

  it('does not strip non-project section hashes when closeProject is called', () => {
    window.location.hash = '#systems';
    const { result } = renderHook(() => useDossierHash(PROJECTS));

    act(() => {
      result.current.closeProject();
    });

    expect(window.location.hash).toBe('#systems');
  });
});
