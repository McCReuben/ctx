// CortexAI header: logo + domain switcher + utility buttons

function CortexLogo({ size = 28 }) {
  // Official CortexAI mark
  return (
    <span className="cx-logo" style={{ width: size, height: size }}>
      <img src="assets/cortex-logo.png" alt="CortexAI" width={size} height={size} />
    </span>
  );
}

function DomainTabs({ domains, value, onChange, variant }) {
  if (variant === 'inline') return null; // rendered inside the filter card instead
  return (
    <div className={`domain-tabs ${variant === 'cards' ? 'as-cards' : ''}`} role="tablist">
      {domains.map(d => (
        <button
          key={d.id}
          role="tab"
          aria-selected={value === d.id}
          className={`domain-tab ${value === d.id ? 'active' : ''}`}
          onClick={() => onChange(d.id)}
        >
          <span className="domain-tab-name">{d.name}</span>
          {variant === 'cards' && <span className="domain-tab-tag">{d.tagline}</span>}
        </button>
      ))}
    </div>
  );
}

function Header({ domains, domain, setDomain, domainPlacement, theme, setTheme, onOpenFaq, onOpenFeedback }) {
  return (
    <header className="cx-header">
      <div className="cx-header-left">
        <CortexLogo size={26} />
        <div className="cx-wordmark">
          <span className="cx-word-cortex">Cortex</span><span className="cx-word-ai">AI</span>
        </div>
        <span className="cx-build-tag">eBay Analytics · build 2026.05</span>
      </div>

      {domainPlacement === 'nav' && (
        <div className="cx-header-center">
          <DomainTabs domains={domains} value={domain} onChange={setDomain} variant="nav" />
        </div>
      )}

      <div className="cx-header-right">
        <button className="icon-btn" title="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
            </svg>
          )}
        </button>
        <button className="text-btn" onClick={onOpenFeedback}>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M21 11.5a8.5 8.5 0 0 1-12.83 7.32L3 21l1.18-5.17A8.5 8.5 0 1 1 21 11.5z" />
          </svg>
          Share feedback
        </button>
        <button className="icon-btn" title="FAQ & docs" onClick={onOpenFaq}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9a2.5 2.5 0 1 1 4.5 1.5c-1 .8-2 1.2-2 2.5" />
            <circle cx="12" cy="17" r="0.6" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  );
}

window.Header = Header;
window.DomainTabs = DomainTabs;
window.CortexLogo = CortexLogo;
