import {fixture, html, expect} from '@open-wc/testing';
import '/src/components/employee-list.js';
import {store} from '/src/app/store.js';

describe('employee-list', () => {
  beforeEach(() => {
    const s = store.getState();
    for (const e of [...s.employees]) store.remove(e.id);
    store.add({
      id: 'e1',
      firstName: 'Ali',
      lastName: 'Konuk',
      email: 'ali.konuk@example.com',
    });
    store.add({
      id: 'e2',
      firstName: 'Haydar',
      lastName: 'Konuk',
      email: 'haydar.konuk@example.com',
    });
  });

  it('filters by setting q (bypass debounce)', async () => {
    const el = await fixture(html`<employee-list></employee-list>`);

    el.q = 'Haydar';
    el.page = 1;
    await el.updateComplete;

    const rows = el.shadowRoot.querySelectorAll('tbody tr');
    expect(rows.length).to.equal(1);
    expect(rows[0].textContent).to.match(/Haydar/);
  });
});
