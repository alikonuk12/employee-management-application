import {LitElement, html, css} from 'lit';
import {store} from '../app/store.js';
import {
  required,
  email as isEmail,
  phone as isPhone,
  isAdult,
  employmentAfterDob,
} from '../app/validators.js';
import {I18nController, t} from '../app/i18n.js';

class EmployeeForm extends LitElement {
  static properties = {
    mode: {type: String},
    employee: {type: Object},
    _pendingUpdate: {state: true},
  };

  constructor() {
    super();
    this.i18n = new I18nController(this);
    this.mode = 'create';
    this.employee = {};
    this._errors = {};
    this._pendingUpdate = null;
  }

  static styles = css`
    .page {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    form {
      display: grid;
      gap: 24px 32px;
      grid-template-columns: repeat(3, 1fr);
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 16px;
      box-shadow: var(--shadow);
      padding: 32px;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 14px;
    }
    input,
    select {
      padding: 10px 12px;
      border: 1px solid var(--border);
      border-radius: 10px;
    }
    h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 700;
      color: var(--brand);
    }
    .row {
      grid-column: 1/-1;
    }
    .actions {
      display: flex;
      gap: 10px;
    }
    button {
      padding: 10px 14px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: #fff;
      cursor: pointer;
      font-weight: 600;
    }
    .primary {
      background: var(--brand);
      color: #fff;
      border-color: transparent;
    }
    .error {
      color: #b91c1c;
      font-size: 12px;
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
      gap: 10px;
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

    @media (max-width: 720px) {
      form {
        grid-template-columns: 1fr;
      }
    }
  `;

  updated(changed) {
    if (changed.has('employee')) {
      this._errors = {};
    }
  }

  _onInput(e) {
    const {name, value} = e.target;
    this.employee = {...(this.employee || {}), [name]: value};
    this.requestUpdate();
  }

  _validate() {
    const e = this.employee || {};
    const err = {};
    if (!required(e.firstName)) err.firstName = 'v.required';
    if (!required(e.lastName)) err.lastName = 'v.required';
    if (!required(e.email) || !isEmail(e.email)) err.email = 'v.email';
    if (store.emailExists(e.email || '', this.mode === 'edit' ? e.id : null))
      err.email = 'v.uniqueEmail';
    if (!required(e.phone) || !isPhone(e.phone)) err.phone = 'v.phone';
    if (!required(e.dob) || !isAdult(e.dob)) err.dob = 'v.adult';
    if (!required(e.doe) || !employmentAfterDob(e.dob, e.doe))
      err.doe = 'v.dates';
    if (!required(e.department)) err.department = 'v.required';
    if (!required(e.position)) err.position = 'v.required';
    this._errors = err;
    return Object.keys(err).length === 0;
  }

  _submit(ev) {
    ev.preventDefault();
    if (!this._validate()) {
      this.requestUpdate();
      return;
    }
    const payload = {...this.employee};
    if (this.mode === 'create') {
      payload.id = crypto.randomUUID();
      store.add(payload);
      location.assign('/employees');
    } else {
      this._pendingUpdate = payload;
    }
  }

  _confirmUpdate() {
    const p = this._pendingUpdate;
    if (!p) return;
    store.update(p.id, p);
    this._pendingUpdate = null;
    location.assign('/employees');
  }

  _closeModal() {
    this._pendingUpdate = null;
  }

  _f(name, label, type = 'text') {
    const v = (this.employee && this.employee[name]) || '';
    const errKey = this._errors?.[name];
    return html`<label>
      <span>${label}</span>
      <input name=${name} type=${type} .value=${v} @input=${this._onInput} />
      ${errKey ? html`<span class="error">${t(errKey)}</span>` : ''}
    </label>`;
  }

  renderUpdateModal() {
    const e = this._pendingUpdate;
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
          tabindex="0"
          @keydown=${(ev) => {
            if (ev.key === 'Escape') this._closeModal();
          }}
        >
          <div class="dlg-head">
            <div class="dlg-title">${t('common.areYouSure')}</div>
            <button class="close" @click=${this._closeModal}>✕</button>
          </div>
          <div class="dlg-text">
            ${t('form.updateText', {name: `${e.firstName} ${e.lastName}`})}
          </div>
          <div class="dlg-actions">
            <button class="proceed" @click=${this._confirmUpdate}>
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
    const e = this.employee || {};
    return html`
      <section class="page">
        <h2>
          ${this.mode === 'create' ? t('form.addTitle') : t('form.editTitle')}
        </h2>
        <form @submit=${this._submit}>
          ${this._f('firstName', t('form.firstName'))}
          ${this._f('lastName', t('form.lastName'))}
          ${this._f('doe', t('form.doe'), 'date')}
          ${this._f('dob', t('form.dob'), 'date')}
          ${this._f('phone', t('form.phone'), 'tel')}
          ${this._f('email', t('form.email'), 'email')}

          <label>
            <span>${t('form.department')}</span>
            <select
              name="department"
              .value=${e.department || ''}
              @change=${this._onInput}
            >
              <option value=""></option>
              <option value="Analytics">Analytics</option>
              <option value="Tech">Tech</option>
            </select>
            ${this._errors?.department
              ? html`<span class="error">${t(this._errors.department)}</span>`
              : ''}
          </label>

          <label>
            <span>${t('form.position')}</span>
            <select
              name="position"
              .value=${e.position || ''}
              @change=${this._onInput}
            >
              <option value=""></option>
              <option value="Junior">Junior</option>
              <option value="Medior">Medior</option>
              <option value="Senior">Senior</option>
            </select>
            ${this._errors?.position
              ? html`<span class="error">${t(this._errors.position)}</span>`
              : ''}
          </label>

          <div class="row actions">
            <button type="submit" class="primary">${t('common.save')}</button>
            <button type="button" @click=${() => history.back()}>
              ${t('common.cancel')}
            </button>
          </div>
        </form>
      </section>
      ${this.renderUpdateModal()}
    `;
  }
}

customElements.define('employee-form', EmployeeForm);
