// Lightweight UI contract checks, no browser or internet required.
const vm=require('node:vm'),fs=require('node:fs'),test=require('node:test'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/../index.html','utf8');
class Item{
  constructor(){this.children=[];this.value='';this.classList={toggle(){}};}
  append(x){this.children.push(x);}
  setAttribute(k,v){this[k]=v;}
  click(){this.onclick();}
  removeAttribute(k){delete this[k];}
  replaceChildren(){this.children=[];}
  remove(){}
}
function start(){
  const items=new Map([...source.matchAll(/ id="([^"]+)"/g)].map(m=>[m[1],new Item()]));
  const get=k=>items.get('or-'+k);
  get('data').textContent=source.match(/type="application\/json">(.+?)<\/script>/)[1];
  get('host').value='chatgpt.com'; get('ref').value='main';
  const root=items.get('shadowrocket-rules'), body={hidden:true};
  root.querySelectorAll=()=>[];root.querySelector=()=>body;
  const document={getElementById:k=>items.get(k),createElement:tag=>{
    const item=new Item();
    if(tag==='a')item.onclick=()=>body.filename=item.download;
    return item;
  }};
  const js=source.split('<script>')[1].split('</script>')[0];
  vm.runInNewContext(js,{document,location:{hostname:'example.github.io',pathname:'/Orbit/'},Blob,
    URL:{createObjectURL(blob){body.blob=blob;return 'blob:local';}},setTimeout(){}});
  return {get,body};
}
test('Selector initializes and all nine profile exports match dist byte for byte',async()=>{
  const {get,body}=start();
  assert.equal(body.hidden,false);assert.equal(get('profiles').children.length,9);
  assert.equal(get('result').textContent,'AI → PROXY');
  for(const button of get('profiles').children){
    button.click(); get('download').click();
    assert.equal(await body.blob.text(),fs.readFileSync(__dirname+'/../dist/'+body.filename,'utf8'));
    assert.equal(get('url').textContent,'https://raw.githubusercontent.com/example/Orbit/main/dist/'+body.filename);
  }
});
test('Custom changes and error states never expose a stale download',()=>{
  const {get}=start();
  get('extra').value='chatgpt.com DIRECT';get('extra').oninput();
  assert.equal(get('result').textContent,'DIRECT');assert.equal(get('copyurl').disabled,true);
  get('extra').value='bad-input';get('extra').oninput();
  assert.equal(get('download').disabled,true);assert.equal(get('source').value,'');
  get('reset').click();assert.equal(get('download').disabled,false);
  get('profiles').children[2].click();assert.equal(get('result').textContent,'DIRECT');
  get('host').value='youtube.com';get('host').oninput();assert.equal(get('result').textContent,'Video → PROXY');
});
test('QR mode, gallery export, version changes and stale-code removal',async()=>{
  const {get,body}=start();
  assert.equal(get('qrbox').hidden,false);
  assert.equal(get('install').href,'shadowrocket://config/add/'+get('url').textContent);
  const src=get('qrcode').src;assert.ok(src.startsWith('data:image/svg+xml'));
  get('kind').value='url';get('kind').onchange();assert.notEqual(get('qrcode').src,src);
  get('sheet').click();assert.equal((await body.blob.text()).match(/<svg /g).length,9);
  get('owner').value='';get('owner').oninput();assert.equal(get('qrbox').hidden,true);
  assert.equal(get('qrcode').src,undefined);assert.equal(get('install').href,undefined);
  get('owner').value='https://github.com/example/Orbit';get('ref').value='release-2';get('ref').oninput();
  assert.match(get('url').textContent,/Orbit\/release-2\/dist/);
  get('extra').value='test.example DIRECT';get('extra').oninput();
  assert.equal(get('qrcode').src,undefined);assert.equal(get('copyurl').disabled,true);
});
test('Switching input updates all nine comparison cards without modifying the download',()=>{
 const {get}=start();
 get('matrix').open=true;get('matrix').ontoggle();
 const cells=()=>get('compare').children;
 assert.equal(cells().length,9);
 assert.equal(cells()[1].children[1].textContent,'AI → PROXY');
 get('host').value='drive.google.com';get('host').oninput();
 assert.equal(cells()[1].children[1].textContent,'DIRECT');
 assert.equal(cells()[4].children[1].textContent,'Storage → PROXY');
 assert.equal(get('filename').textContent,'Orbit-Balanced.conf');
});
