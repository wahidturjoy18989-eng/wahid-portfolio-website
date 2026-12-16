import test from 'node:test';
import assert from 'node:assert/strict';
import {hasValidationErrors, validateContactForm} from './validation';

test('rejects empty contact form fields with clear field errors', () => {
  const errors = validateContactForm({
    name: '',
    email: '',
    businessType: '',
    message: '',
  });
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.message);
});

test('rejects invalid email and overly short message', () => {
  const errors = validateContactForm({
    name: 'Amina',
    email: 'not-an-email',
    businessType: 'Retail Shop',
    message: 'Hi',
  });
  assert.equal(hasValidationErrors(errors), true);
  assert.equal(errors.name, undefined);
  assert.ok(errors.email);
  assert.ok(errors.message);
});

test('accepts valid contact submission', () => {
  const errors = validateContactForm({
    name: 'Amina Okafor',
    email: 'amina@example.com',
    businessType: 'Local Bakery',
    message: 'I need a fast mobile website with a WhatsApp order button.',
  });
  assert.equal(hasValidationErrors(errors), false);
});
