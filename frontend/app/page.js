import Link from "next/link";

const countries = [
  { name: "Rwanda", count: "482", selected: true },
  { name: "South Africa", count: "412" },
  { name: "Guatemala", count: "286" },
  { name: "Argentina", count: "265" },
  { name: "Chile", count: "198" },
];

const caseTypes = [
  { name: "Violence", count: "1,842" },
  { name: "Displacement", count: "1,203" },
  { name: "Torture", count: "982" },
  { name: "Political repression", count: "876" },
  { name: "Other", count: "421" },
];

const records = [
  {
    flag: "🇷🇼",
    country: "Rwanda",
    title: "Post-genocide violence",
    years: "1994–1996",
    category: ["Torture", "Violence"],
    severity: "High",
    pages: "12,432 pages",
  },
  {
    flag: "🇿🇦",
    country: "South Africa",
    title: "Apartheid era",
    years: "1985–1994",
    category: ["Displacement", "Political repression"],
    severity: "Medium",
    pages: "8,921 pages",
  },
  {
    flag: "🇬🇹",
    country: "Guatemala",
    title: "Internal armed conflict",
    years: "1960–1996",
    category: ["Violence", "Torture"],
    severity: "High",
    pages: "15,204 pages",
  },
  {
    flag: "🇦🇷",
    country: "Argentina",
    title: "Dirty War",
    years: "1976–1983",
    category: ["Displacement", "Torture"],
    severity: "Medium",
    pages: "9,876 pages",
  },
];

function GlobeMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="archive-home__globe">
      <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="20" cy="20" rx="7" ry="16" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 20h30M8 12h24M8 28h24" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function WorldMap() {
  return (
    <svg
      className="archive-home__map"
      viewBox="0 0 760 340"
      role="img"
      aria-label="Illustrated overview map of archive records around the world"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id="map-grid" width="38" height="38" patternUnits="userSpaceOnUse">
          <path d="M38 0H0V38" fill="none" stroke="#d7e5e3" strokeOpacity=".06" />
        </pattern>
      </defs>
      <rect width="760" height="340" fill="url(#map-grid)" />
      <g fill="#4a8f8b" stroke="#a9d2c8" strokeOpacity=".35" strokeWidth="1.2">
        <path d="m92 77 19-17 33-5 18 10 21-4 14 14-9 12-17 2-8 12-19 4-6 18-14 3-9 17-17-5-7-17-15-9-5-18 10-17z" />
        <path d="m179 148 17 7 11 18-4 17 13 14-9 20-7 32-13 28-11-8-4-25-10-19 5-22-9-20 1-19-9-10z" />
        <path d="m320 80 13-9 21 3 12 9-5 10-14 2-5 12-12 1-6-10-10-2z" />
        <path d="m342 116 21-13 26 5 10 18-6 19-12 13-4 24-14 25-8 27-16 31-11-8 1-21-9-13 5-19-9-15 10-13 1-16-8-17 7-14-6-11z" />
        <path d="m375 75 28-11 38 6 22-8 40 12 28-2 20 13 35 5 20 17-13 12-24-3-15 16-28 1-11 16-23-9-17 5-19-15-22 8-16-10-18 3-11-18-17 1-8-18-20 4-13-12z" />
        <path d="m580 214 22-8 22 9 10 18-17 13-23-4-14-13z" />
        <path d="m650 252 13-5 12 9-5 12-16 1-8-7z" />
      </g>
      <g fill="#74c9b5" stroke="#143f48" strokeWidth="3">
        <circle cx="189" cy="202" r="7" />
        <circle cx="345" cy="157" r="7" />
        <circle cx="362" cy="143" r="6" />
        <circle cx="413" cy="120" r="6" />
        <circle cx="458" cy="137" r="6" />
        <circle cx="533" cy="126" r="7" />
        <circle cx="573" cy="156" r="6" />
      </g>
      <g fill="none" stroke="#74c9b5" strokeOpacity=".35" strokeDasharray="3 5">
        <path d="M189 202Q280 72 413 120" />
        <path d="M345 157Q441 73 533 126" />
      </g>
    </svg>
  );
}

