import {fixture, html, expect} from '@open-wc/testing';
import '../src/app/nav-menu.js';
import {t, setLang} from '../src/app/i18n.js';
import {nextTick} from './_utils.js';

describe('nav-menu', () => {
  it('toggles language via flag buttons', async () => {
    setLang('en');
    const el = await fixture(html`<nav-menu></nav-menu>`);
    await el.updateComplete;

    const addLink = el.shadowRoot.querySelector('a.add');
    expect(addLink.textContent.trim()).to.equal(t('nav.addNew'));

    const buttons = el.shadowRoot.querySelectorAll('.flag-btn');
    buttons[0].click();
    await nextTick();
    await el.updateComplete;

    expect(addLink.textContent.trim()).to.equal(t('nav.addNew'));
  });
});
