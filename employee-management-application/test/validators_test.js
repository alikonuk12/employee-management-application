import {expect} from '@open-wc/testing';
import {
  required,
  email as isEmail,
  phone as isPhone,
  isAdult,
  employmentAfterDob,
} from '../src/app/validators.js';

describe('validators', () => {
  it('required', () => {
    expect(required('x')).to.be.true;
    expect(required('')).to.be.false;
    expect(required(null)).to.be.false;
  });

  it('email', () => {
    expect(isEmail('a@b.com')).to.be.true;
    expect(isEmail('nope')).to.be.false;
  });

  it('phone', () => {
    expect(isPhone('+90 532 000 00 00')).to.be.true;
    expect(isPhone('abc')).to.be.false;
  });

  it('isAdult (>=18)', () => {
    const now = new Date();
    const adult = new Date(
      now.getFullYear() - 20,
      now.getMonth(),
      now.getDate()
    )
      .toISOString()
      .slice(0, 10);
    const child = new Date(
      now.getFullYear() - 10,
      now.getMonth(),
      now.getDate()
    )
      .toISOString()
      .slice(0, 10);
    expect(isAdult(adult)).to.be.true;
    expect(isAdult(child)).to.be.false;
  });

  it('employmentAfterDob', () => {
    const dob = '1990-01-01';
    expect(employmentAfterDob(dob, '2010-01-01')).to.be.true;
    expect(employmentAfterDob(dob, '1989-12-31')).to.be.false;
  });
});
