import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validate} from './validate.mjs';
const source = JSON.parse(readFileSync(new URL('../projects/first-light/timing.json', import.meta.url)));
test('sample has continuous frame coverage', () => assert.doesNotThrow(() => validate(source)));
test('rejects gaps, overlaps and duplicate shot IDs', () => {
 for (const alter of [x => x.shots[1].start++, x => x.shots[1].start--, x => x.shots[1].id = x.shots[0].id]) {
   const data = structuredClone(source); alter(data); assert.throws(() => validate(data));
 }
});
