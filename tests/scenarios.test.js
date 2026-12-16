'use strict';
const test=require('node:test'),a=require('node:assert/strict'),E=require('../src/engine'),B=require('../src/build');
const data=B.load(),profiles=Object.fromEntries(E.presets.map(p=>[p.id,E.compile(data,p)]));
function path(id,d){return E.inspect(profiles[id],d).path;}
const examples={
 'mail.google.com':'Mail','outlook.office365.com':'Mail','smtp.office365.com':'Mail','drive.google.com':'Storage',
 'drive.usercontent.google.com':'Storage','dropbox.com':'Storage','translate.google.com':'Translate','api.deepl.com':'Translate',
 'maps.google.com':'Travel','www.booking.com':'Travel','www.flightradar24.com':'Travel','www.trip.com':'Travel',
 'www.khanacademy.org':'Research','www.biorender.com':'Research','www.brenda-enzymes.org':'Research','www.muse.ai':'AI',
 'githubcopilot.com':'AI','oaistatsig.com':'AI','www.tver.jp':'Video','www.dazn.com':'Video','www.jupyter.org':'Developer',
 'downloads.example.org':null,'guzzoni.apple.com':'AppleAI','cp4.cloudflare.com':'AppleAI','apple-relay.fastly-edge.com':'AppleAI',
 'swcdn.apple.com':'Updates','download.windowsupdate.com':'Updates','time.apple.com':'Apple','www.deepseek.com':'Domestic',
 'ads.csdn.net':'Ads','api.example.org':null,'www.google.com':'Google'
};
for(const [d,g] of Object.entries(examples))test('Scenario '+d,()=>{
  if(g===null)return a.equal(path('Selective',d),'DIRECT');
  const v=g+' → '+(g==='Ads'?'REJECT':E.direct.includes(g)?'DIRECT':'PROXY');
  a.equal(path('Balanced',d),v);
  a.equal(path('Selective',d),v);
});
test('Every group is present in the correct preset, only where enabled',()=>{
  for(const p of E.presets){
    const groups=profiles[p.id].groupsOut.map(x=>x.split(' = ')[0]);
    for(const g of E.names)a.equal(groups.includes(g),p.set.includes(g),p.id+' '+g);
  }
  for(const h of ['mail.google.com','drive.google.com','translate.google.com'])a.match(path('Study',h),/PROXY$/);
  for(const h of ['maps.google.com','swcdn.apple.com','youtube.com'])a.equal(path('Study',h),'DIRECT');
  a.equal(path('Privacy','telemetry.visualstudio.com'),'Tracking → REJECT');
  a.equal(path('Balanced','telemetry.visualstudio.com'),'Developer → PROXY');
  a.ok(profiles.Study.groupsOut.some(s=>s.startsWith('Research = select,PROXY,ResearchExit,DIRECT,')));
});
test('All protected hosts precede optional remote block list without forcing direct',()=>{
  for(const d of data.protectedHosts){
    const value=E.inspect(profiles.Extended,d);
    a.equal(value.uncertain,false,d);a.equal(value.path,path('Balanced',d),d);
    a.doesNotMatch(value.path,/REJECT/);
  }
  a.ok(E.inspect(profiles.Extended,'random.accounts.google.com').uncertain);
  const custom=E.compile(data,E.presets.at(-1),'accounts.google.com REJECT');
  a.equal(E.inspect(custom,'accounts.google.com').path,'REJECT');
});
test('Exceptions can target an enabled group, never a missing one',()=>{
  const c=E.compile(data,E.presets[0],'api.example.org AI\nswcdn.apple.com Video');
  a.equal(E.inspect(c,'api.example.org').path,'AI → PROXY');
  a.equal(E.inspect(c,'swcdn.apple.com').path,'Video → PROXY');
  a.equal(c.rules.filter(x=>x.startsWith('DOMAIN,swcdn.apple.com,')).length,1);
  a.throws(()=>E.compile(data,E.presets[1],'api.example.org Video'));
  a.throws(()=>E.compile(data,E.presets[1],'api.example.org AI,REJECT'));
  a.equal(E.inspect(c,'localhost').path,'DIRECT');
});
test('Exact matches do not include child domains',()=>{
  a.equal(path('Balanced','a.swcdn.apple.com'),'Apple → DIRECT');
  a.equal(path('Balanced','a.ads.csdn.net'),'Domestic → DIRECT');
});
test('Release metadata agrees with the generator and included profiles',()=>{
 const fs=require('node:fs'),root=__dirname+'/../';
 const readme=fs.readFileSync(root+'README.md','utf8');
 const manifest=JSON.parse(fs.readFileSync(root+'dist/manifest.json','utf8'));
 a.equal(manifest.version,E.version);
 a.ok(readme.includes('v'+E.version));
 a.ok(readme.includes(E.names.length+' 个服务分组'));
 a.equal(manifest.domains,data.rows.length);
 a.equal(manifest.protectedHosts,data.protectedHosts.length);
 for(const p of E.presets){
  const info=manifest.profiles[p.id];
  a.deepEqual(info.services,p.set);
  a.ok(readme.includes('dist/'+info.file));
  a.ok(profiles[p.id].text.startsWith('# Orbit Rules '+E.version+' | '+p.id+' |'));
 }
});
