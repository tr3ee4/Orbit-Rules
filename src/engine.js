/* Orbit Rules | CommonJS + browser, no network access */
'use strict';
const OrbitEngine = (() => {
  const version = '1.0.0-rc.3';
  const groups = {
    AI:'AI 对话与 API', Video:'视频与直播', Music:'音乐与播客', Research:'科研与文献',
    Developer:'开发与代码', Office:'办公与协作', Mail:'电子邮件', Storage:'云盘与文件', Translate:'翻译与词典',
    Travel:'出行与地图', Updates:'系统与软件更新', AppleAI:'Apple 智能与 Siri', Messaging:'即时通信', Social:'社交平台',
    Gaming:'游戏与商店', Google:'Google 服务', Microsoft:'Microsoft 服务', Apple:'Apple 服务', Domestic:'国内服务'
  };
  const names = Object.keys(groups);
  const direct = ['Apple','Domestic','AppleAI','Updates'];
  const remote = 'https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Shadowrocket/AdvertisingLite/AdvertisingLite_Domain.list';
  // "all" enables independent policies, including the direct-by-default groups.
  const presets = [
    ['Balanced','日常分流','all','standard',true,'常用服务分组，国内 IP 直连，其余走节点。'],
    ['AIOnly','AI 专属',['AI'],'standard',false,'仅 AI 清单走节点，适合对话、编程助手和 API。'],
    ['VideoOnly','视频专属',['Video'],'standard',false,'仅视频清单走节点，其他流量默认直连。'],
    ['AdBlock','仅去广告',[],'standard',false,'拦截已知广告，其余直连。无需代理节点参与分流。'],
    ['Study','学习与开发',['AI','Research','Developer','Office','Mail','Storage','Translate'],'standard',false,'AI、科研、开发、办公、邮件、云盘及翻译走节点，娱乐默认直连。'],
    ['Selective','节省流量','all','standard',false,'已列服务按组分流，未列出的域名直连。'],
    ['Privacy','加强隐私','all','strict',true,'在日常分流上增加统计与追踪拦截，可能影响登录。'],
    ['Clean','排查误拦','all','off',true,'保留日常分流，停用广告和追踪拦截。'],
    ['Extended','扩展过滤','all','extended',true,'增加第三方远程广告域名表。需联网，内容会变化。']
  ].map(([id,title,set,filter,geo,description])=>({id,title,set:set==='all'?[...names]:set,filter,geo,description}));
  const filters = {off:'关闭',standard:'标准',strict:'标准 + 追踪',extended:'标准 + 远程'};
  const local = [
    'DOMAIN,localhost,DIRECT','DOMAIN-SUFFIX,local,DIRECT','DOMAIN-SUFFIX,home.arpa,DIRECT',
    'DOMAIN,captive.apple.com,DIRECT',
    ...['127.0.0.0/8','10.0.0.0/8','172.16.0.0/12','192.168.0.0/16','169.254.0.0/16'].map(c=>'IP-CIDR,'+c+',DIRECT,no-resolve'),
    ...['::1/128','fc00::/7','fe80::/10'].map(c=>'IP-CIDR6,'+c+',DIRECT,no-resolve')
  ];
  function host(raw) {
    const h=raw.trim().toLowerCase().replace(/\.$/,'');
    if(h.length>253 || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(h))
      throw Error('请输入完整英文域名，不含网址前缀、路径或端口。');
    return h;
  }
  function lines(raw) {
    return raw.split(/\r?\n/).map(x=>x.trim()).filter(x=>x && !x.startsWith('#'));
  }
  function exceptions(raw,enabled=[]) {
    const seen=new Set();
    return lines(raw).map(line=>{
      const [h,p,...extra]=line.split(/\s+/), d=host(h);
      if(!['DIRECT','PROXY','REJECT',...enabled].includes(p)||extra.length||seen.has(d)||/(^|\.)(local|home\.arpa|captive\.apple\.com)$/.test(d))
        throw Error('请使用唯一的非本地域名，后接 DIRECT、PROXY、REJECT 或已勾选的英文服务组名。');
      seen.add(d);
      return 'DOMAIN,'+d+','+p;
    });
  }
  function parse(sources) {
    const seen=new Set(), rows=[];
    for(const g of [...names,'Ads','Tracking']) {
      const entries=lines(sources[g]);
      if(!entries.length) throw Error('Empty '+g);
      for(const s of entries) {
        const exact=s.startsWith('='), d=exact?s.slice(1):s;
        if(!(g==='Domestic'&&d==='cn') && (host(d)!==d || ['com.cn','co.uk','co.jp','com.au','com.hk','co.in','com.tw','co.nz','org.uk','com.sg','home.arpa'].includes(d)))
          throw Error('Unsafe domain '+s);
        if(seen.has(d)) throw Error('Duplicate '+s);
        seen.add(d);
        rows.push([exact?'DOMAIN':'DOMAIN-SUFFIX',d,g]);
      }
    }
    // Narrow service rules before their parents. Filter layers have independent priority.
    return rows.sort((a,b)=>b[1].split('.').length-a[1].split('.').length || (a[1]<b[1]?-1:1));
  }
  function compile(data,p,extra='') {
    if(!Object.hasOwn(filters,p.filter)||!p.set.every(g=>names.includes(g))||new Set(p.set).size!==p.set.length||
       !/^[A-Za-z]+$/.test(p.id)||typeof p.geo!=='boolean') throw Error('Invalid profile');
    const selected=names.filter(g=>p.set.includes(g));
    const custom=exceptions(data.base+'\n'+extra,selected);
    const groupsOut=[], rules=[...local,...custom];
    const add=(name,choices)=>groupsOut.push(name+' = select,'+choices.join(',')+',policy-select-name='+choices[0]);
    const pool=g=>['AI','Video','Research'].includes(g)?g+'Exit':'OtherExit';
    for(const name of new Set(selected.map(pool))) groupsOut.push(name+' = select,policy-regex-filter=.+');
    if(p.filter!=='off') add('Ads',['REJECT',p.geo?'PROXY':'DIRECT',p.geo?'DIRECT':'PROXY']);
    if(p.filter==='strict') add('Tracking',['REJECT','PROXY','DIRECT']);
    for(const g of selected) add(g,direct.includes(g)?['DIRECT','PROXY',pool(g)]:['PROXY',pool(g),'DIRECT']);
    if(p.geo) add('Fallback',['PROXY','OtherExit','DIRECT'].filter(x=>x!=='OtherExit'||selected.some(g=>pool(g)===x)));
    for(const [t,d,g] of data.rows) {
      if((g==='Ads'&&p.filter!=='off')||(g==='Tracking'&&p.filter==='strict')) {if(t!=='DOMAIN'||!custom.some(x=>x.startsWith('DOMAIN,'+d+',')))rules.push([t,d,g].join(','));}
    }
    const used=new Set(custom.map(x=>x.split(',')[1]));
    if(p.filter==='extended'){
      // Explicit user exceptions and built-in filtering always take priority.
      for(const d of data.protectedHosts){
        if(used.has(d))continue;
        const hit=data.rows.find(([t,v,g])=>selected.includes(g)&&(d===v||(t==='DOMAIN-SUFFIX'&&d.endsWith('.'+v))));
        if(hit){rules.push('DOMAIN,'+d+','+hit[2]);used.add(d);}
      }
      rules.push('DOMAIN-SET,'+remote+',Ads');
    }
    for(const [t,d,g] of data.rows) if(selected.includes(g) && (t!=='DOMAIN'||!used.has(d))) rules.push([t,d,g].join(','));
    if(p.geo) rules.push('GEOIP,CN,DIRECT');
    rules.push('FINAL,'+(p.geo?'Fallback':'DIRECT'));
    const text=[
      '# Orbit Rules '+version+' | '+p.id+' | Shadowrocket',
      '# No nodes, passwords, certificates or scripts. Review before importing.',
      '# Filtering: '+p.filter+' | Local overrides: '+custom.length,
      ...(p.filter==='extended'?['# Loads blackmatrix7 AdvertisingLite domains over HTTPS.']:[]),
      '', '[General]', 'bypass-system = true',
      'skip-proxy = localhost, *.local, 127.0.0.0/8, 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, captive.apple.com',
      'dns-server = system',
      ...(groupsOut.length?['','[Proxy Group]',...groupsOut]:[]),
      '','[Rule]',...rules,''
    ].join('\n');
    return {rules,groupsOut,text};
  }
  // Static first-match preview. Never attempts DNS, GeoIP or external rule evaluation.
  function inspect(config,input) {
    const d=input.trim().toLowerCase().replace(/\.$/,'')==='localhost'?'localhost':host(input);
    let uncertain=false;
    for (const [i,line] of config.rules.entries()) {
      const [t,v,g]=line.split(',');
      if(t==='DOMAIN-SET') {uncertain=true; continue;}
      if(t==='GEOIP') return {path:'CN → DIRECT / 其他 → Fallback → PROXY',line:'需要设备查询 GeoIP',uncertain};
      if(t==='FINAL'||(t==='DOMAIN'&&v===d)||(t==='DOMAIN-SUFFIX'&&(d===v||d.endsWith('.'+v)))) {
        const policy=t==='FINAL'?v:g;
        const def=config.groupsOut.find(x=>x.startsWith(policy+' = '))?.split(',')[1];
        return {path:policy+(def?' → '+def:''),line:'#'+(i+1)+'  '+line,uncertain};
      }
    }
    throw Error('Missing FINAL');
  }
  return {version,groups,names,direct,filters,presets,parse,compile,inspect,lines,remote,exceptions};
})();
if(typeof module!=='undefined') module.exports=OrbitEngine;
