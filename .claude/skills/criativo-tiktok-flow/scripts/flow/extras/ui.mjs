// Conecta no Chrome da sessão (GROK_CDP, padrão http://127.0.0.1:9335) e devolve a única aba do Grok.
import { chromium } from '../node_modules/playwright-core/index.mjs';
export async function pagina(url){
  const b = await chromium.connectOverCDP(process.env.GROK_CDP || 'http://127.0.0.1:9335');
  const ctx=b.contexts()[0]; const ps=ctx.pages();
  const p = ps.find(p=>p.url().includes('grok.com'))||ps[0]||await ctx.newPage();
  for (const x of ps) if (x!==p) await x.close().catch(()=>{});
  await p.setViewportSize({width:1100,height:850});
  if(url){ await p.goto(url,{waitUntil:'domcontentloaded'}).catch(()=>{}); await p.waitForTimeout(8000); }
  return p;
}
