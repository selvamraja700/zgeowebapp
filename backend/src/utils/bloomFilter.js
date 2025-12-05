// backend/src/utils/bloomFilter.js
// Simple Bloom Filter using npm 'bloom-filters' style logic could be added later;
// here is a lightweight manual version for username checks.

const crypto = require('crypto');

const DEFAULT_SIZE = 1024;

class SimpleBloomFilter {
  constructor(size = DEFAULT_SIZE) {
    this.size = size;
    this.bits = new Array(size).fill(0);
  }

  _hashes(value) {
    const hash1 = crypto.createHash('md5').update(value).digest('hex');
    const hash2 = crypto.createHash('sha1').update(value).digest('hex');
    const h1 = parseInt(hash1.slice(0, 8), 16) % this.size;
    const h2 = parseInt(hash2.slice(0, 8), 16) % this.size;
    return [h1, h2];
  }

  add(value) {
    const [h1, h2] = this._hashes(value);
    this.bits[h1] = 1;
    this.bits[h2] = 1;
  }

  mightContain(value) {
    const [h1, h2] = this._hashes(value);
    return this.bits[h1] === 1 && this.bits[h2] === 1;
  }
}

const usernameBloom = new SimpleBloomFilter();

module.exports = { SimpleBloomFilter, usernameBloom };
