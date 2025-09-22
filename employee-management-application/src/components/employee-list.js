import {LitElement, html, css} from 'lit';
import {Router} from '@vaadin/router';
import {store} from '../app/store.js';
import {paginate, debounce} from '../app/util.js';
import {I18nController, t} from '../app/i18n.js';

class EmployeeList extends LitElement {
  static properties = {
    view: {type: String},
    q: {type: String},
    page: {type: Number},
    per: {type: Number},
    _pendingDelete: {state: true},
  };

  constructor() {
    super();
    this.i18n = new I18nController(this);
    this.view = 'list';
    this.q = '';
    this.page = 1;
    this.per = 8;
    this._pendingDelete = null;
    this._unsub = store.subscribe(() => this.requestUpdate());
    this._onSearch = debounce((val) => {
      this.q = String(val ?? '').trim();
      this.page = 1;
    }, 250);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsub?.();
  }

  static styles = css`
    h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 700;
      color: var(--brand);
    }
    .page {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .titlebar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .right {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    input[type='search'] {
      width: 280px;
      max-width: 42vw;
      padding: 8px 12px;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: #fff;
    }
    .viewbtn {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: #fff;
      display: grid;
      place-items: center;
      cursor: pointer;
    }
    .viewbtn[aria-pressed='true'] {
      outline: 2px solid var(--brand-600);
      outline-offset: -2px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }
    .card {
      border: 1px solid var(--border);
      border-radius: 12px;
      background: #fff;
      box-shadow: var(--shadow);
      padding: 14px;
    }
    .rows {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px 18px;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .label {
      color: #9aa0a6;
      font-size: 12px;
      font-weight: 600;
    }
    .value {
      color: #2a2a2a;
      font-size: 14px;
      font-weight: 600;
    }

    .actions {
      display: flex;
      gap: 10px;
      margin-top: 12px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: #fff;
      cursor: pointer;
      font-weight: 600;
      font-size: 13px;
    }
    .btn svg {
      width: 16px;
      height: 16px;
    }
    .edit {
      color: #4b5563;
    }
    .edit:hover {
      background: #f3f4f6;
    }
    .delete {
      background: var(--brand);
      color: #fff;
      border-color: transparent;
    }
    .delete:hover {
      background: var(--brand-600);
    }

    table {
      width: 100%;
      border-collapse: collapse;
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 16px;
      box-shadow: var(--shadow);
      overflow: hidden;
    }
    th,
    td {
      padding: 14px 12px;
      border-bottom: 1px solid var(--border);
      text-align: left;
    }
    th {
      color: #9aa0a6;
      font-weight: 600;
      font-size: 13px;
    }
    td {
      color: #2a2a2a;
      font-size: 14px;
    }
    tbody tr:hover {
      background: #fafafa;
    }
    .icon {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      display: grid;
      place-items: center;
      border: 1px solid var(--border);
      background: #fff;
      cursor: pointer;
    }
    .icon svg {
      width: 16px;
      height: 16px;
      fill: var(--brand);
    }

    .pager {
      display: flex;
      justify-content: center;
      gap: 8px;
      align-items: center;
      padding: 18px 6px;
      color: #8f959d;
    }
    .dot,
    .chev {
      width: 32px;
      height: 32px;
      border-radius: 999px;
      display: grid;
      place-items: center;
      cursor: pointer;
    }
    .active {
      background: var(--brand);
      color: #fff;
    }
    .chev {
      border: 1px solid var(--border);
      background: #fff;
    }
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.35);
      display: grid;
      place-items: center;
      z-index: 50;
    }
    .dialog {
      width: min(440px, 92vw);
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 12px;
      box-shadow: var(--shadow);
      padding: 16px;
    }
    .dlg-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
    }
    .dlg-title {
      font-weight: 700;
      color: #111;
    }
    .close {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: #fff;
      display: grid;
      place-items: center;
      cursor: pointer;
    }
    .dlg-text {
      color: #6b7280;
      font-size: 14px;
      margin: 10px 0 14px;
    }
    .dlg-actions {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 32px;
    }
    .proceed {
      flex: 1;
      padding: 10px 12px;
      border-radius: 8px;
      border: none;
      background: var(--brand);
      color: #fff;
      font-weight: 700;
      cursor: pointer;
    }
    .cancel {
      flex: 1;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: #fff;
      font-weight: 700;
      cursor: pointer;
    }
    .proceed:hover {
      background: var(--brand-600);
    }
    .cancel:hover {
      background: #f3f4f6;
    }

    @media (max-width: 960px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }
    @media (max-width: 760px) {
      th:nth-child(5),
      td:nth-child(5),
      th:nth-child(6),
      td:nth-child(6) {
        display: none;
      }
      .rows {
        grid-template-columns: 1fr;
      }
      input[type='search'] {
        width: 52vw;
      }
    }
  `;

