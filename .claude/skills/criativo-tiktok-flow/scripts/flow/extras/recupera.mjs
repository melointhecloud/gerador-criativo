// Recupera da Biblioteca um vídeo enviado cujo link não foi salvo (sessão caiu).
// uso: node extras/recupera.mjs "<trecho exato do prompt>" <destino.mp4>   -> imprime a URL
import { pagina } from './ui.mjs';
import { writeFileSync } from 'fs';
const [,, trecho, destino] = process.argv;
const p = await pagina();
for (let i=0;i<12;i++){
  await p.goto('https://grok.com/imagine/saved',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(6000);
  // grade da Biblioteca em 1100x850: 3 colunas, 2 linhas visíveis; depois rola
  const xs=[392,671,950], ys=[310,640];
  if (i>=6) { await p.mouse.wheel(0, 490*Math.floor((i-6)/3+1)); await p.waitForTimeout(2500); }
  await p.mouse.click(xs[i%3], i<6 ? ys[Math.floor(i/3)] : 400); await p.waitForTimeout(4000);
  const id = (p.url().match(/\/post\/([0-9a-f-]{36})/)||[])[1];
  const info = await p.evaluate(()=>({t:(document.querySelector('[contenteditable=true]')||{}).innerText||'', srcs:[...document.querySelectorAll('video')].map(v=>(v.currentSrc||v.src).split('?')[0])}));
  info.v = id && info.srcs.find(s=>s.includes(id));
  console.error(i, info.t.slice(0,90).replace(/\n/g,' '));
  if (info.v && info.t.includes(trecho)) { const r=await p.context().request.get(info.v); writeFileSync(destino, await r.body()); console.log(info.v); process.exit(0); }
}
console.log('NAO_ACHEI'); process.exit(1);
