import {fixture, html, expect} from '@open-wc/testing';
import '/src/components/employee-list.js';
import {store} from '/src/app/store.js';
import {setLang} from '/src/app/i18n.js';

describe('employee-list delete flow', () => {
  beforeEach(() => {
    const s = store.getState();
    for (const e of [...s.employees]) store.remove(e.id);
    store.add({
      id: 'd1',
      firstName: 'Ali',
      lastName: 'Konuk',
      email: 'ali.konuk@example.com',
    });
    store.add({
      id: 'd2',
      firstName: 'Haydar',
      lastName: 'Konuk',
      email: 'haydar.konuk@example.com',
    });
  });

  it('opens delete modal and confirms deletion', async () => {
    setLang('en');
    const el = await fixture(html`<employee-list></employee-list>`);
    await el.updateComplete;

    const firstRow = el.shadowRoot.querySelector('tbody tr');
    const delBtn =
      firstRow.querySelector('td:last-child .icon[title="Delete"]') ||
      firstRow.querySelectorAll('.icon')[1];
    delBtn.click();
    await el.updateComplete;

    const proceed = el.shadowRoot.querySelector('.overlay .proceed');
    expect(proceed).to.exist;
    proceed.click();
    await el.updateComplete;

    expect(store.getState().employees.length).to.equal(1);
  });
});
