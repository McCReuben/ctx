// Quick-start templates and recent analyses

function TemplatesRow({ templates, data, onPick }) {
  return (
    <section className="lane">
      <div className="lane-head">
        <div className="lane-title">Quick-start templates</div>
        <div className="lane-sub">Pre-scoped runs for common questions</div>
      </div>
      <div className="template-grid">
        {templates.map(tpl => {
          const d = data.domains.find(x => x.id === tpl.domain);
          return (
            <button
              key={tpl.id}
              className="template-card"
              onClick={() => onPick(tpl)}
            >
              <div className="tpl-eyebrow">
                <span className="tpl-domain">{d.name}</span>
                <span className="tpl-dot">·</span>
                <span className="tpl-tag">{tpl.eyebrow}</span>
              </div>
              <div className="tpl-title">{tpl.title}</div>
              <div className="tpl-arrow">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
                Use template
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function RecentRow({ recent, data }) {
  return (
    <section className="lane">
      <div className="lane-head">
        <div className="lane-title">Recent analyses</div>
        <div className="lane-sub">Your team's last runs · click to re-open</div>
      </div>
      <div className="recent-list">
        {recent.map(r => {
          const d = data.domains.find(x => x.id === r.domain);
          return (
            <button key={r.id} className="recent-row">
              <span className="recent-domain-chip">{d.name}</span>
              <span className="recent-crumbs">
                {r.crumbs.map((c, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <span className="crumb-sep">/</span>}
                    <span className="crumb">{c}</span>
                  </React.Fragment>
                ))}
              </span>
              <span className="recent-meta">
                <span className="recent-who">{r.who}</span>
                <span className="recent-when">{r.when}</span>
              </span>
              <svg className="recent-arrow" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          );
        })}
      </div>
    </section>
  );
}

window.TemplatesRow = TemplatesRow;
window.RecentRow = RecentRow;
