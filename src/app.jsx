// Root app

const D = window.CORTEX_DATA;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "dark",
  "accent": "azure",
  "typography": "editorial",
  "layout": "single",
  "domainPlacement": "nav",
  "heroIntensity": "subtle",
  "showRecent": true
}/*EDITMODE-END*/;

const ACCENT_MAP = {
  azure:     { name: 'Azure',    primary: '#29a8e0', secondary: '#5fd0f0', glow: '#1d9bd6' },
  purple:    { name: 'Iris',     primary: '#a78bfa', secondary: '#5eead4', glow: '#7c5cff' },
  ember:     { name: 'Ember',    primary: '#ff7a59', secondary: '#ffb86b', glow: '#ff5b3a' },
  signal:    { name: 'Signal',   primary: '#5eead4', secondary: '#a78bfa', glow: '#22d3ee' },
  cobalt:    { name: 'Cobalt',   primary: '#7aa2ff', secondary: '#c084fc', glow: '#4f7cff' }
};

const TYPE_MAP = {
  editorial: {
    name: 'Editorial',
    display: '"Instrument Serif", Georgia, serif',
    ui: '"Geist", "Inter Tight", system-ui, sans-serif',
    mono: '"Geist Mono", "JetBrains Mono", ui-monospace, monospace',
    displayItalic: 'italic'
  },
  modern: {
    name: 'Modern',
    display: '"Poppins", "Geist", system-ui, sans-serif',
    ui: '"Poppins", "Geist", system-ui, sans-serif',
    mono: '"Geist Mono", ui-monospace, monospace',
    displayItalic: 'normal'
  },
  technical: {
    name: 'Technical',
    display: '"Geist Mono", "JetBrains Mono", ui-monospace, monospace',
    ui: '"Geist", system-ui, sans-serif',
    mono: '"Geist Mono", ui-monospace, monospace',
    displayItalic: 'normal'
  }
};

