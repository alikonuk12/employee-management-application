import {expect} from '@open-wc/testing';
import {t, setLang} from '../src/app/i18n.js';

describe('i18n', () => {
  it('English translation works', () => {
    setLang('en');
    expect(t('common.save')).to.equal('Save');
  });

  it('Turkish translation works', () => {
    setLang('tr');
    expect(t('common.save')).to.equal('Kaydet');
  });
});
