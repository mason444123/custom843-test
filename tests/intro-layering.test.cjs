const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
test('intro curtain layers above fixed cookie and ticket panels, and does not intercept clicks',()=>{
 const s=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
 const value=sel=>{const m=s.match(new RegExp(sel.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*\\{([^}]*)\\}')); assert.ok(m,sel);return m[1]};
 const z=sel=>Number((value(sel).match(/z-index\s*:\s*(\d+)/)||[])[1]);
 assert.ok(z('.curtain')>z('.ticket-float'),'curtain must overlay ticket');
 assert.ok(z('.curtain')>z('.cookie-note'),'curtain must overlay cookie banner');
 assert.match(value('.curtain'),/pointer-events\s*:\s*none/);
});
