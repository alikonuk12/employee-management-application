import {fixture, html, expect} from '@open-wc/testing';
import '../src/components/employee-form.js';
import {setLang} from '../src/app/i18n.js';
import {nextTick} from './_utils.js';

describe('employee-form', () => {
  it('shows validation errors and re-translates on lang switch', async () => {
    setLang('en');
    const el = await fixture(html`<employee-form></employee-form>`);
    const form = el.shadowRoot.querySelector('form');

    form.dispatchEvent(new Event('submit', {cancelable: true}));
    await el.updateComplete;

    let errs = el.shadowRoot.querySelectorAll('.error');
    expect(errs.length).to.be.greaterThan(0);

    setLang('tr');
    await nextTick();
    await el.updateComplete;

    errs = el.shadowRoot.querySelectorAll('.error');
    const txt = [...errs].map((e) => e.textContent).join(' ');
    expect(/Zorunlu|Geçersiz|olmalı/.test(txt)).to.be.true;
  });
});
