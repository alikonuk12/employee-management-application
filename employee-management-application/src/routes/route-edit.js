import {LitElement, html} from 'lit';
import {store} from '../app/store.js';
import '../components/employee-form.js';

class RouteEdit extends LitElement {
  static properties = {id: {type: String}};

  constructor() {
    super();
    this.id = location.pathname.split('/')[2];
  }

  render() {
    const emp = store.getState().employees.find((e) => e.id === this.id);

    return html`<employee-form
      .mode=${'edit'}
      .employee=${emp}
    ></employee-form>`;
  }
}

customElements.define('route-edit', RouteEdit);