function FilterSection({ title, children, className = "" }) {
  return (
    <section className={`archive-home__filter-section ${className}`}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="archive-home">
      <header className="archive-home__header">
        <Link className="archive-home__brand" href="/" aria-label="TRC Archive home">
          <GlobeMark />
          <span className="archive-home__brand-name">TRC Archive</span>
          <span className="archive-home__brand-divider" />
          <span className="archive-home__brand-caption">
            Truth &amp; Reconciliation Commissions
            <small>Global access to historical records</small>
          </span>
        </Link>
        <nav className="archive-home__navigation" aria-label="Main navigation">
          <Link className="is-current" href="/" aria-current="page">Home</Link>
          <Link href="/records">Archive</Link>
          <a href="#featured-reports">Reports</a>
          <a href="#about">About</a>
        </nav>
        <span className="archive-home__preview-badge">Preview</span>
      </header>

      <div className="archive-home__content">
        <section className="archive-home__intro" aria-labelledby="archive-title">
          <div>
            <p className="archive-home__eyebrow">A living record of truth and memory</p>
            <h1 id="archive-title">Explore the global archive</h1>
            <p className="archive-home__intro-copy">
              Discover records, testimony, and reports from truth and reconciliation commissions worldwide.
            </p>
          </div>
          <div className="archive-home__collection-note">
            <span className="archive-home__collection-dot" />
            <span><strong>36</strong> countries represented</span>
          </div>
        </section>

        <section className="archive-home__search" aria-label="Archive search preview">
          <label className="archive-home__search-input">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
            <input aria-label="Search archive" placeholder="Search countries, topics, cases, or reports" />
          </label>
          <label className="archive-home__select">
            <span className="sr-only">Country</span>
            <select defaultValue="all"><option value="all">All countries</option><option>Rwanda</option></select>
          </label>
          <label className="archive-home__select">
            <span className="sr-only">Case type</span>
            <select defaultValue="all"><option value="all">All case types</option><option>Violence</option></select>
          </label>
          <label className="archive-home__select">
            <span className="sr-only">Severity</span>
            <select defaultValue="all"><option value="all">All severity levels</option><option>High</option></select>
          </label>
          <button type="button" className="archive-home__search-button">Search <span aria-hidden="true">→</span></button>
        </section>
        <p className="archive-home__preview-note">Preview experience · search and filters are illustrative</p>

        <div className="archive-home__dashboard">
          <aside className="archive-home__panel archive-home__filters" aria-label="Filter preview">
            <div className="archive-home__panel-heading">
              <div>
                <span className="archive-home__section-kicker">Refine your view</span>
                <h2>Filters</h2>
              </div>
              <button type="button" className="archive-home__text-button">Reset</button>
            </div>

            <FilterSection title="Country">
              <label className="archive-home__filter-search">
                <span className="sr-only">Find a country</span>
                <input placeholder="Find a country" />
              </label>
              <div className="archive-home__check-list">
                <label className="archive-home__check-row is-selected">
                  <input type="checkbox" defaultChecked />
                  <span>All countries</span><small>36</small>
                </label>
                {countries.map((country) => (
                  <label className="archive-home__check-row" key={country.name}>
                    <input type="checkbox" defaultChecked={country.selected} />
                    <span>{country.name}</span><small>{country.count}</small>
                  </label>
                ))}
                <button type="button" className="archive-home__text-button">Show all countries <span aria-hidden="true">+</span></button>
              </div>
            </FilterSection>

            <FilterSection title="Case type">
              <div className="archive-home__check-list">
                {caseTypes.map((type) => (
                  <label className="archive-home__check-row" key={type.name}>
                    <input type="checkbox" />
                    <span>{type.name}</span><small>{type.count}</small>
                  </label>
                ))}
              </div>
            </FilterSection>

            <FilterSection title="Severity">
              <div className="archive-home__severity-options">
                <label><input type="checkbox" /><span className="severity-dot severity-dot--high" />High</label>
                <label><input type="checkbox" /><span className="severity-dot severity-dot--medium" />Medium</label>
                <label><input type="checkbox" /><span className="severity-dot severity-dot--low" />Low</label>
              </div>
            </FilterSection>

            <FilterSection title="Date range" className="archive-home__date-section">
              <div className="archive-home__date-inputs">
                <label><span className="sr-only">From year</span><input placeholder="From" /></label>
                <label><span className="sr-only">To year</span><input placeholder="To" /></label>
              </div>
            </FilterSection>
            <button type="button" className="archive-home__apply-button">Apply filters <span aria-hidden="true">→</span></button>
            <p className="archive-home__filter-footnote">Showing a sample of records from commissions around the world.</p>
          </aside>

          <div className="archive-home__main-column">
            <section className="archive-home__map-card" aria-labelledby="overview-title">
              <div className="archive-home__map-heading">
                <div>
                  <span className="archive-home__section-kicker">Explore by region</span>
                  <h2 id="overview-title">Global overview</h2>
                  <p>Select a marker to explore commission records by country.</p>
                </div>
                <div className="archive-home__map-key">
                  <span className="archive-home__key-title">Records by country</span>
                  <span><i className="map-key-dot map-key-dot--one" />1–50</span>
                  <span><i className="map-key-dot map-key-dot--two" />51–200</span>
                  <span><i className="map-key-dot map-key-dot--three" />201+</span>
                </div>
              </div>
              <div className="archive-home__map-wrap">
                <WorldMap />
                <div className="archive-home__map-tooltip">
                  <span className="archive-home__tooltip-flag">🇷🇼</span>
                  <div><strong>Rwanda</strong><small>482 records · 3 reports</small></div>
                  <span className="archive-home__tooltip-arrow">↗</span>
                </div>
              </div>
              <div className="archive-home__map-footer">
                <span><strong>36</strong> countries</span>
                <span><strong>12,482</strong> records</span>
                <span className="archive-home__map-footer-link">Explore the archive <span aria-hidden="true">→</span></span>
              </div>
            </section>

            <section className="archive-home__panel archive-home__results" aria-labelledby="results-title">
              <div className="archive-home__results-heading">
                <div>
                  <span className="archive-home__section-kicker">Recently added</span>
                  <h2 id="results-title">Explore records <span>12,482</span></h2>
                </div>
                <Link href="/records" className="archive-home__view-all">View archive <span aria-hidden="true">→</span></Link>
              </div>
              <div className="archive-home__record-list">
                {records.map((record) => (
                  <article className="archive-home__record" key={record.country}>
                    <span className="archive-home__record-flag" aria-hidden="true">{record.flag}</span>
                    <div className="archive-home__record-content">
                      <div className="archive-home__record-title">
                        <h3>{record.country} <span>— {record.title} ({record.years})</span></h3>
                        <span className={`archive-home__severity-pill archive-home__severity-pill--${record.severity.toLowerCase()}`}>{record.severity}</span>
                      </div>
                      <div className="archive-home__record-tags">
                        {record.category.map((category) => <span key={category}>{category}</span>)}
                      </div>
                      <p>{record.country} <i /> Commission records <i /> {record.pages}</p>
                    </div>
                    <span className="archive-home__record-arrow" aria-hidden="true">↗</span>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="archive-home__side-column">
            <section className="archive-home__panel archive-home__featured" aria-labelledby="featured-title">
              <div className="archive-home__featured-top">
                <span className="archive-home__featured-flag" aria-hidden="true">🇷🇼</span>
                <div>
                  <span className="archive-home__section-kicker">Featured country</span>
                  <h2 id="featured-title">Rwanda</h2>
                </div>
                <span className="archive-home__featured-total"><strong>482</strong><small>records</small></span>
              </div>
              <div className="archive-home__featured-stats">
                <div><strong>3</strong><span>Reports</span></div>
                <div><strong>4</strong><span>Case types</span></div>
                <div><strong className="severity-text--high">High</strong><span>Severity</span></div>
              </div>
              <h3 className="archive-home__subheading">Record breakdown</h3>
              <div className="archive-home__breakdown-bar" aria-label="Record breakdown: torture 34%, displacement 28%, violence 22%, other 16%">
                <span className="breakdown--torture" /><span className="breakdown--displacement" /><span className="breakdown--violence" /><span className="breakdown--other" />
              </div>
              <ul className="archive-home__breakdown-list">
                <li><span><i className="breakdown-dot breakdown--torture" />Torture</span><b>34%</b></li>
                <li><span><i className="breakdown-dot breakdown--displacement" />Displacement</span><b>28%</b></li>
                <li><span><i className="breakdown-dot breakdown--violence" />Violence</span><b>22%</b></li>
                <li><span><i className="breakdown-dot breakdown--other" />Other</span><b>16%</b></li>
              </ul>
              <div className="archive-home__insight">
                <span aria-hidden="true">✳</span>
                <div><strong>Archive insight</strong><p>Records document community testimony and the lasting impact of the 1994 genocide.</p></div>
              </div>
            </section>

            <section className="archive-home__panel archive-home__reports" id="featured-reports" aria-labelledby="reports-title">
              <div className="archive-home__reports-heading">
                <div><span className="archive-home__section-kicker">Selected documents</span><h2 id="reports-title">Featured reports</h2></div>
                <Link href="/records" aria-label="View all reports">View all <span aria-hidden="true">→</span></Link>
              </div>
              {[
                { volume: "01", title: "Rwanda TRC Report", year: "1998", pages: "12,432 pages", severity: "High severity" },
                { volume: "02", title: "Rwanda TRC Report", year: "2001", pages: "8,761 pages", severity: "Medium severity" },
                { volume: "03", title: "Rwanda TRC Report", year: "2004", pages: "6,342 pages", severity: "Medium severity" },
              ].map((report) => (
                <Link
                  href="/records"
                  className={`archive-home__report archive-home__report--${report.severity.toLowerCase()}`}
                  key={report.volume}
                >
                  <span className="archive-home__report-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M7 3.75h7l4 4v12.5H7zM14 4v4h4M10 12h5M10 15h5" /></svg>
                  </span>
                  <span className="archive-home__report-copy">
                    <strong>{report.title} <small>Vol. {report.volume}</small></strong>
                    <span>{report.year} <i /> {report.pages}</span>
                    <em>{report.severity}</em>
                  </span>
                  <span className="archive-home__report-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </section>
          </aside>
        </div>

        <footer className="archive-home__footer" id="about">
          <span>Preserving testimony. Supporting understanding.</span>
          <span>TRC Archive <i /> An independent archive preview</span>
        </footer>
      </div>
    </main>
  );
}