function summarize(domain, filters, data) {
  const d = data.domains.find(x => x.id === domain);
  const need = d.filters;
  const r = data.regions.find(x => x.id === filters.region);
  const cat = data.categories.find(x => x.id === filters.category);
  const tf = data.timeframeTypes.find(x => x.id === filters.timeframeType);

  if (need.includes('region') && !r) return null;
  if (need.includes('category') && !cat) return null;
  if (!tf || !filters.timeframeDetail) return null;

  const parts = [];
  parts.push({ k: 'domain', v: d.name });
  if (r) parts.push({ k: 'region', v: r.name });
  if (cat) parts.push({ k: 'category', v: cat.name });
  parts.push({ k: 'period', v: filters.timeframeDetail });
  return parts;
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [domain, setDomain] = React.useState('fc');
  const [filters, setFilters] = React.useState({
    region: '',
    category: '',
    timeframeType: 'rw',
    timeframeDetail: ''
  });
  const [faqOpen, setFaqOpen] = React.useState(false);
  const [feedbackOpen, setFeedbackOpen] = React.useState(false);
  const [generating, setGenerating] = React.useState(false);

  const setFilter = (k, v) => setFilters(f => ({ ...f, [k]: v }));

  // Apply theme vars to root
  React.useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = t.theme;
    const accent = ACCENT_MAP[t.accent] || ACCENT_MAP.azure;
    root.style.setProperty('--accent', accent.primary);
    root.style.setProperty('--accent-2', accent.secondary);
    root.style.setProperty('--accent-glow', accent.glow);
    const type = TYPE_MAP[t.typography] || TYPE_MAP.editorial;
    root.style.setProperty('--font-display', type.display);
    root.style.setProperty('--font-ui', type.ui);
    root.style.setProperty('--font-mono', type.mono);
    root.style.setProperty('--display-italic', type.displayItalic);
  }, [t.theme, t.accent, t.typography]);

  const activeDomain = D.domains.find(d => d.id === domain);
  const required = activeDomain.filters;
  const isReady = required.every(k => Boolean(filters[k]));
  const summaryParts = summarize(domain, filters, D);

  const onSubmit = () => {
    if (!isReady) return;
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2200);
  };

  // Keyboard shortcut
  React.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        onSubmit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isReady, filters, domain]);

  const onPickTemplate = (tpl) => {
    setDomain(tpl.domain);
    setFilters({
      region: tpl.filters.region || '',
      category: tpl.filters.category || '',
      timeframeType: tpl.filters.timeframeType,
      timeframeDetail: tpl.filters.timeframeDetail
    });
    // Smooth scroll to form (without scrollIntoView)
    const el = document.querySelector('.filter-card');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const accent = ACCENT_MAP[t.accent] || ACCENT_MAP.azure;

  return (
    <div className={`cx-app intensity-${t.heroIntensity}`}>
      <Ambient intensity={t.heroIntensity} theme={t.theme} accent={accent.glow} />

      <Header
        domains={D.domains}
        domain={domain}
        setDomain={setDomain}
        domainPlacement={t.domainPlacement}
        theme={t.theme}
        setTheme={(v) => setTweak('theme', v)}
        onOpenFaq={() => setFaqOpen(true)}
        onOpenFeedback={() => setFeedbackOpen(true)}
      />

      <main className="cx-main">
        <div className="two-col">
          <section className="hero-col">
            <h1 className="hero-title">
              <span>From signal to </span>
              <em>so what,</em>
              <span> in seconds.</span>
            </h1>
            <p className="hero-sub">
              Cortex reads the marketplace, explains <span className="hl">why</span> things
              moved, forecasts what's next, and proposes what to do — across domains,
              in one view.
            </p>
            <ul className="hero-bullets">
              <li>
                <span className="hb-n">01</span>
                <div><div className="hb-t">Market pulse</div><div className="hb-s">Top movers, summarized.</div></div>
              </li>
              <li>
                <span className="hb-n">02</span>
                <div><div className="hb-t">The <em>why</em></div><div className="hb-s">Drivers behind every move, cited.</div></div>
              </li>
              <li>
                <span className="hb-n">03</span>
                <div><div className="hb-t">What to do</div><div className="hb-s">Forward outlook + next actions.</div></div>
              </li>
            </ul>
          </section>

          <section className="form-col">
            <FilterForm
              data={D}
              domain={domain}
              setDomain={setDomain}
              layout={t.layout}
              domainPlacement={t.domainPlacement}
              filters={filters}
              setFilter={setFilter}
              onSubmit={onSubmit}
              isReady={isReady}
              summary={summaryParts && <SummaryParts parts={summaryParts} />}
            />
          </section>
        </div>

        <TemplatesRow templates={D.templates} data={D} onPick={onPickTemplate} />
        {t.showRecent && <RecentRow recent={D.recent} data={D} />}

        <footer className="cx-footer">
          <span className="foot-l">Cortex<span style={{ color: 'var(--accent)' }}>AI</span> · eBay Analytics</span>
          <span className="foot-c">Diagnostics never replace judgment — they accelerate it.</span>
          <span className="foot-r">v 2026.05 · internal</span>
        </footer>
      </main>

      {generating && <GeneratingOverlay summary={summaryParts} onClose={() => setGenerating(false)} />}
      {faqOpen && <Modal title="FAQ & docs" onClose={() => setFaqOpen(false)}><FaqBody /></Modal>}
      {feedbackOpen && <Modal title="Share feedback" onClose={() => setFeedbackOpen(false)}><FeedbackBody onDone={() => setFeedbackOpen(false)} /></Modal>}

      <TweaksPanel>
        <TweakSection label="Appearance" />
        <TweakRadio  label="Theme"      value={t.theme}     options={['dark', 'light']}                    onChange={(v) => setTweak('theme', v)} />
        <TweakSelect label="Accent"     value={t.accent}    options={['azure', 'purple', 'ember', 'signal', 'cobalt']} onChange={(v) => setTweak('accent', v)} />
        <TweakSelect label="Typography" value={t.typography} options={['editorial', 'modern', 'technical']} onChange={(v) => setTweak('typography', v)} />

        <TweakSection label="Layout" />
        <TweakRadio  label="Filter form"  value={t.layout}          options={['single', 'wizard']}          onChange={(v) => setTweak('layout', v)} />
        <TweakRadio  label="Domain picker" value={t.domainPlacement} options={['nav', 'inline']}             onChange={(v) => setTweak('domainPlacement', v)} />

        <TweakSection label="Ambient" />
        <TweakRadio  label="Background"   value={t.heroIntensity}   options={['off', 'subtle', 'lively']}   onChange={(v) => setTweak('heroIntensity', v)} />

        <TweakSection label="Surfaces" />
        <TweakToggle label="Recent analyses" value={t.showRecent} onChange={(v) => setTweak('showRecent', v)} />
      </TweaksPanel>
    </div>
  );
}

