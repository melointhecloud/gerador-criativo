// Gera imagem 9:16 no Imagine e baixa as novas pela Biblioteca.
// uso: node extras/imagem.mjs "<prompt>" <saida-prefixo> [Ref1,Ref2] [foto-anexada.jpg]
import { pagina } from './ui.mjs';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { dirname } from 'path';
const [,, prompt, saida, mencoesArg='', anexo=''] = process.argv;
const mencoes = mencoesArg.split(',').map(s=>s.trim()).filter(Boolean);
const corre=(pr,ms=10000)=>Promise.race([pr,new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),ms))]);
const ler = p => corre(p.evaluate(()=>[...document.querySelectorAll('img')].filter(i=>i.naturalWidth>500&&/generated\/[^/]+\/image\.jpg/.test(i.currentSrc||i.src)).map(i=>(i.currentSrc||i.src).split('?')[0])));
const lib = async () => { const p = await pagina('https://grok.com/imagine/saved'); await p.waitForTimeout(2500); return p; };
let p = await lib();
const antes = new Set(await ler(p).catch(()=>[]));
p = await pagina('https://grok.com/imagine');
await p.getByRole('button',{name:/Rejeitar todos/i}).first().click({timeout:1500}).catch(()=>{});
await p.getByRole('button',{name:'Imagem',exact:true}).click({timeout:15000});
await p.waitForTimeout(600);
await p.getByRole('button',{name:'Aspecto de proporção'}).click();
await p.getByRole('menuitemradio',{name:/9:16/}).click();
await p.waitForTimeout(300);
if (anexo) { if(!existsSync(anexo)) throw new Error('anexo inexistente'); await p.locator('input[type=file]').first().setInputFiles(anexo); await p.waitForTimeout(2500); }
const caixa = p.locator('[contenteditable="true"]').first();
await caixa.click(); await p.keyboard.press('Control+A'); await p.keyboard.press('Delete');
for (const nome of mencoes) {
  await p.keyboard.type('@');
  const seguro = nome.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const it = p.locator('button').filter({hasText:new RegExp(`^${seguro}$`)}).first();
  await it.waitFor({timeout:6000}); await it.click(); await p.waitForTimeout(250);
}
if (mencoes.length) await p.keyboard.type(' ');
await p.keyboard.insertText(prompt.replace(/\s*\n\s*/g,' ').trim());
await p.waitForTimeout(400);
await p.getByRole('button',{name:'submeter'}).click();
await new Promise(r=>setTimeout(r,70000));
let novos=[];
for (let t=0;t<6;t++){
  p = await lib();
  novos = [...new Set((await ler(p).catch(()=>[])).filter(u=>!antes.has(u)))];
  if (novos.length>=2) break;
  await new Promise(r=>setTimeout(r,20000));
}
mkdirSync(dirname(saida),{recursive:true});
const out=[]; let i=1;
for (const u of novos.slice(0,Number(process.env.IMG_MAX||6))) { const r=await p.context().request.get(u); if(!r.ok()) continue; const f=`${saida}-${i++}.jpg`; writeFileSync(f, await r.body()); out.push(f); }
console.log(JSON.stringify(out));
process.exit(0);
