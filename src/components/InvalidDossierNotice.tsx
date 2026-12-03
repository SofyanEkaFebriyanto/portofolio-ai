import type { UiCopy } from '../data/types';

interface InvalidDossierNoticeProps {
  invalidSlug: string;
  copy: UiCopy;
  onReset: () => void;
}

export function InvalidDossierNotice({ invalidSlug, copy, onReset }: InvalidDossierNoticeProps) {
  return (
    <div className="container">
      <div className="notice-banner" role="alert">
        <div>
          <strong>{copy.invalidHashTitle}:</strong> {copy.invalidHashBodyPrefix}{' '}
          <code className="mono">{invalidSlug}</code>.
        </div>
        <div className="notice-actions">
          <button type="button" className="btn btn-primary" onClick={onReset}>
            {copy.invalidHashReset}
          </button>
        </div>
      </div>
    </div>
  );
}
