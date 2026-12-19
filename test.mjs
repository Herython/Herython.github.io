import assert from 'node:assert/strict';
import {readdir,readFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import vm from 'node:vm';
const root=fileURLToPath(new URL('./docs/',import.meta.url));
async function walk(dir){const entries=await readdir(dir,{withFileTypes:true});const all=[];for(const e of entries){const p=join(dir,e.name);all.push(...(e.isDirectory()?await walk(p):[p]))}return all}
let count=0;const files=await walk(root);
for(const p of files.filter(x=>x.endsWith('.html'))){const html=await readFile(p,'utf8');assert.ok(html.includes('name="viewport"'));assert.ok(html.includes('id="main"'));assert.ok(html.includes('<title>'));const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,`Duplicate IDs in ${p}`);
 for(const m of html.matchAll(/(?:href|src)="(\/[^"]*|#[^"]*)"/g)){const [url,hash]=m[1].split('#');let target=url?join(root,url):p;const info=await stat(target);if(info.isDirectory())target=join(target,'index.html');await stat(target);if(hash){const text=await readFile(target,'utf8');assert.ok(text.includes('id="'+hash+'"'),`Missing anchor ${m[1]}`)}count++}
}
// Execute the real frontend script with minimal test DOM elements.
class El {
 constructor(value=''){this.value=value;this.textContent='';this.innerHTML='';this.listeners={};this.attrs={};this.dataset={};this.classList={toggle:()=>true,remove:()=>{}}}
 addEventListener(type,fn){this.listeners[type]=fn}
 setAttribute(k,v){this.attrs[k]=v}
 removeAttribute(k){delete this.attrs[k]}
 replaceChildren(){this.innerHTML='';this.textContent=''}
 fire(type='click'){this.listeners[type]?.({target:this})}
}
const elements=Object.fromEntries(['theme','nav','menu','year','ip','prefix','prefix-val','ip-error','bits','subnet-results','ownership','owner','borrow-state','ownership-feedback'].map(id=>[id,new El()]));
elements.ip.value='192.168.1.42';elements.prefix.value='24';
const actions=['move','shared','mutable','release','reset'].map(action=>{const el=new El();el.dataset.action=action;return el});elements.ownership.querySelectorAll=()=>actions;
const context={document:{getElementById:id=>elements[id],documentElement:{dataset:{}},addEventListener(){}},localStorage:{setItem(){}},matchMedia:()=>({matches:false}),console};
vm.runInNewContext(await readFile(join(root,'assets','site.js'),'utf8'),context);
assert.match(elements['subnet-results'].innerHTML,/192\.168\.1\.0\/24/);
assert.match(elements['subnet-results'].innerHTML,/192\.168\.1\.255/);
elements.prefix.value='0';elements.prefix.fire('input');assert.match(elements['subnet-results'].innerHTML,/0\.0\.0\.0\/0/);assert.match(elements['subnet-results'].innerHTML,/4,294,967,296/);
elements.prefix.value='31';elements.prefix.fire('input');assert.match(elements['subnet-results'].innerHTML,/2（点对点）/);
elements.prefix.value='32';elements.prefix.fire('input');assert.match(elements['subnet-results'].innerHTML,/192\.168\.1\.42\/32/);
elements.ip.value='999.1.1.1';elements.ip.fire('input');assert.equal(elements.ip.attrs['aria-invalid'],'true');assert.equal(elements['subnet-results'].innerHTML,'');
elements.ip.value='0.0.0.0';elements.ip.fire('input');assert.equal(elements.ip.attrs['aria-invalid'],undefined);
actions[1].fire();actions[2].fire();assert.match(elements['ownership-feedback'].textContent,/拒绝/);
actions[0].fire();assert.equal(elements.owner.textContent,'a');actions[3].fire();actions[0].fire();assert.equal(elements.owner.textContent,'b');
actions[2].fire();actions[1].fire();assert.match(elements['ownership-feedback'].textContent,/拒绝/);actions[4].fire();assert.equal(elements.owner.textContent,'a');
elements.theme.fire();assert.equal(context.document.documentElement.dataset.theme,'dark');
console.log(`PASS: ${files.filter(x=>x.endsWith('.html')).length} HTML pages, ${count} internal URLs, subnet boundary cases, ownership transitions, theme.`);
