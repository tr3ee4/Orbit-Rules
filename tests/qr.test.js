const test=require('node:test'),a=require('node:assert/strict'),G=require('../src/gallery'),Q=require('../src/qr'),P=require('../src/preview');
test('Only valid GitHub public paths',()=>{
  for(const s of ['https://fake.org/A/B','a/b?token=secret','a/../b','a/b#c','x/..','x/','https://github.com/bad/wrong/extra'])
    a.equal(Q.locationFor(s,'main'),'');
  for(const s of ['..','a/b','release?x','@','main.'])a.equal(Q.locationFor('o/n',s),'');
  a.equal(Q.locationFor('https://github.com/a/b.git','main'),'https://raw.githubusercontent.com/a/b/main/dist/');
});
test('Nine import QRs and nine fallback QRs',()=>{
  for(const plain of [false,true]){
    const base=Q.locationFor('demo/orbit','a'.repeat(40));
    const pack=G.cards(base,plain);
    a.equal(new Set(pack.map(p=>p.payload)).size,9);
    for(const p of pack){
      a.equal(p.payload,(plain?'':Q.scheme)+base+'Orbit-'+p.id+'.conf');
      a.match(Q.svg(p.payload),/M4 4h1v1h-1z/);
    }
  }
});
test('LAN preview restricts interfaces and file access',()=>{
  const ip='192.168.0.7',host=ip+':8211',n={wifi:[{address:ip}]};
  a.equal(P.selectIP(null,n),ip);
  a.throws(()=>P.selectIP('0.0.0.0',n));a.throws(()=>P.selectIP('127.0.0.1',n));
  a.throws(()=>P.selectIP('',{...n,ethernet:[{address:'10.0.1.1'}]}));
  const files=P.buildMap('http://'+host+'/random/');a.equal(files.size,9);
  const run=P.handler(files,host);
  function call(url,method='GET',address=ip,target=host){
    let status;
    run({socket:{remoteAddress:address},headers:{host:target},url,method},{writeHead(code){status=code;},end(){}});
    return status;
  }
  const u='/random/Orbit-Balanced.conf';
  a.equal(call(u),200);a.equal(call(u,'HEAD'),200);a.equal(call(u,'POST'),404);
  a.equal(call(u,'GET','1.1.1.1'),404);a.equal(call(u,'GET',ip,'example.com'),404);
  for(const bad of ['/','/random/../README.md','/random/','/Orbit-Balanced.conf',u+'?x'])a.equal(call(bad),404);
});
