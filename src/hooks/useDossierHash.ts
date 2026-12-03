import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ProjectDossier } from '../data/types';

const PROJECT_HASH_PREFIX = '#project/';

function parseProjectSlug(hash: string): string | null {
  if (!hash.startsWith(PROJECT_HASH_PREFIX)) return null;
  const raw = hash.slice(PROJECT_HASH_PREFIX.length);
  try {
    const slug = decodeURIComponent(raw).trim();
    return slug.length > 0 ? slug : null;
  } catch {
    const fallback = raw.trim();
    return fallback.length > 0 ? fallback : null;
  }
}

export function useDossierHash(projects: readonly ProjectDossier[]) {
  const [hashSlug, setHashSlug] = useState<string | null>(() =>
    typeof window === 'undefined' ? null : parseProjectSlug(window.location.hash)
  );

  useEffect(() => {
    const syncFromHash = () => {
      setHashSlug(parseProjectSlug(window.location.hash));
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const activeProject = useMemo(() => {
    if (!hashSlug) return null;
    return projects.find((project) => project.slug === hashSlug) ?? null;
  }, [hashSlug, projects]);

  const invalidSlug = useMemo(() => {
    if (!hashSlug || activeProject) return null;
    return hashSlug;
  }, [hashSlug, activeProject]);

  const clearHash = useCallback(() => {
    if (window.location.hash.startsWith(PROJECT_HASH_PREFIX)) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
    setHashSlug(null);
  }, []);

  const openProject = useCallback((slug: string) => {
    const targetHash = `${PROJECT_HASH_PREFIX}${encodeURIComponent(slug)}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setHashSlug(slug);
  }, []);

  const closeProject = useCallback(() => {
    clearHash();
  }, [clearHash]);

  const dismissInvalidSlug = useCallback(() => {
    clearHash();
  }, [clearHash]);

  return {
    activeProject,
    invalidSlug,
    openProject,
    closeProject,
    dismissInvalidSlug,
  };
}
