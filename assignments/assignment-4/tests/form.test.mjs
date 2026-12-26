import test from 'node:test';
import assert from 'node:assert/strict';
import { validate } from '../src/auth/form.ts';

test('signup validates name, email, length and exact confirmation', () => {
  const value = ' '.repeat(2) + 'a'.repeat(6);
  const form = { signup: true, name: ' Student ', email: ' test@example.invalid ', password: value, confirmation: value };
  assert.equal(validate(form), undefined);
  for (const change of [{ name: ' ' }, { email: 'a@b' }, { password: value.trim() }, { confirmation: value.trim() }]) {
    assert.ok(validate({ ...form, ...change }));
  }
  assert.equal(validate({ ...form, signup: false, name: '', confirmation: '', password: value.trim() }), undefined);
  assert.ok(validate({ ...form, signup: false, password: '' }));
});

import { identity } from '../src/auth/identity.ts';

test('missing or unexpected metadata and invalid creation dates are safe', () => {
  assert.deepEqual(identity({ user_metadata: { full_name: {} } }), {
    name: 'Campus shopper', initials: 'CS', joined: 'Date unavailable', email: 'Email unavailable',
  });
  assert.equal(identity({ user_metadata: { full_name: '  Test   Shopper  ' } }).initials, 'TS');
});
