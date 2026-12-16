(()=>{
  'use strict';
  const E=OrbitEngine, data=JSON.parse(document.getElementById('or-data').textContent);
  const root=document.getElementById('shadowrocket-rules');
  const el=k=>document.getElementById('or-'+k);
  const add=(container,tag,text)=>{const n=document.createElement(tag);n.textContent=text;container.append(n);return n;};
  let current, result, file, custom;
  const checks=new Map(), buttons=new Map();
  for(const p of E.presets) {
    const b=add(el('profiles'),'button',p.title);
    b.type='button'; add(b,'small',p.id);
    b.onclick=()=>choose(p,true); buttons.set(p.id,b);
  }
  for(const n of E.names) {
    const label=add(el('groups'),'label',''), c=add(label,'input','');
    c.type='checkbox'; c.onchange=render; label.title=E.groups[n];
    const info=add(label,'span',n);
    add(info,'small',E.groups[n]+' · '+data.rows.filter(x=>x[2]===n).length);
    checks.set(n,c);
  }
  for(const [k,v] of Object.entries(E.filters)) add(el('filter'),'option',v).value=k;
  function choose(p,keep=false) {
    current=p;
    for(const [k,b] of buttons) b.setAttribute('aria-pressed',String(k===p.id));
    for(const [n,c] of checks) c.checked=p.set.includes(n);
    el('filter').value=p.filter; el('fall').value=p.geo?'geo':'direct';
    if(!keep)el('extra').value=''; render();
  }
  const snapshots=new Map();
  function compare(){
    const box=el('compare');
    if(!el('matrix').open)return;
    box.replaceChildren();
    try {
      for(const p of E.presets){
        if(!snapshots.has(p.id))snapshots.set(p.id,E.compile(data,p));
        const a=E.inspect(snapshots.get(p.id),el('host').value);
        const cell=add(box,'div','');add(cell,'b',p.id);
        const route=a.path.startsWith('CN →')?'按 GeoIP 判断':a.path;
        add(cell,'span',route+(a.uncertain?' *':''));
        cell.title=a.line;
        cell.setAttribute('data-route',a.path.includes('REJECT')?'reject':a.path.endsWith('DIRECT')?'direct':'proxy');
      }
    } catch(e){box.textContent=e.message;}
  }
  el('matrix').ontoggle=compare;
  function probe(){
    compare();
    try {
      if(!result) throw Error('请先修正自定义配置。');
      const a=E.inspect(result,el('host').value);
      el('result').textContent=(a.uncertain?'远程清单未命中时，':'')+a.path;
      el('line').textContent=a.line;
    } catch(e) {el('result').textContent=e.message;el('line').textContent='';}
  }
  let active=null,base='',plain=false;
  function url(){
    const repo=el('owner').value.trim();
    base=OrbitQR.locationFor(repo,el('ref').value.trim());
    plain=el('kind').value==='url';
    active=null;
    const warning=custom||!result?'自定义设置没有对应的公开地址。请下载本地 .conf，或恢复预设后再扫码。':
      !repo?'尚未配置公开仓库。发布前可直接下载 .conf，或使用源码包中的局域网试用工具。':
      !base?'请检查仓库主页和版本。不要输入订阅、访问令牌或含参数的链接。':'';
    el('qrnotice').textContent=warning;el('qrnotice').hidden=!warning;
    el('qrbox').hidden=!!warning;el('copyurl').disabled=!!warning;
    if(warning){
      el('url').textContent='';el('qrcode').removeAttribute('src');
      for(const k of ['install','check'])el(k).removeAttribute('href');
      return;
    }
    active=OrbitQR.card(base+file,current.id,plain);
    el('url').textContent=active.raw;
    el('install').href=active.link;el('check').href=active.raw;
    el('qrname').textContent=current.title+' · '+active.id;
    el('qrmode').textContent=plain?'HTTPS · 配置直链':'Shadowrocket · 扫码导入';
    el('how').textContent=plain?'用相机扫描并复制地址，在「配置 → ＋」中粘贴并下载。':
      '用 iPhone 相机扫码，按提示打开 Shadowrocket。若未唤起，请切换为备用码，或直接复制配置地址。';
    el('qrcode').src=OrbitQR.image(active.payload);
    el('qrcode').alt=active.id+' '+el('qrmode').textContent;
  }
  function saveBlob(name,blob) {
    const link=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=link;a.download=name;root.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(link),30000);
  }
  el('kind').onchange=url;
  el('sheet').onclick=()=>{
    if(!active)return;
    saveBlob('Orbit-'+(plain?'URL':'Import')+'-9.html',new Blob([OrbitGallery.html(base,plain)],{type:'text/html;charset=utf-8'}));
  };
  el('svg').onclick=()=>{
    if(!active)return;
    saveBlob('Orbit-'+active.id+(plain?'-URL':'-Import')+'.svg',new Blob([OrbitQR.svg(active.payload)],{type:'image/svg+xml'}));
  };
  el('png').onclick=()=>{
    if(!active)return;
    const code=OrbitQR.encode(active.payload),canvas=document.createElement('canvas'),s=16;
    const name='Orbit-'+active.id+(plain?'-URL':'-Import')+'.png';
    canvas.width=canvas.height=(code.length+8)*s;
    const ctx=canvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#061f2b';code.forEach((row,y)=>row.forEach((v,x)=>{if(v)ctx.fillRect((x+4)*s,(y+4)*s,s,s);}));
    canvas.toBlob(b=>{if(b)saveBlob(name,b);else el('status').textContent='保存失败，请改用 SVG。';},'image/png');
  };
  function render(){
    const set=E.names.filter(n=>checks.get(n).checked), filter=el('filter').value, geo=el('fall').value==='geo', extra=el('extra').value;
    custom=String(set)!==String(current.set)||filter!==current.filter||geo!==current.geo||!!extra.trim();
    const id=custom?'Custom':current.id;
    file='Orbit-'+id+'.conf';
    el('desc').classList.toggle('or-warn',['strict','extended'].includes(filter));
    el('desc').textContent=custom?
      '自定义 · '+set.length+' 个服务组 · '+E.filters[filter]+' · '+(geo?'未命中时按国内 IP 判断':'未命中时直连')+
      (filter==='extended'?'。需联网加载第三方清单。':filter==='strict'?'。可能影响登录。':''):
      current.description;
    try{
      result=E.compile(data,{set,filter,geo,id},extra);
      el('status').textContent='';
    }catch(e){result=null;el('status').textContent=e.message;}
    el('source').value=result?.text||'';
    el('download').disabled=el('copy').disabled=!result;
    el('count').textContent=result?result.rules.length+' 条规则 · '+result.groupsOut.length+' 个分组':'配置无效';
    el('filename').textContent=file;
    probe();url();
  }
  async function copy(text,isURL=false){
    try{await navigator.clipboard.writeText(text);el('status').textContent='已复制'+(isURL?'配置 URL':'配置全文')+'。';}
    catch {
      if(isURL){const r=document.createRange();r.selectNodeContents(el('url'));const s=getSelection();s.removeAllRanges();s.addRange(r);}
      else{el('view').open=true;el('source').focus();el('source').select();}
      el('status').textContent='浏览器未允许自动复制，请手动复制选中的内容。';
    }
  }
  el('download').onclick=()=>{
    if(!result)return;
    const a=document.createElement('a'), link=URL.createObjectURL(new Blob([result.text],{type:'application/octet-stream'}));
    a.href=link;a.download=file;root.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(link),30000);
    el('status').textContent='已请求下载。如浏览器未保存文件，请复制配置全文。';
  };
  el('copy').onclick=()=>copy(result.text);
  el('copyurl').onclick=()=>copy(el('url').textContent,true);
  el('reset').onclick=()=>choose(current);
  el('host').oninput=probe;
  el('owner').oninput=el('ref').oninput=url;
  el('filter').onchange=el('fall').onchange=el('extra').oninput=render;
  for(const b of root.querySelectorAll('.or-samples button')) b.onclick=()=>{el('host').value=b.textContent;probe();};
  const owner=location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
  if(owner&&/^[\w.-]+$/.test(location.pathname.split('/')[1]||'')&&!/\.html?$/i.test(location.pathname.split('/')[1]))el('owner').value=owner[1]+'/'+location.pathname.split('/')[1];
  if(data.repo){el('owner').value=data.repo;el('ref').value=data.ref;}
  choose(E.presets[0]);root.querySelector('.or-body').hidden=false;
})();
