import type { UiCopy } from '../data/types';

interface InvalidDossierNoticeProps {
  invalidSlug: string;
  copy: UiCopy;
  onViewSystems: () => void;
  onDismiss: () => void;
}

export function InvalidDossierNotice({
  invalidSlug,
  copy,
  onViewSystems,
  onDismiss,
}: InvalidDossierNoticeProps) {
  return (
    <div className="container">
      <div className="notice-banner" role="alert">
        <div>
          <strong>{copy.invalidHashTitle}:</strong> {copy.invalidHashBodyPrefix}{' '}
          <code className="mono">{invalidSlug}</code>.
        </div>
        <div className="notice-actions">
          <button type="button" className="btn btn-primary" onClick={onViewSystems}>
            {copy.invalidHashReset}
          </button>
          <button type="button" className="btn btn-ghost" onClick={onDismiss}>
            {copy.dismissLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
