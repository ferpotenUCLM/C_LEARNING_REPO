// Une web/ y los ejemplos de curso/ en un único index.html sin dependencias. Uso: node build.mjs
// Cada ejemplo de C se ejecuta aquí con el simulador: solo se marca como ejecutable en la página si su salida coincide con la de gcc (pruebas/).
import {readFileSync as r,writeFileSync as w,existsSync,readdirSync} from 'node:fs';import {runInNewContext} from 'node:vm';
export const files=['core','gl','cvm','vm','lab','ui','juegos','juegos2','retos','t1','t2','t3','t4','gen','exam'];
const src=n=>r(`web/${n}.js`,'utf8');
const sim=runInNewContext(src('cvm')+src('vm')+';({runC})',{TextEncoder,TextDecoder,console});
const EX={};const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(d+'/'+f.name):/\.(c|cpp|h)$/.test(f.name)?[d+'/'+f.name]:[]);
const img=sim.runC(r('curso/11-forense/crear_evidencia.c','utf8')).m.fs.get('evidencia.img').bytes();let nsim=0;
for(const f of walk('curso').sort()){const c=r(f,'utf8'),id=f.slice(6).replace(/\.(c|cpp)$/,''),out=`pruebas/${id}.txt`;const e=EX[id]={f,c};if(f.endsWith('.cpp'))e.cpp=1;
  const m=/^\/\/ entrada: (.*)$/m.exec(c);if(m)e.in=JSON.parse('"'+m[1]+'"');if(existsSync(out))e.out=r(out,'utf8').trimEnd().replace(/\x1b\[[\d;]*m/g,'');
  if(f.endsWith('.c')&&!f.includes('/modulo/')){const x=sim.runC(c,{stdin:e.in||'',files:{'evidencia.img':img},max:3e7});if(x.ok&&(e.out==null||x.out.trimEnd().replace(/\x1b\[[\d;]*m/g,'')===e.out)){e.sim=1;nsim++}}}
const js=files.map(src).join('\n')+'\nconst EX='+JSON.stringify(EX).replace(/<\//g,'<\\/')+';';
if(/<\/script/i.test(js))throw Error('cierre de script dentro del código');
const font=(n,p)=>`@font-face{font-family:"${n}";src:url(data:font/woff2;base64,${r(`web/fonts/${p}.woff2`).toString('base64')}) format("woff2");font-weight:200 800;font-display:swap}`;
w('index.html',`<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>C, de 0 a experto</title><meta name="description" content="Curso interactivo de C: un compilador en la página, memoria visible, hilos y procesos paso a paso, informática forense y transición a C++.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%234a3cc0'/%3E%3Cpath d='M22 11a7 7 0 1 0 0 10' fill='none' stroke='%23ffd75e' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E">
<style>${font('Bricolage','display')}${font('Atkinson','body')}${font('JB','mono')}
${r('web/style.css','utf8')}</style></head><body><noscript>Este curso necesita JavaScript.</noscript>
<script>'use strict';
${js}
start();
</script></body></html>`);
console.log(`index.html ${(r('index.html').length/1024).toFixed(0)} KB, ${Object.keys(EX).length} archivos de ejemplo, ${nsim} ejecutables en la página`);
