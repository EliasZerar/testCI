import assert from 'node:assert';
import { calcul } from './index.js';

assert.strictEqual(calcul(), 2);

console.log('Test réussi');
