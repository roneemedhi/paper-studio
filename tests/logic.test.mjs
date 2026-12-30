import test from'node:test';import assert from'node:assert';import{paperSvg}from'../logic.js';test('paper',()=>{assert.match(paperSvg('graph',8,'#000',36),/<svg/);assert.match(paperSvg('dot',8,'#000',36),/circle/)})
import fs from'node:fs';
test('release fixes: inline logic, initial state, no stretched theme pill',()=>{
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.match(html,/#theme\{align-self:flex-start/);
 assert.doesNotMatch(html,/from'\.\/logic\.js'/);
 assert.match(html,/© Ronee Medhi/);
});
