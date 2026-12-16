'use strict';
const OrbitGallery=(()=>{
  const E=typeof OrbitEngine!=='undefined'?OrbitEngine:require('./engine');
  const Q=typeof OrbitQR!=='undefined'?OrbitQR:require('./qr');
  function cards(base,plain=false) {
    return E.presets.map(p=>({...p,...Q.card(base+'Orbit-'+p.id+'.conf',p.id,plain)}));
  }
  const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  function html(base,plain=false,local=false){
    const body=cards(base,plain).map(p=>`<article>
    <h2>${p.title}</h2><small>${p.id}</small>
    <a class="code" href="${escape(p.link)}" aria-label="导入 ${p.id}">${Q.svg(p.payload)}</a>
    <div class="buttons"><a href="${escape(p.link)}">打开小火箭</a><a href="${escape(p.raw)}">配置原文</a></div>
    </article>`).join('\n');
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Orbit Rules · 扫码导入</title><style>
    *{box-sizing:border-box}body{margin:0 auto;padding:28px 16px;max-width:1000px;background:#f0f6f6;color:#153748;font:15px/1.55 system-ui,sans-serif}
    header{background:#123a4b;color:#fff;padding:22px 25px;border-radius:18px;margin-bottom:16px}header b{letter-spacing:2px;font-size:12px;color:#8ee6d5}
    h1{font-size:26px;margin:6px 0}p{margin:6px 0}main{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
    article{background:white;text-align:center;padding:18px 10px;border:1px solid #c8dddf;border-radius:16px;break-inside:avoid}
    h2{font-size:18px;margin:0}small{display:block;color:#336966;font-weight:600;letter-spacing:.5px}
    svg{display:block;width:100%;max-width:246px;height:auto;margin:6px auto}.buttons{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}
    a{color:#12675c;text-underline-offset:4px}footer{font-size:13px;overflow-wrap:anywhere;margin-top:16px}code{font-size:12px}
    @media(max-width:750px){main{grid-template-columns:1fr 1fr}}@media(max-width:510px){main{grid-template-columns:1fr}}
    @page{size:A4 portrait;margin:10mm}@media print{body{max-width:none;padding:0;background:white;font-size:10pt}header{background:white;color:#173f53;padding:0;margin:0 0 4mm}header b{color:#12675c}h1{font-size:16pt}main{grid-template-columns:repeat(3,1fr);gap:3mm}article{padding:2mm}h2{font-size:11pt}svg{width:47mm;margin:1mm auto 0}.buttons{display:none}footer{margin-top:3mm;font-size:9pt}}
    </style></head><body><header><b>ORBIT RULES　/　${E.version}</b>
    <h1>${local?'局域网试用 · ':''}${plain?'配置直链二维码':'Shadowrocket 扫码导入'}</h1>
    <p>${plain?'扫码读取地址，复制后在「配置 → ＋」下载。':'用 iPhone 相机扫码或轻点图片，核对来源后允许打开 Shadowrocket。'} 保留原配置，一次选一份。</p>
    </header><main>${body}</main><footer><p>${local?'仅在可信的家庭网络内试用。临时 HTTP 地址未加密，服务停止即失效，请勿分发。':'核对仓库与版本，确认文件已公开且可下载。'} <code>${escape(base)}</code></p>
    <p>选「使用配置」，全局路由选择「配置」。二维码不含节点或订阅。专属模式中未命中流量直连。Extended 还会下载第三方域名表。</p></footer></body></html>`;
  }
  return {html,cards};
})();
if(typeof module!=='undefined')module.exports=OrbitGallery;
