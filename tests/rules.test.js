'use strict';
const test=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs');
const E=require('../src/engine'), B=require('../src/build'), data=B.load();
const files=B.build(data);
const conf=id=>E.compile(data,E.presets.find(p=>p.id===id));
const route=(id,host)=>E.inspect(conf(id),host).path;
const builtins=new Set(['PROXY','DIRECT','REJECT']);
function check(c){
  const known=new Set(builtins);
  for(const item of c.groupsOut){
    const [name,expr]=item.split(' = ');
    assert.match(name,/^[A-Za-z]+$/);assert(!known.has(name));
    const [type,...choices]=expr.split(',');
    assert.equal(type,'select');
    if(!choices[0].startsWith('policy-regex-filter=')){
      assert.equal(choices.pop(),'policy-select-name='+choices[0]);
      for(const x of choices) assert(known.has(x),'Dangling or circular group '+x);
    }
    known.add(name);
  }
  assert.equal(c.rules.filter(r=>r.startsWith('FINAL,')).length,1);
  assert(c.rules.at(-1).startsWith('FINAL,'));
  for(const r of c.rules) {
    const [t,d,g]=r.split(',');
    assert(['DOMAIN','DOMAIN-SUFFIX','IP-CIDR','IP-CIDR6','GEOIP','DOMAIN-SET','FINAL'].includes(t));
    assert(known.has(t==='FINAL'?d:g),r);
  }
  assert.doesNotMatch(c.text,/^\[(?:MITM|Script|Proxy|URL Rewrite)\]|^update-url/im);
}
for(const p of E.presets) test(p.id+' | integrity and reproducibility',()=>{
  const c=conf(p.id); check(c);
  assert.equal(c.text,fs.readFileSync(__dirname+'/../dist/Orbit-'+p.id+'.conf','utf8'));
  assert.equal(c.text.includes('https://'),p.id==='Extended');
  assert.equal(c.text.includes('GEOIP,CN,DIRECT'),p.geo);
});
const examples={
  'api.openai.com':'AI','gemini.google.com':'AI','api.anthropic.com':'AI','copilot.microsoft.com':'AI',
  'api.githubcopilot.com':'AI','notebooklm.google.com':'AI','tv.apple.com':'Video','music.apple.com':'Music',
  'r1.googlevideo.com':'Video','youtubei.googleapis.com':'Video','www.netflix.com':'Video',
  'docs.google.com':'Office','teams.microsoft.com':'Office','apps.apple.com':'Apple','www.microsoft.com':'Microsoft',
  'pubmed.ncbi.nlm.nih.gov':'Research','www.rcsb.org':'Research','scholar.google.com':'Research',
  'raw.githubusercontent.com':'Developer','developer.apple.com':'Developer','store.steampowered.com':'Gaming',
  'www.bilibili.com':'Domestic','www.bjfu.edu.cn':'Domestic','discord.com':'Messaging','www.reddit.com':'Social',
  'www.google.com':'Google','ads.youtube.com':'Ads','ad.doubleclick.net':'Ads','pos.baidu.com':'Ads',
  'login.microsoftonline.com':'Office','accounts.google.com':'Google','auth.openai.com':'AI',
  'www.gstatic.com':'Google','hm.baidu.com':'Domestic'
};
for(const [host,group] of Object.entries(examples))test(host+' → '+group,()=>{
  assert.equal(route('Balanced',host).split(' ')[0],group);
});
test('Focused profiles, boundary matching and fallback',()=>{
  for(const d of ['example.org','notopenai.com','openai.com.example.org','mychatgpt.com','youtube.com','accounts.google.com'])
    assert.equal(route('AIOnly',d),'DIRECT');
  assert.equal(route('AIOnly','ChatGPT.Com.'),'AI → PROXY');
  assert.equal(route('VideoOnly','chatgpt.com'),'DIRECT');
  assert.equal(route('VideoOnly','video.nflxvideo.net'),'Video → PROXY');
  assert.equal(route('AdBlock','chatgpt.com'),'DIRECT');
  assert.equal(route('AdBlock','ad.doubleclick.net'),'Ads → REJECT');
  assert.equal(route('Clean','ad.doubleclick.net').includes('REJECT'),false);
  assert.equal(route('Privacy','hm.baidu.com'),'Tracking → REJECT');
  assert.equal(route('Study','twitch.tv'),'DIRECT');
  assert.equal(route('Study','www.uniprot.org'),'Research → PROXY');
  assert.equal(route('Selective','example.org'),'DIRECT');
  assert.match(route('Balanced','example.org'),/CN/);
  assert.equal(route('Balanced','printer.local'),'DIRECT');
  assert.equal(E.inspect(conf('Extended'),'example.org').uncertain,true);
});
test('Custom policy references across all single-service and filter combinations',()=>{
  for(const set of [[],...E.names.map(g=>[g]),E.names]) for(const filter of Object.keys(E.filters)) for(const geo of [true,false])
    check(E.compile(data,{id:'Custom',set,filter,geo}));
});
test('Reject syntax injections and ill-formed exceptions',()=>{
  for(const s of ['*.test.org PROXY','foo.test ALLOW','login.test DIRECT\n[MITM]','a.com PROXY\na.com DIRECT','https://a.org REJECT','a.local REJECT','a.com DIRECT,evil'])
    assert.throws(()=>E.exceptions(s));
  assert.throws(()=>E.parse(Object.fromEntries([...E.names,'Ads','Tracking'].map(g=>[g,'duplicate.example']))));
});
test('Exact exception applies before local and remote filters',()=>{
 const c=E.compile(data,E.presets.at(-1),'ad.doubleclick.net DIRECT');
 assert.equal(E.inspect(c,'ad.doubleclick.net').path,'DIRECT');
 assert.equal(E.inspect(c,'nested.ad.doubleclick.net').path,'Ads → REJECT');
});
test('Every listed domain reaches its declared group under Privacy',()=>{
 const c=conf('Privacy');
 for(const [kind,d,g] of data.rows){
   const example=d==='cn'?'ordinary.example.cn':d;
   assert.equal(E.inspect(c,example).path.split(' ')[0],g,d);
 }
});
test('No remote web dependencies',()=>{
 assert.doesNotMatch(files['index.html'],/<script[^>]+src=|\bfetch\(|\bXMLHttpRequest\b|\blocalStorage\b/);
});
