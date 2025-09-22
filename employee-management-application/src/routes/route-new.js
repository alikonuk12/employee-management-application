import {LitElement, html} from 'lit';
import '../components/employee-form.js';
class RouteNew extends LitElement {
  render() {
    return html`<employee-form
      .mode=${'create'}
      .employee=${{}}
    ></employee-form>`;
  }
}

customElements.define('route-new', RouteNew);
