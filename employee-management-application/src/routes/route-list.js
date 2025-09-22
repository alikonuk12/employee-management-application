import {LitElement, html} from 'lit';
import '../components/employee-list.js';

class RouteList extends LitElement {
  render() {
    return html`<employee-list></employee-list>`;
  }
}

customElements.define('route-list', RouteList);
