const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');

test('home loads an unobtrusive ambient effect without affecting other pages', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /assets\/custom\/winterfall\.js\?v=/);
  assert.match(html, /assets\/custom\/home-ambient\.js\?v=/);
  assert.ok(html.indexOf('winterfall.js') < html.indexOf('home-ambient.js'));
  for (const page of ['past-events.html', 'upcoming-events.html', 'kazan.html', 'spb.html', 'moscow.html', 'shop.html']) {
    assert.doesNotMatch(fs.readFileSync(path.join(root, page), 'utf8'), /home-ambient\.js|winterfall\.js/);
  }
});

test('ambient setup uses a restrained nonblocking dots preset', () => {
  let options;
  const source = fs.readFileSync(path.join(root, 'assets/custom/home-ambient.js'), 'utf8');
  const canvas = {style: {}, classList: {add() {}}, setAttribute() {}};
  const context = {
    window: {Winterfall: {create(o) { options=o; return {}; }}},
    document: {querySelector() { return canvas; }},
  };
  vm.runInNewContext(source, context);
  assert.ok(options, 'Winterfall initialized');
  assert.ok(options.particleCount >= 100 && options.particleCount <= 140, 'visible but bounded particle count');
  assert.ok(options.maxSize >= 4 && options.maxSize <= 5, 'visible particles');
  assert.ok(options.speed >= 0.9 && options.speed <= 1.3, 'visible gentle motion');
  assert.ok(Number(canvas.style.opacity) >= 0.9, 'stronger contrast');
  assert.equal(options.interactive, false);
  assert.equal(options.burst, false);
  assert.equal(options.controls, false);
  assert.equal(options.respectReducedMotion, true);
  assert.ok(options.customDesigns && typeof options.customDesigns.dot === 'function');
  assert.equal(options.shape, 'dot');
});
