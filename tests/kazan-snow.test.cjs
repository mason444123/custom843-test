const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const root=path.join(__dirname,'..');
test('snow cap decorates only the Kazan card and does not intercept interaction',()=>{
 const s=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const m=s.match(/#city-kazan::before\s*\{([^}]+)\}/);assert.ok(m,'Kazan snow pseudo-element');
 assert.match(m[1],/pointer-events\s*:\s*none/);assert.match(m[1],/position\s*:\s*absolute/);assert.match(m[1],/kazan-snow-rounded\.webp\?v=/);
 assert.ok(fs.existsSync(path.join(root,'assets/custom/kazan-snow-rounded.webp')),'rounded snow asset exists');
 assert.doesNotMatch(s,/#event-romantuqie::before\s*\{/);
 assert.match(s,/#city-kazan\s*\{[^}]*position\s*:\s*relative/);
});
