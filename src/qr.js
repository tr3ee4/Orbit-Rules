'use strict';
// Only public GitHub paths are accepted here. Nothing is sent to a QR service.
const OrbitQR = (()=>{
  const QR=typeof OrbitQRCode!=='undefined'?OrbitQRCode:require('../vendor/QRCode');
  const scheme='shadowrocket://config/add/';
  function locationFor(value,ref) {
    let repo=value.trim().replace(/^https:\/\/github\.com\//i,'').replace(/\/$/,'').replace(/\.git$/,'');
    const parts=repo.split('/');
    if(parts.length!==2||!/^[a-zA-Z0-9][a-zA-Z0-9-]{0,38}$/.test(parts[0])||
      !/^[\w.-]{1,100}$/.test(parts[1])||/^\.{1,2}$/.test(parts[1])||
      !/^[\w-][\w.-]{0,99}$/.test(ref)||ref.includes('..')||ref.endsWith('.')) return '';
    return 'https://raw.githubusercontent.com/'+repo+'/'+ref+'/dist/';
  }
  function encode(str) {
    if(!/^[\x21-\x7e]{1,600}$/.test(str))throw Error('Use an ASCII URL, up to 600 bytes.');
    const qr=new QR(0,0); // auto-size, ECC M
    qr.addData(str);qr.make();
    return qr.modules;
  }
  function svg(str) {
    const m=encode(str),w=m.length+8;
    let path='';
    m.forEach((row,y)=>row.forEach((v,x)=>{if(v)path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';}));
    return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w*12+'" height="'+w*12+'" viewBox="0 0 '+w+' '+w+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path fill="#061f2b" d="'+path+'"/></svg>';
  }
  function image(str){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(str));}
  function card(raw,id,plain){
    return {id,raw,link:scheme+raw,payload:plain?raw:scheme+raw};
  }
  return {scheme,locationFor,encode,svg,image,card};
})();
if(typeof module!=='undefined') module.exports=OrbitQR;
