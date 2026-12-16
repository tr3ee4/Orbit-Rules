'use strict';
const fs=require('node:fs'), path=require('node:path'),Q=require('./qr'),G=require('./gallery');
const [repo,ref='main',target='qr']=process.argv.slice(2),base=repo&&Q.locationFor(repo,ref);
if(!base)throw Error('Usage: node src/qrpack.js owner/repository [ref] [new-folder]');
fs.mkdirSync(target);
const save=(name,s)=>fs.writeFileSync(path.join(target,name),s,{flag:'wx'});
for(const plain of [false,true]){
  const prefix=plain?'URL':'Import';
  save(prefix+'.html',G.html(base,plain));
  let md='# Orbit Rules · '+(plain?'配置直链':'扫码导入')+'\n\n请先备份配置。二维码不含线路。仓库地址为 '+base+'\n\n| 场景 | 场景 | 场景 |\n|---|---|---|\n';
  G.cards(base,plain).forEach((c,i)=>{
    const name=prefix+'-'+c.id+'.svg';
    save(name,Q.svg(c.payload)+'\n');
    md+='| [![二维码]('+name+')]('+c.raw+')<br>**'+c.id+'** · '+c.title+' '+(i%3===2?'|\n':'');
  });
  save(prefix+'.md',md);
}
console.log('QR pack:',target,base);
