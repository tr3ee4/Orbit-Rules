// Refresh the panel in an existing manual, or insert at <!-- ORBIT:START -->.
const fs=require('node:fs'), {panel,load}=require('./build');
const [input,output,repo,ref='main']=process.argv.slice(2);
if(!input||!output||input===output)throw Error('Usage: node src/embed.js input.html output.html [owner/repository] [ref]');
const start='<!-- ORBIT:START -->', end='<!-- ORBIT:END -->';
const s=fs.readFileSync(input,'utf8');
if(s.split(start).length!==2||s.split(end).length>2||(s.includes(end)&&s.indexOf(end)<s.indexOf(start)))throw Error('Check Orbit markers');
const tail=s.includes(end)?s.split(end)[1]:s.split(start)[1];
const data=load();
if(repo){
  if(!require('./qr').locationFor(repo,ref))throw Error('Invalid public GitHub target');
  data.repo=repo;data.ref=ref;
}
fs.writeFileSync(output,s.split(start)[0]+start+'\n'+panel(data)+end+tail,{flag:'wx'});
