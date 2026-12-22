const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
test('cookie accept button shrinks about 30% without changing notice',()=>{
 const m=html.match(/\.cookie-note__accept\s*\{([^}]+)\}/);assert.ok(m);
 assert.match(m[1],/font-size\s*:\s*7\.7px/);
 assert.match(m[1],/padding\s*:\s*5\.6px\s+8\.4px/);
});
test('brand motion eases to scrolling target and settles',()=>{
 const start=html.indexOf('    // Scroll progress is clamped;');
 const end=html.indexOf('    let projectRevealsStarted',start);
 assert.ok(start>=0&&end>start,'brand logic present');
 const source=html.slice(start,end);
 let frame,progress=0, reduced=false;
 const brand={style:{setProperty(_k,v){progress=Number(v)}},classList:{toggle(){}}};
 const window={scrollY:0,matchMedia(){return {get matches(){return reduced},addEventListener(){}}},addEventListener(){}};
 const document={getElementById(){return {offsetHeight:800}}};
 let rafCount=0; const requestAnimationFrame=fn=>{frame=fn;return ++rafCount};
 const ctx=vm.createContext({window,document,siteBrand:brand,requestAnimationFrame,Math});
 vm.runInContext(source,ctx);
 assert.equal(progress,0);
 window.scrollY=200;vm.runInContext('requestBrandMotion()',ctx);
 assert.ok(frame,'scroll schedules animation');frame();
 assert.ok(progress>0&&progress<0.7,'first frame moves gently, not an instant jump');
 for(let i=0;i<100&&progress<1;i++){assert.ok(frame);frame()}
 assert.equal(progress,1,'animation settles at target');
 window.scrollY=0;vm.runInContext('requestBrandMotion()',ctx);frame();
 assert.ok(progress>0&&progress<1,'return is smooth');
 for(let i=0;i<100&&progress>0;i++)frame();
 assert.equal(progress,0,'returns to initial position');
 reduced=true;window.scrollY=200;vm.runInContext('requestBrandMotion()',ctx);frame();assert.equal(progress,1,'reduced motion goes immediately to docked');
});
