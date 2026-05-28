// Filter form — compact, dropdown-driven, fits in a single column on the right side.

function useClickOutside(ref, onClose, active) {
  React.useEffect(() => {
    if (!active) return;
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [active]);
}

function Dropdown({
  label, value, placeholder, options,
  getKey, getLabel, renderOption,
  onChange, searchable, disabled, align = 'left'
}) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const ref = React.useRef(null);
  useClickOutside(ref, () => setOpen(false), open);

  const selectedOption = options.find(o => getKey(o) === value);
  const display = selectedOption ? getLabel(selectedOption) : placeholder;

  const q = search.trim().toLowerCase();
  const filtered = (q && searchable)
    ? options.filter(o => getLabel(o).toLowerCase().includes(q))
    : options;

  return (
    <div className={`dd ${disabled ? 'disabled' : ''}`} ref={ref}>
      <button
        type="button"
        className={`dd-btn ${open ? 'open' : ''} ${value ? 'has-value' : ''}`}
        onClick={() => !disabled && setOpen(o => !o)}
        disabled={disabled}
      >
        <span className="dd-text">
          <span className="dd-label">{label}</span>
          <span className="dd-value">{display}</span>
        </span>
        <svg className="dd-caret" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
          <path d="M2 4.5l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className={`dd-panel align-${align}`}>
          {searchable && (
            <div className="dd-search-wrap">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
              <input
                className="dd-search"
                placeholder={`Search ${label.toLowerCase()}…`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
            </div>
          )}
          <div className="dd-options">
            {filtered.length === 0 && <div className="dd-empty">No matches</div>}
            {filtered.map((o) => {
              const k = getKey(o);
              return (
                <button
                  key={k}
                  type="button"
                  className={`dd-option ${value === k ? 'active' : ''}`}
                  onClick={() => { onChange(k); setOpen(false); setSearch(''); }}
                >
                  {renderOption ? renderOption(o) : <span className="dd-option-label">{getLabel(o)}</span>}
                  {value === k && (
                    <svg className="dd-tick" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function FilterForm({
  data, domain, setDomain, layout, domainPlacement,
  filters, setFilter, onSubmit, isReady, summary
}) {
  const activeDomain = data.domains.find(d => d.id === domain);
  const required = activeDomain.filters;
  const periodList = data.periods[filters.timeframeType] || [];

  React.useEffect(() => {
    if (!periodList.includes(filters.timeframeDetail)) {
      setFilter('timeframeDetail', periodList[0] || '');
    }
  }, [filters.timeframeType]);

  // Sort categories: parents first, with their children directly under.
  const orderedCategories = React.useMemo(() => {
    const parents = data.categories.filter(c => !c.parent);
    const out = [];
    parents.forEach(p => {
      out.push(p);
      data.categories.filter(c => c.parent === p.id).forEach(ch => out.push(ch));
    });
    return out;
  }, [data]);

  const categoryLabel = (c) => {
    if (!c.parent) return c.name;
    const p = data.categories.find(x => x.id === c.parent);
    return `${p ? p.name : ''} · ${c.name}`;
  };

  if (layout === 'wizard') {
    return <WizardForm
      data={data} domain={domain} setDomain={setDomain} domainPlacement={domainPlacement}
      filters={filters} setFilter={setFilter} onSubmit={onSubmit} isReady={isReady} summary={summary}
    />;
  }

  return (
    <section className="filter-card compact">
      <div className="filter-card-head">
        <div className="filter-card-eyebrow">
          <span className="eyebrow-dot" />
          Configure analysis
        </div>
        <div className="filter-card-title">Scope your run</div>
      </div>

      <div className="filter-fields">
        {domainPlacement === 'inline' && (
          <Dropdown
            label="Domain"
            value={domain}
            placeholder="Select domain"
            options={data.domains}
            getKey={(d) => d.id}
            getLabel={(d) => d.name}
            onChange={setDomain}
            renderOption={(d) => (
              <span className="dd-option-rich">
                <span className="dd-option-label">{d.name}</span>
                <span className="dd-option-sub">{d.tagline}</span>
              </span>
            )}
          />
        )}

        <Dropdown
          label="Region"
          value={filters.region}
          placeholder="Select region"
          options={data.regions}
          getKey={(r) => r.id}
          getLabel={(r) => r.name}
          onChange={(v) => setFilter('region', v)}
          searchable
          renderOption={(r) => (
            <span className="dd-option-rich">
              <span className="dd-option-label">{r.name}</span>
              <span className="dd-option-sub">{r.tag}</span>
            </span>
          )}
        />

        {required.includes('category') && (
          <Dropdown
            label="Focus category"
            value={filters.category}
            placeholder="Select category"
            options={orderedCategories}
            getKey={(c) => c.id}
            getLabel={categoryLabel}
            onChange={(v) => setFilter('category', v)}
            searchable
            renderOption={(c) => (
              <span className={`dd-option-rich ${c.parent ? 'is-child' : 'is-parent'}`}>
                {c.parent && <span className="dd-option-indent" aria-hidden="true">└</span>}
                <span className="dd-option-label">{c.name}</span>
              </span>
            )}
          />
        )}

        <div className="cadence-block">
          <div className="field-label-static">Cadence</div>
          <div className="seg compact-seg">
            {data.timeframeTypes.map(tt => (
              <button
                key={tt.id}
                type="button"
                className={`seg-btn ${filters.timeframeType === tt.id ? 'active' : ''}`}
                onClick={() => setFilter('timeframeType', tt.id)}
                title={tt.hint}
              >
                {tt.name}
              </button>
            ))}
          </div>
        </div>

        <Dropdown
          label="Period"
          value={filters.timeframeDetail}
          placeholder="Select period"
          options={periodList}
          getKey={(p) => p}
          getLabel={(p) => p}
          onChange={(v) => setFilter('timeframeDetail', v)}
        />
      </div>

      <div className="filter-footer compact-foot">
        <div className="summary">
          <div className="summary-label">Cortex will analyze</div>
          <div className="summary-text">
            {summary || <span className="summary-empty">Choose all filters to continue</span>}
          </div>
        </div>
        <button
          type="button"
          className="generate-btn"
          disabled={!isReady}
          onClick={onSubmit}
        >
          <span className="gen-shimmer" aria-hidden="true" />
          <span className="gen-label">Generate insights</span>
          <span className="gen-kbd">⌘↵</span>
        </button>
      </div>
    </section>
  );
}

/* Wizard variant kept for tweak — also compacted to dropdowns */
function WizardForm({ data, domain, setDomain, domainPlacement, filters, setFilter, onSubmit, isReady, summary }) {
  const activeDomain = data.domains.find(d => d.id === domain);
  const required = activeDomain.filters;
  const [step, setStep] = React.useState(0);
  const periodList = data.periods[filters.timeframeType] || [];

  React.useEffect(() => {
    if (!periodList.includes(filters.timeframeDetail)) {
      setFilter('timeframeDetail', periodList[0] || '');
    }
  }, [filters.timeframeType]);

  const ordered = React.useMemo(() => {
    const parents = data.categories.filter(c => !c.parent);
    const out = [];
    parents.forEach(p => {
      out.push(p);
      data.categories.filter(c => c.parent === p.id).forEach(ch => out.push(ch));
    });
    return out;
  }, [data]);

  return (
    <section className="filter-card compact">
      <div className="filter-card-head">
        <div className="filter-card-eyebrow"><span className="eyebrow-dot" />Step {step + 1} of {required.length}</div>
        <div className="filter-card-title">{questionFor(required[step])}</div>
      </div>
      <div className="wizard-progress horizontal">
        {required.map((k, i) => (
          <button key={k} className={`wizard-pip ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`} onClick={() => setStep(i)}>
            <span className="wizard-pip-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="wizard-pip-name">{labelFor(k)}</span>
          </button>
        ))}
      </div>
      <div className="filter-fields">
        {required[step] === 'region' && (
          <Dropdown label="Region" value={filters.region} placeholder="Select region"
            options={data.regions} getKey={r => r.id} getLabel={r => r.name}
            onChange={(v) => { setFilter('region', v); setStep(s => Math.min(s + 1, required.length - 1)); }}
            searchable
            renderOption={(r) => (<span className="dd-option-rich"><span className="dd-option-label">{r.name}</span><span className="dd-option-sub">{r.tag}</span></span>)}
          />
        )}
        {required[step] === 'category' && (
          <Dropdown label="Focus category" value={filters.category} placeholder="Select category"
            options={ordered} getKey={c => c.id} getLabel={c => c.parent ? c.name : c.name}
            onChange={(v) => { setFilter('category', v); setStep(s => Math.min(s + 1, required.length - 1)); }}
            searchable
            renderOption={(c) => (<span className={`dd-option-rich ${c.parent ? 'is-child' : 'is-parent'}`}>{c.parent && <span className="dd-option-indent">└</span>}<span className="dd-option-label">{c.name}</span></span>)}
          />
        )}
        {required[step] === 'timeframeType' && (
          <div className="cadence-block">
            <div className="field-label-static">Cadence</div>
            <div className="seg compact-seg">
              {data.timeframeTypes.map(tt => (
                <button key={tt.id} type="button" className={`seg-btn ${filters.timeframeType === tt.id ? 'active' : ''}`}
                  onClick={() => { setFilter('timeframeType', tt.id); setStep(s => Math.min(s + 1, required.length - 1)); }}>
                  {tt.name}
                </button>
              ))}
            </div>
          </div>
        )}
        {required[step] === 'timeframeDetail' && (
          <Dropdown label="Period" value={filters.timeframeDetail} placeholder="Select period"
            options={periodList} getKey={p => p} getLabel={p => p}
            onChange={(v) => setFilter('timeframeDetail', v)}
          />
        )}
      </div>
      <div className="filter-footer compact-foot">
        <div className="summary">
          <div className="summary-label">Cortex will analyze</div>
          <div className="summary-text">{summary || <span className="summary-empty">Continue stepping through</span>}</div>
        </div>
        <button type="button" className="generate-btn" disabled={!isReady} onClick={onSubmit}>
          <span className="gen-shimmer" aria-hidden="true" />
          <span className="gen-label">Generate insights</span>
          <span className="gen-kbd">⌘↵</span>
        </button>
      </div>
    </section>
  );
}

function labelFor(k) {
  return ({ region: 'Region', category: 'Category', timeframeType: 'Cadence', timeframeDetail: 'Period' })[k] || k;
}
function questionFor(k) {
  return ({ region: 'Which market?', category: 'Which focus category?', timeframeType: 'What cadence?', timeframeDetail: 'Which period?' })[k] || '';
}

window.FilterForm = FilterForm;
window.Dropdown = Dropdown;