  get _filtered() {
    const q = this.q.trim().toLowerCase();
    const all = store.getState().employees;
    if (!q) return all;
    return all.filter((e) =>
      [
        e.firstName,
        e.lastName,
        e.email,
        e.department,
        e.position,
        e.phone,
      ].some((v) =>
        String(v || '')
          .toLowerCase()
          .includes(q)
      )
    );
  }

  _gotoEdit(id) {
    Router.go(`/employees/${id}/edit`);
  }

  _askDelete(emp) {
    this._pendingDelete = emp;
  }

  _closeModal() {
    this._pendingDelete = null;
  }

  _confirmDelete() {
    const id = this._pendingDelete?.id;
    if (!id) return;
    store.remove(id);
    const {total} = paginate(this._filtered, this.page, this.per);
    if (this.page > total) this.page = total;
    this._pendingDelete = null;
  }

  renderToolbar() {
    return html`
      <div class="titlebar">
        <h2>${t('list.title')}</h2>
        <div class="right">
          <input
            type="search"
            placeholder="${t('common.search')}"
            .value=${this.q}
            @input=${(e) => this._onSearch(e.target.value)}
          />
          <button
            class="viewbtn"
            aria-pressed=${this.view === 'list'}
            @click=${() => {
              this.view = 'list';
              this.per = 8;
              this.page = 1;
            }}
            title="List View"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M4 6h16v2H4zM4 11h16v2H4zM4 16h16v2H4z" />
            </svg>
          </button>
          <button
            class="viewbtn"
            aria-pressed=${this.view === 'table'}
            @click=${() => {
              this.view = 'table';
              this.per = 10;
              this.page = 1;
            }}
            title="Table View"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" />
            </svg>
          </button>
        </div>
      </div>
    `;
  }

  renderList(items) {
    return html`
      <div class="grid">
        ${items.map(
          (e) => html`
            <article class="card">
              <div class="rows">
                ${this._f(t('list.firstName'), e.firstName)}
                ${this._f(t('list.lastName'), e.lastName)}
                ${this._f(t('list.doe'), this._fmtDate(e.doe))}
                ${this._f(t('list.dob'), this._fmtDate(e.dob))}
                ${this._f(t('list.phone'), e.phone)}
                ${this._f(t('list.email'), e.email)}
                ${this._f(t('list.department'), e.department)}
                ${this._f(t('list.position'), e.position)}
              </div>
              <div class="actions">
                <button class="btn edit" @click=${() => this._gotoEdit(e.id)}>
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25Zm14.71-9.21c.39-.39.39-1.03 0-1.42L15.37 3.3a1 1 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.84Z"
                    />
                  </svg>
                  ${t('list.edit')}
                </button>
                <button class="btn delete" @click=${() => this._askDelete(e)}>
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path
                      fill="currentColor"
                      d="M9 3v1H4v2h16V4h-5V3H9zm2 5v10h2V8h-2zm-4 0v10h2V8H7zm8 0v10h2V8h-2zM5 6v14c0 1.1.9 2 2 
         2h10c1.1 0 2-.9 2-2V6H5z"
                    />
                  </svg>
                  ${t('list.delete')}
                </button>
              </div>
            </article>
          `
        )}
      </div>
    `;
  }

