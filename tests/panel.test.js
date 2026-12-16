// Lightweight UI contract checks, no browser or internet required.
const vm=require('node:vm'),fs=require('node:fs'),test=require('node:test'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/../index.html','utf8');
class Item{
  constructor(){this.children=[];this.value='';this.classList={toggle(){}};}
  append(x){this.children.push(x);}
  setAttribute(k,v){this[k]=v;}
  click(){this.onclick();}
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
