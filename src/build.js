'use strict';
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto'), E=require('./engine');
const root=path.resolve(__dirname,'..');
function read(file) {return fs.readFileSync(path.join(root,file),'utf8');}
function load(){
  const sources=Object.fromEntries([...E.names,'Ads','Tracking'].map(n=>[n,read('rules/'+n+'.txt')]));
  const rows=E.parse(sources);
  const protectedHosts=E.lines(read('rules/Protected.txt'));
  if(new Set(protectedHosts).size!==protectedHosts.length)throw Error('Duplicate protected host');
  for(const d of protectedHosts){
    E.exceptions(d+' DIRECT');
    const hit=rows.filter(([t,v])=>d===v||(t==='DOMAIN-SUFFIX'&&d.endsWith('.'+v)));
    if(!hit.length || hit.some(x=>!E.names.includes(x[2])))throw Error('Check protected host '+d);
  }
  return {rows,protectedHosts,base:E.lines(read('rules/Overrides.txt')).join('\n')};
}
function panel(data) {
  const json=JSON.stringify(data).replaceAll('<','\\u003c');
  return '<style>\n'+read('web/panel.css')+'</style>\n'+read('web/panel.html').replaceAll('{{VERSION}}',E.version)+
    '<script id="or-data" type="application/json">'+json+'</script>\n<script>\n'+require('./vendor')()+read('src/qr.js')+'\n'+read('src/engine.js')+'\n'+read('src/gallery.js')+'\n'+read('web/panel.js')+'</script>\n';
}
const intro=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Orbit Rules · Shadowrocket 配置选择器</title>
<style>body{margin:0 auto;width:min(94%,970px);font:16px/1.8 system-ui,sans-serif;background:#f2f6f7;color:#183c4b}main{padding:0 0 40px}footer{padding:0 14px 20px}footer h2{font-size:19px}footer a{color:#12655d}footer li{margin-bottom:6px}footer code{overflow-wrap:anywhere}</style></head><body><main>`;
const outro=`<footer><h2>如何使用</h2><ol>
<li>先备份原配置，在 Shadowrocket 首页添加自己的节点或订阅。除 AdBlock 外，请确认需要的节点可用。</li>
<li>将 .conf 存到「文件」。打开「配置 → 从云导入」，选择本地或云盘中的文件。也可在「配置 → ＋」下载已发布的配置 URL。点文件并选择「使用配置」，首页「全局路由」选择「配置」，再重新连接。</li>
<li>启用对应分组时，AI 和 Video 默认使用 PROXY。如需不同节点，在 AIExit 和 VideoExit 分别选好节点，再把 AI 和 Video 指向对应出口组。Research 可选 ResearchExit，其他服务可共用 OtherExit。</li>
<li>查看客户端连接记录。若页面加载异常，先切回原配置对照。请遵守所在地、所在网络及平台的使用要求。</li></ol>
<p>Extended 仅附加 <a href="https://github.com/blackmatrix7/ios_rule_script/tree/master/rule/Shadowrocket/AdvertisingLite">blackmatrix7 的 AdvertisingLite 域名表</a>，导入后由客户端获取。其他预设无需下载远程清单。未开启 HTTPS 解密，不提供地区或服务可用性保证。</p>
</footer></main></body></html>\n`;
function build(data=load()){
  const products={}, report={version:E.version,domains:data.rows.length,profiles:{}};
  report.byGroup=Object.fromEntries([...E.names,'Ads','Tracking'].map(n=>[n,data.rows.filter(row=>row[2]===n).length]));
  report.protectedHosts=data.protectedHosts.length;
  for(const p of E.presets) {
    const c=E.compile(data,p), name='Orbit-'+p.id+'.conf';
    products['dist/'+name]=c.text;
    report.profiles[p.id]={file:name,groups:c.groupsOut.length,rules:c.rules.length,services:p.set,filter:p.filter,geo:p.geo,remote:p.filter==='extended'};
  }
  products['index.html']=intro+panel(data)+outro;
  products['dist/manifest.json']=JSON.stringify(report,null,2)+'\n';
  products['dist/SHA256SUMS']=Object.keys(products).sort().map(f=>crypto.createHash('sha256').update(products[f]).digest('hex')+'  '+f+'\n').join('');
  return products;
}
if(require.main===module) {
  const files=build();
  fs.mkdirSync(path.join(root,'dist'),{recursive:true});
  for (const [f,body] of Object.entries(files)){
    if(process.argv.includes('--check')){
      if(read(f)!==body) throw Error('Stale output: '+f);
    }else fs.writeFileSync(path.join(root,f),body);
  }
  const wanted=Object.keys(files).filter(f=>f.startsWith('dist/')).sort();
  if(JSON.stringify(fs.readdirSync(path.join(root,'dist')).sort().map(f=>'dist/'+f))!==JSON.stringify(wanted))throw Error('Unexpected file in dist/');
  console.log(E.presets.length+' profiles, '+load().rows.length+' domain entries; '+(process.argv.includes('--check')?'verified':'built'));
}
module.exports={load,build,panel};
