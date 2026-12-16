'use strict';
const fs=require('node:fs'),path=require('node:path');
function vendor(){
  const root=path.resolve(__dirname,'../vendor');
  const read=f=>fs.readFileSync(path.join(root,f),'utf8').trimEnd();
  const modules=fs.readdirSync(path.join(root,'QRCode')).filter(f=>f.endsWith('.js')).sort().map(f=>
    JSON.stringify('./'+f.slice(0,-3))+':function(require,module){\n'+read('QRCode/'+f)+'\n}').join(',\n');
  return '/* QRCode for JavaScript via qrcode-terminal 0.12.0 (Gord Tanner).\n'+read('MIT.txt')+'\n'+read('Apache-2.0.txt')+'\n*/\n'+
    'const OrbitQRCode=(()=>{const modules={'+modules+'};const cache={};function req(k){if(!cache[k]){cache[k]={exports:{}};modules[k](req,cache[k]);}return cache[k].exports;}return req("./index");})();\n';
}
module.exports=vendor;
