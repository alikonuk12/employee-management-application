import {expect} from '@open-wc/testing';
import {store} from '../src/app/store.js';
import {resetStorage} from './_utils.js';

describe('store (localStorage persist)', () => {
  beforeEach(() => {
    resetStorage();
    const s = store.getState();
    for (const e of [...s.employees]) store.remove(e.id);
  });

  it('add / update / remove, and email uniqueness', () => {
    const id1 = 't1';
    const id2 = 't2';

    store.add({id: id1, email: 'a@a.com', firstName: 'Ada'});
    expect(store.emailExists('a@a.com')).to.be.true;

    store.add({id: id2, email: 'b@b.com', firstName: 'Bob'});
    expect(store.getState().employees).to.have.length(2);

    store.update(id1, {email: 'c@c.com'});
    expect(store.emailExists('c@c.com')).to.be.true;
    expect(store.emailExists('a@a.com')).to.be.false;

    store.remove(id2);
    expect(store.getState().employees).to.have.length(1);
  });
});
