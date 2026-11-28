import {existsSync, readFileSync, appendFileSync} from 'node:fs';
import {spawnSync, spawn} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const app=path.join(root,'apps/3d-brain');
if(Number(process.versions.node.split('.')[0])<22) throw new Error('Node.js 22 or newer is required.');
const run=(args,cwd=root)=>{const result=spawnSync(process.execPath,args,{cwd,stdio:'inherit'}); if(result.error) throw result.error; if(result.status!==0) process.exit(result.status||1);};
if(!existsSync(app)) {
 run(['.claude/skills/3d-brain/scripts/scaffold.mjs','--root',root,'--config',path.join(root,'brand/brain.preset.json')]);
}
const css=path.join(app,'style.css');
const marker='/* Automations Bae theme;';
if(!readFileSync(css,'utf8').includes(marker)) appendFileSync(css,'\n'+readFileSync(path.join(root,'brand/brain-theme.css'),'utf8'));
run(['build.mjs'],app);
if(process.argv.includes('--build-only')) process.exit(0);
const child=spawn(process.execPath,['serve.mjs'],{cwd:app,stdio:'inherit'});
for(const sig of ['SIGINT','SIGTERM']) process.on(sig,()=>child.kill(sig));
child.on('error',e=>{console.error(e.message);process.exitCode=1;});
child.on('exit',code=>{process.exitCode=code||0;});
