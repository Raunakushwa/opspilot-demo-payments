import assert from 'node:assert/strict';
import { test } from 'node:test';

import { authorise } from '../src/authorise.js';

test('records the charge and gives the connection back', async () => {
  let released = false;
  const db = {
    connect: async () => ({ query: async () => {}, release: () => (released = true) }),
  };
  const network = { authorise: async () => ({ status: 'APPROVED' }) };

  const result = await authorise({ id: 'ch_1' }, { db, network });

  assert.equal(result.status, 'APPROVED');
  assert.equal(released, true);
});