  renderTable(items) {
    return html`
      <table>
        <thead>
          <tr>
            <th>${t('list.firstName')}</th>
            <th>${t('list.lastName')}</th>
            <th>${t('list.doe')}</th>
            <th>${t('list.dob')}</th>
            <th>${t('list.phone')}</th>
            <th>${t('list.email')}</th>
            <th>${t('list.department')}</th>
            <th>${t('list.position')}</th>
            <th>${t('list.actions')}</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(
            (e) => html`
              <tr>
                <td>${e.firstName}</td>
                <td>${e.lastName}</td>
                <td>${this._fmtDate(e.doe)}</td>
                <td>${this._fmtDate(e.dob)}</td>
                <td>${e.phone}</td>
                <td>${e.email}</td>
                <td>${e.department}</td>
                <td>${e.position}</td>
                <td style="display:flex; gap:8px;">
                  <button
                    class="icon"
                    title="${t('list.edit')}"
                    @click=${() => this._gotoEdit(e.id)}
                  >
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z"
                      />
                    </svg>
                  </button>
                  <button
                    class="icon"
                    title="${t('list.delete')}"
                    @click=${() => this._askDelete(e)}
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <path
                        d="M9 3v1H4v2h16V4h-5V3H9zm2 5v10h2V8h-2zm-4 0v10h2V8H7zm8 0v10h2V8h-2zM5 6v14c0 1.1.9 2 2 
         2h10c1.1 0 2-.9 2-2V6H5z"
                      />
                    </svg>
                  </button>
                </td>
              </tr>
            `
          )}
        </tbody>
      </table>
    `;
  }

  _f(label, value) {
    return html`<div class="field">
      <span class="label">${label}</span
      ><span class="value">${value || '-'}</span>
    </div>`;
  }
  _fmtDate(d) {
    if (!d) return '-';
    const x = new Date(d);
    return isNaN(x) ? d : x.toLocaleDateString();
  }

  renderPager(total, page) {
    const go = (p) => () => {
      this.page = Math.min(Math.max(1, p), total);
    };
    return html`
      <div class="pager">
        <div class="chev" @click=${go(page - 1)}>&lsaquo;</div>
        ${[...Array(Math.min(5, total))].map((_, i) => {
          const p = i + 1;
          return html`<div
            class="dot ${p === page ? 'active' : ''}"
            @click=${go(p)}
          >
            ${p}
          </div>`;
        })}
        ${total > 5
          ? html`<span class="dots">…</span>
              <div class="dot" @click=${go(total)}>${total}</div>`
          : ''}
        <div class="chev" @click=${go(page + 1)}>&rsaquo;</div>
      </div>
    `;
  }

  renderDeleteModal() {
    const e = this._pendingDelete;
    if (!e) return null;
    return html`
      <div
        class="overlay"
        @click=${(ev) => {
          if (ev.target === ev.currentTarget) this._closeModal();
        }}
      >
        <div
          class="dialog"
          @keydown=${(ev) => {
            if (ev.key === 'Escape') this._closeModal();
          }}
          tabindex="0"
        >
          <div class="dlg-head">
            <div class="dlg-title">${t('common.areYouSure')}</div>
            <button class="close" @click=${this._closeModal}>✕</button>
          </div>
          <div class="dlg-text">
            ${t('list.deleteText', {
              name: `${e.firstName} ${e.lastName}`,
            })}
          </div>
          <div class="dlg-actions">
            <button class="proceed" @click=${this._confirmDelete}>
              ${t('common.proceed')}
            </button>
            <button class="cancel" @click=${this._closeModal}>
              ${t('common.cancel')}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  render() {
    const {items, total, page} = paginate(this._filtered, this.page, this.per);
    return html`
      <section class="page">
        ${this.renderToolbar()}
        ${this.view === 'list'
          ? this.renderTable(items)
          : this.renderList(items)}
        ${this.renderPager(total, page)}
      </section>
      ${this.renderDeleteModal()}
    `;
  }
}

customElements.define('employee-list', EmployeeList);
