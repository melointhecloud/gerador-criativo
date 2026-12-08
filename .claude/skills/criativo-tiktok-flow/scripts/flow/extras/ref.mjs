// Cria referência @ no Imagine. uso: node extras/ref.mjs <imagem> "<Prefixo Título>" <Personagem|Local|Adereço>
import { pagina } from './ui.mjs';
const [,, img, titulo, cat='Personagem'] = process.argv;
const p = await pagina('https://grok.com/imagine'); p.setDefaultTimeout(60000);
await p.getByRole('button',{name:/Rejeitar todos/i}).first().click({timeout:1500}).catch(()=>{});
await p.mouse.click(324,333); await p.waitForTimeout(1500);   // botão + do compositor
await p.getByText('Referências',{exact:true}).first().click(); await p.waitForTimeout(1500);
await p.getByRole('button',{name:/Novidades/}).click(); await p.waitForTimeout(2000);
await p.locator('input[type=file][accept^="image"]').nth(1).setInputFiles(img); await p.waitForTimeout(4000);
await p.getByPlaceholder('Título').fill(titulo);
if (cat !== 'Personagem') { await p.getByText('Personagem',{exact:true}).last().click(); await p.waitForTimeout(500); await p.getByText(new RegExp('^'+cat)).last().click(); }
await p.waitForTimeout(500);
await p.getByRole('button',{name:'Criar',exact:true}).click();
await p.waitForTimeout(5000);
console.log('ok',titulo);
process.exit(0);