function SummaryParts({ parts }) {
  return (
    <span className="summary-parts">
      {parts.map((p, i) => (
        <React.Fragment key={p.k}>
          {i > 0 && <span className="summary-sep">·</span>}
          <span className={`summary-part k-${p.k}`}>{p.v}</span>
        </React.Fragment>
      ))}
    </span>
  );
}

function GeneratingOverlay({ summary, onClose }) {
  const lines = [
    'Pulling marketplace signal…',
    'Diffing against baseline…',
    'Identifying drivers of motion…',
    'Forecasting forward outlook…',
    'Drafting next-action perspectives…'
  ];
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setIdx(i => Math.min(i + 1, lines.length - 1)), 420);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="overlay-card" onClick={(e) => e.stopPropagation()}>
        <div className="overlay-spinner">
          <span /><span /><span /><span />
        </div>
        <div className="overlay-title">Cortex is thinking…</div>
        <div className="overlay-scope">{summary && <SummaryParts parts={summary} />}</div>
        <ul className="overlay-steps">
          {lines.map((l, i) => (
            <li key={i} className={i <= idx ? 'done' : ''}>
              <span className="overlay-tick">{i < idx ? '✓' : i === idx ? '◐' : '○'}</span>
              {l}
            </li>
          ))}
        </ul>
        <button className="overlay-cancel" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div className="modal-title">{title}</div>
          <button className="icon-btn" onClick={onClose}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

function FaqBody() {
  const faqs = [
    { q: 'What does Cortex actually analyze?', a: 'For any (domain × region × category × period) Cortex pulls the matching metrics, diffs them against historical baselines, and writes a market pulse, a "why behind the move" narrative, a forward outlook, and a set of next-action perspectives.' },
    { q: 'What\'s the difference between Focus Categories and Global Analytics?', a: 'Focus Categories drills into a single vertical (e.g. Trading Cards, Sneakers). Global Analytics gives a cross-cutting marketplace view without picking a category.' },
    { q: 'What is "Big 3" / "FRITCA"?', a: 'Big 3 = US + UK + DE. FRITCA = France, Italy, Spain, Canada, Australia. Use these aggregates when you want a regional rollup.' },
    { q: 'How fresh is the data?', a: 'Retail Week data lands within 24h of week close. Calendar Month/Quarter aggregates land on the first business day of the following period.' },
    { q: 'Can I trust the AI narrative?', a: 'Cortex cites every claim. Hover any sentence to see the underlying chart, query, and confidence band. Treat it as a research assistant, not a decision maker.' }
  ];
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <details key={i} className="faq-item" open={i === 0}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function FeedbackBody({ onDone }) {
  const [kind, setKind] = React.useState('idea');
  const [msg, setMsg] = React.useState('');
  const [sent, setSent] = React.useState(false);
  return (
    <div className="feedback">
      {sent ? (
        <div className="feedback-sent">
          <div className="sent-tick">✓</div>
          <div className="sent-title">Thanks — sent to the Cortex team.</div>
          <button className="generate-btn small" onClick={onDone}>Close</button>
        </div>
      ) : (
        <>
          <div className="feedback-kind">
            {['idea', 'bug', 'praise'].map(k => (
              <button key={k} className={`kind-btn ${kind === k ? 'active' : ''}`} onClick={() => setKind(k)}>
                {k === 'idea' ? '💡 Idea' : k === 'bug' ? '🐞 Bug' : '🎉 Praise'}
              </button>
            ))}
          </div>
          <textarea
            className="feedback-area"
            placeholder="What's on your mind? Be specific — we read everything."
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            rows={6}
          />
          <div className="feedback-foot">
            <span className="feedback-hint">Posted to #cortex-feedback in Slack</span>
            <button className="generate-btn small" disabled={!msg.trim()} onClick={() => setSent(true)}>
              <span className="gen-label">Send feedback</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
