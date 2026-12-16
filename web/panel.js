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
    add(label,'span',n); checks.set(n,c);
  }
  for(const [k,v] of Object.entries(E.filters)) add(el('filter'),'option',v).value=k;
  function choose(p,keep=false) {
    current=p;
    for(const [k,b] of buttons) b.setAttribute('aria-pressed',String(k===p.id));
    for(const [n,c] of checks) c.checked=p.set.includes(n);
    el('filter').value=p.filter; el('fall').value=p.geo?'geo':'direct';
    if(!keep)el('extra').value=''; render();
  }
  function probe(){
    try {
      if(!result) throw Error('请先修正自定义配置。');
      const a=E.inspect(result,el('host').value);
      el('result').textContent=(a.uncertain?'远程清单未命中时，':'')+a.path;
      el('line').textContent=a.line;
    } catch(e) {el('result').textContent=e.message;el('line').textContent='';}
  }
  function url(){
    const repo=el('owner').value.trim(), ref=el('ref').value.trim();
    const ok=/^[a-zA-Z0-9-]+\/[\w.-]+$/.test(repo)&&!/\/\.{1,2}$/.test(repo)&&/^[a-zA-Z0-9_-][\w.-]*$/.test(ref);
    el('copyurl').disabled=!ok||custom||!result;
    el('url').textContent=custom?'自定义配置仅在本机生成。':!ok?'请填写 owner/repository 和有效的版本标识。':
      'https://raw.githubusercontent.com/'+repo+'/'+ref+'/dist/'+file;
  }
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
  if(owner&&location.pathname.split('/')[1])el('owner').value=owner[1]+'/'+location.pathname.split('/')[1];
  choose(E.presets[0]);root.querySelector('.or-body').hidden=false;
})();
