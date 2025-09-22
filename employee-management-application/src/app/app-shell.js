import {LitElement, html, css} from 'lit';
import {Router} from '@vaadin/router';
import './nav-menu.js';
import {store} from './store.js';

export class AppShell extends LitElement {
  static styles = css`
    :host {
      display: grid;
      min-height: 100vh;
      grid-template-rows: auto 1fr;
    }
    main {
      width: calc(100% - 32px);
      padding: 16px;
    }
  `;

  firstUpdated() {
    const outlet = this.renderRoot.querySelector('#outlet');
    const router = new Router(outlet);
    router.setRoutes([
      {path: '/', redirect: '/employees'},
      {
        path: '/employees',
        action: async () => {
          await import('../components/employee-list.js');
          const el = document.createElement('employee-list');
          return el;
        },
      },
      {
        path: '/employees/new',
        action: async () => {
          await import('../components/employee-form.js');
          const el = document.createElement('employee-form');
          el.mode = 'create';
          el.employee = {};
          return el;
        },
      },
      {
        path: '/employees/:id/edit',
        action: async (ctx, commands) => {
          await import('../components/employee-form.js');
          const id = ctx.params.id;
          const emp = store.getState().employees.find((e) => e.id === id);
          if (!emp) return commands.redirect('/employees');

          const el = document.createElement('employee-form');
          el.mode = 'edit';
          el.employee = {...emp};
          return el;
        },
      },

      {path: '(.*)', redirect: '/employees'},
    ]);
  }

  render() {
    return html`
      <nav-menu></nav-menu>
      <main><div id="outlet"></div></main>
    `;
  }
}

customElements.define('app-shell', AppShell);
