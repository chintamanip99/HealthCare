import React, { Component } from 'react';

// Shared, dependency-free responsive data view used by Doctors and Appointments.
//  - >= 992px : classic table
//  - <  992px : one labelled card per row (no horizontal scrolling)
// Includes search, page size and pagination.
//
// props:
//   columns : [{ label, field, wide?: bool, render?: (row) => node }]
//   rows    : array of plain objects
//   action  : optional { label, onClick(row) }  (extra button per row)
//   emptyMessage : string
class ResponsiveTable extends Component {
  constructor(props) {
    super(props);
    this.state = { query: '', page: 0, pageSize: 10 };
  }

  filtered() {
    const q = this.state.query.trim().toLowerCase();
    const { rows, columns } = this.props;
    if (!q) return rows;
    return rows.filter(row =>
      columns.some(c => String(row[c.field] == null ? '' : row[c.field]).toLowerCase().includes(q))
    );
  }

  setQuery = (e) => this.setState({ query: e.target.value, page: 0 });
  setSize = (e) => this.setState({ pageSize: parseInt(e.target.value, 10), page: 0 });

  cell(row, c) {
    if (c.render) return c.render(row);
    const v = row[c.field];
    return v == null || v === '' ? '—' : v;
  }

  render() {
    const { columns, action, emptyMessage } = this.props;
    const { page, pageSize, query } = this.state;
    const all = this.filtered();
    const pages = Math.max(1, Math.ceil(all.length / pageSize));
    const cur = Math.min(page, pages - 1);
    const start = cur * pageSize;
    const slice = all.slice(start, start + pageSize);

    return (
      <section>
        <div className="hc-toolbar">
          <input className="hc-input" type="search" placeholder="Search…" aria-label="Search"
            value={query} onChange={this.setQuery} />
          <label className="hc-toolbar-size" style={{ display: 'flex', alignItems: 'center', gap: 8, margin: 0 }}>
            <span style={{ color: 'var(--hc-muted)', fontSize: '0.9rem' }}>Show</span>
            <select className="hc-input hc-select" value={pageSize} onChange={this.setSize}>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={25}>25</option>
            </select>
          </label>
        </div>

        <div style={{ height: 'var(--hc-gap)' }} />

        {slice.length === 0 ? (
          <div className="hc-card hc-empty">{emptyMessage || 'Nothing to show yet.'}</div>
        ) : (
          <>
            {/* wide screens */}
            <div className="hc-tablewrap">
              <table className="hc-table">
                <thead>
                  <tr>
                    {columns.map(c => <th key={c.field} scope="col">{c.label}</th>)}
                    {action && <th scope="col"><span className="sr-only">Action</span></th>}
                  </tr>
                </thead>
                <tbody>
                  {slice.map((row, i) => (
                    <tr key={start + i}>
                      {columns.map(c => (
                        <td key={c.field} className={c.wide ? 'hc-wide' : undefined}>{this.cell(row, c)}</td>
                      ))}
                      {action && (
                        <td>
                          <button type="button" className="hc-btn hc-btn--small" onClick={() => action.onClick(row)}>
                            {action.label}
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* narrow screens */}
            <div className="hc-cards">
              {slice.map((row, i) => (
                <article className="hc-rowcard" key={start + i}>
                  <dl>
                    {columns.map(c => (
                      <React.Fragment key={c.field}>
                        <dt>{c.label}</dt>
                        <dd>{this.cell(row, c)}</dd>
                      </React.Fragment>
                    ))}
                  </dl>
                  {action && (
                    <button type="button" className="hc-btn" onClick={() => action.onClick(row)}>{action.label}</button>
                  )}
                </article>
              ))}
            </div>
          </>
        )}

        <div style={{ height: 'var(--hc-gap)' }} />

        <div className="hc-pager">
          <span>
            {all.length === 0 ? '0 results' : `Showing ${start + 1}–${Math.min(start + pageSize, all.length)} of ${all.length}`}
          </span>
          <div className="hc-pager-btns">
            <button type="button" className="hc-btn hc-btn--ghost hc-btn--small" disabled={cur === 0}
              onClick={() => this.setState({ page: cur - 1 })}>Previous</button>
            <span>{cur + 1} / {pages}</span>
            <button type="button" className="hc-btn hc-btn--ghost hc-btn--small" disabled={cur >= pages - 1}
              onClick={() => this.setState({ page: cur + 1 })}>Next</button>
          </div>
        </div>
      </section>
    );
  }
}

export default ResponsiveTable;
