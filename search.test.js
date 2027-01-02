const assert = require('node:assert/strict');
const { matches } = require('./dist/search.js');
const data = require('./dist/resources.json');
function find(query, area = 'DMV', topic = 0) {
  return data.filter(item => matches(item, area, query, topic));
}

assert.equal(find('').length, data.length);
assert.equal(new Set(data.map(item => item.url)).size, data.length);
for (const area of ['MD', 'DC', 'VA']) {
  const results = find('English conversation', area, 2);
  assert.equal(results.length, 1);
  assert.deepEqual(find('እንግሊዝኛ ውይይት።', area, 2), results);
}
assert.equal(find("Prince George's").length, 1);
assert.equal(find('resume', 'DC', 3).length, 1);
assert.equal(find('ስራ', 'VA', 3).length, 1);
assert.deepEqual(find('ሥራ'), find('ስራ'));
assert.equal(find('clinic', 'MD', 4).length, 1);
assert.equal(find('English conversation', 'VA', 3).length, 0);
console.log('Search checks passed');
