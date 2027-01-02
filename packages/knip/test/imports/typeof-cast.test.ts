import assert from 'node:assert/strict';
import test from 'node:test';
import { main } from '../../src/index.ts';
import baseCounters from '../helpers/baseCounters.ts';
import { createOptions } from '../helpers/create-options.ts';
import { resolve } from '../helpers/resolve.ts';

const cwd = resolve('fixtures/imports/typeof-cast');

test('Find exports read from a value typed as `typeof import()`', async () => {
  const options = await createOptions({ cwd });
  const { issues, counters } = await main(options);

  for (const name of ['destructured', 'bound', 'member', 'annotated']) {
    assert.deepEqual(Object.keys(issues.exports[`server/${name}.ts`]), ['unused']);
  }

  assert.deepEqual(counters, {
    ...baseCounters,
    exports: 4,
    processed: 5,
    total: 5,
  });
});
