// Opt-in LAN preview. Never serves directories, the manual, custom input or credentials.
'use strict';
const http=require('node:http'),os=require('node:os'),net=require('node:net'),crypto=require('node:crypto');
const fs=require('node:fs'),path=require('node:path'),E=require('./engine'),G=require('./gallery');
function privateIP(ip){
  return net.isIPv4(ip)&&/^(?:192\.168\.|10\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(ip);
}
function selectIP(wanted,interfaces=os.networkInterfaces()){
  const list=[...new Set(Object.values(interfaces).flat().filter(x=>x&&!x.internal&&privateIP(x.address)).map(x=>x.address))];
  if(wanted&&list.includes(wanted))return wanted;
  if(!wanted&&list.length===1)return list[0];
  throw Error('请选择本机家庭 Wi-Fi 的 IPv4 地址，运行 node src/preview.js 地址。可用地址为 '+(list.join('、')||'无'));
}
function buildMap(base,dist=path.join(__dirname,'../dist')){
  const out=new Map();
  const sums=fs.readFileSync(path.join(dist,'SHA256SUMS'),'utf8').split(/\r?\n/);
  for(const p of E.presets) {
    const name='Orbit-'+p.id+'.conf',file=path.join(dist,name);
    if(!fs.lstatSync(file).isFile()) throw Error('Invalid file '+name);
    const content=fs.readFileSync(file);
    if(!sums.includes(crypto.createHash('sha256').update(content).digest('hex')+'  dist/'+name))throw Error('Hash mismatch '+name);
    out.set(new URL(base).pathname+name,content);
  }
  return out;
}
function handler(files,host){
  return (req,res)=>{
    const ok=privateIP(req.socket.remoteAddress)&&req.headers.host===host&&
      ['GET','HEAD'].includes(req.method)&&files.has(req.url);
    const content=ok?files.get(req.url):Buffer.from('Not found');
    res.writeHead(ok?200:404,{'Content-Type':'text/plain; charset=utf-8','Content-Length':content.length,
      'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Connection':'close'});
    res.end(req.method==='HEAD'?undefined:content);
  };
}
function start(){
  const ip=selectIP(process.argv[2]),nonce=crypto.randomBytes(16).toString('hex');
  const server=http.createServer();
  server.on('error',e=>{console.error(e.message);process.exitCode=1;});
  server.listen(0,ip,()=>{
    try{
      const host=ip+':'+server.address().port,base='http://'+host+'/'+nonce+'/';
      const files=buildMap(base);
      server.on('request',handler(files,host));
      const dir=path.join(__dirname,'../preview');
      fs.mkdirSync(dir,{recursive:true});
      for(const plain of [false,true])fs.writeFileSync(path.join(dir,plain?'URL.html':'Import.html'),G.html(base,plain,true));
      console.log('用电脑浏览器打开 '+path.join(dir,'Import.html')+'。备用直链见 URL.html。');
      console.log('临时服务仅供同一可信家庭网络使用。请勿转发。15 分钟后关闭，或按 Ctrl+C 停止。');
      setTimeout(()=>{server.close();server.closeAllConnections();},15*60*1000).unref();
    }catch(e){server.close();console.error(e.message);process.exitCode=1;}
  });
}
if(require.main===module){try{start();}catch(e){console.error(e.message);process.exitCode=1;}}
module.exports={privateIP,selectIP,buildMap,handler};
