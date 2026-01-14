import { useState } from 'react';
import './URLInput.css';

interface URLInputProps {
  onSubmit: (url: string) => void;
  disabled?: boolean;
}

export function URLInput({ onSubmit, disabled }: URLInputProps) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onSubmit(url.trim());
      setUrl('');
    }
  };

  const detectSourceType = (url: string): 'youtube' | 'reddit' | 'article' | null => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube';
    if (url.includes('reddit.com') || url.includes('redd.it')) return 'reddit';
    if (url.startsWith('http')) return 'article';
    return null;
  };

  const sourceType = detectSourceType(url);

  return (
    <form className="url-input-form" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input
          type="text"
          className="input url-input"
          placeholder="Paste YouTube, Reddit, or article URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={disabled}
          aria-label="URL to extract"
        />
        {url && !disabled && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => setUrl('')}
            aria-label="Clear URL"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
        {sourceType && (
          <span className={`source-badge source-${sourceType}`}>
            <span aria-hidden="true">
              {sourceType === 'youtube' && '📹'}
              {sourceType === 'reddit' && '📄'}
              {sourceType === 'article' && '🌐'}
            </span>
            {sourceType}
          </span>
        )}
      </div>
      <button
        type="submit"
        className="btn btn-primary extract-btn"
        disabled={disabled || !url.trim()}
      >
        {disabled ? (
          <>
            <span className="spinner"></span>
            Extracting...
          </>
        ) : (
          'Extract'
        )}
      </button>
    </form>
  );
}
