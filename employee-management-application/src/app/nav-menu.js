import {LitElement, html, css} from 'lit';
import {I18nController, t, setLang} from '../app/i18n.js';

class NavMenu extends LitElement {
  constructor() {
    super();
    this.i18n = new I18nController(this);
  }

  static styles = css`
    header {
      display: flex;
      align-items: center;
      gap: 14px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 10px 16px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
    }
    .logo {
      width: 40px;
    }
    nav {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 14px;
    }
    a {
      text-decoration: none;
      padding: 6px 10px;
      border-radius: 10px;
      color: #3a3a3a;
    }
    a:hover {
      background: #f3f4f6;
    }
    .add {
      color: var(--brand);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .flags {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    button.flag-btn {
      border: none;
      background: transparent;
      padding: 0;
      cursor: pointer;
      display: grid;
      place-items: center;
    }
    img.flag {
      width: 24px;
      height: 16px;
      border-radius: 3px;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.1);
    }
    .flag-btn[aria-pressed='true'] img.flag {
      outline: 2px solid var(--brand);
      outline-offset: 1px;
    }
  `;

  _isTR() {
    return (document.documentElement.getAttribute('lang') || 'en')
      .toLowerCase()
      .startsWith('tr');
  }

  _setTR() {
    setLang('tr');
  }
  _setEN() {
    setLang('en');
  }

  render() {
    const isTR = this._isTR();
    return html`
      <header>
        <div class="brand">
          <img src="/public/logo.svg" alt="Türkçe" class="logo" />
          <span>${t('nav.brand') || 'Employee Management'}</span>
        </div>
        <nav>
          <a href="/employees">${t('nav.employees')}</a>
          <a class="add" href="/employees/new">${t('nav.addNew')}</a>
          <div class="flags">
            <button
              class="flag-btn"
              aria-pressed=${String(isTR)}
              @click=${this._setTR}
              title="Türkçe"
            >
              <img src="/public/flags/tr.svg" alt="Türkçe" class="flag" />
            </button>
            <button
              class="flag-btn"
              aria-pressed=${String(!isTR)}
              @click=${this._setEN}
              title="English"
            >
              <img src="/public/flags/us.svg" alt="English" class="flag" />
            </button>
          </div>
        </nav>
      </header>
    `;
  }
}

customElements.define('nav-menu', NavMenu);
