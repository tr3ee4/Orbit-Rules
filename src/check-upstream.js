// Read only. Never merges external data or changes shipped files.
const {remote,lines}=require('./engine');
async function main(){
  const res=await fetch(remote,{signal:AbortSignal.timeout(30000),redirect:'error'});
  if(!res.ok)throw Error('HTTP '+res.status);
  const rows=lines(await res.text());
  if(rows.length<100 || rows.some(s=>s.includes(',')||s.includes('<')) ||
     rows.filter(s=>/^\.?[a-z0-9_.-]+\.[a-z0-9-]+$/i.test(s)).length<rows.length*0.95)
    throw Error('Unexpected response: review AdvertisingLite manually');
  console.log('Remote availability and format check only:',rows.length,'entries');
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
