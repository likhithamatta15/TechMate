import test from 'node:test';
import assert from 'node:assert/strict';
import { email, skills, year } from '../src/validators/index.js';
import { checkSkills } from '../src/services/swapRules.js';

test('validators', () => {
  assert.equal(email(' A@B.com '), 'a@b.com');
  assert.throws(() => email('bad'));
  assert.deepEqual(skills(['React', 'react']), ['react']);
  assert.throws(() => year(9));
});

test('swap rules', () => {
  const a = { id: '1', skillsOffered: ['react'] };
  const b = { id: '2', skillsOffered: ['java'] };
  assert.doesNotThrow(() => checkSkills(a, b, 'react', 'java'));
  assert.throws(() => checkSkills(a, a, 'react', 'react'));
  assert.throws(() => checkSkills(a, b, 'java', 'java'));
});
