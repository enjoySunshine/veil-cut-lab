const test = require('node:test');
const assert = require('node:assert');
const { bboxClip } = require('./');

test('a square inside the window stays put and keeps its name', () => {
  const square = {
    type: 'Feature',
    properties: { name: 'a' },
    geometry: { type: 'Polygon', coordinates: [[[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]]] }
  };
  const cut = bboxClip(square, [-1, -1, 3, 3]);
  assert.deepEqual(cut.geometry.coordinates, [[[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]]]);
  assert.equal(cut.properties.name, 'a');
});
