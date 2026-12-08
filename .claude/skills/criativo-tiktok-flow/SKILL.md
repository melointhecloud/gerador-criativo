---
name: criativo-tiktok-flow
description: Use quando o usuário quiser criar um criativo em vídeo para TikTok Ads (novelinha ou UGC) a partir de uma copy, gerando personagens, keyframes e cenas no Google Flow (Omni) em vez de API paga. Também ao retomar um criativo já iniciado na pasta criativos/.
---

# Criativo TikTok via Google Flow (semi-manual)

## Visão geral

Claude faz o trabalho de texto e de organização: briefing, roteiro, prompts, contas de crédito, checagem dos arquivos. A geração acontece no Flow (https://flow.google.com), em um de dois modos:

- **Manual (padrão):** o usuário gera no Flow e baixa os arquivos para a pasta do criativo. Claude não clica em "gerar".
- **Assistido (só quando o usuário pedir):** Claude opera o Flow pelo Chrome na conta logada do usuário. Siga `references/flow-assistido.md`.

- **Script no Flow (padrão para gerar, depois que o usuário aprovar o custo):** `scripts/flow/flow.mjs criativo <pasta> --projeto <url> --sim [--baixar]` gera todas as cenas do roteiro em sequência, coleta os links, baixa se o usuário autorizou e retoma de onde parou. Abre o Chrome sozinho. Quase não gasta contexto do Claude. Siga `references/flow-script.md`. Se o script falhar, caia para o assistido.
- **Script no Grok (quando o usuário pedir Grok):** `scripts/flow/grok.mjs criativo <pasta> --sim [--baixar]` faz o mesmo no grok.com/imagine, na conta já logada. A tela só tem 6s, 10s e 15s. A duração do envio sai do tamanho da fala, e cada envio gera um vídeo. Siga `references/grok-script.md`. Sem `--sim` não gasta a cota.

Nunca gere vídeo por API paga.

Princípio: **tudo que é imagem é grátis no Flow, vídeo custa crédito.** Por isso a consistência se resolve em imagem (personagens e keyframes) antes de gastar um crédito de vídeo.

## Regras fixas

- Cada etapa só avança com aprovação explícita do usuário.
- Antes de pedir qualquer geração de vídeo, mostre o custo: rode `scripts/estimar-creditos.sh` e compare com o saldo que o usuário informar. Se não couber, proponha cortar cenas ou testar só algumas.
- Vídeo sempre com **variação x2** (1 prompt, 2 saídas). O usuário escolhe a melhor e salva como a cena aprovada.
- Textos para o usuário e prompts em português do Brasil.
- Não invente ofertas, preços ou promessas que não estejam na copy.
- **Direção da novelinha (obrigatório, `references/direcao-novelinha.md`):** roteiro conectado com cenas-ponte (sem corte seco de assunto); o mesmo lugar tem o mesmo fundo em todas as cenas (imagem-mestra + referência categoria Local antes de gerar vídeo); uma frase de estilo idêntica em todo prompt (nada de alternar realista e animação 3D); roupa e expressão seguem o lugar e o momento (nada de uniforme no casamento); a versão "depois" da protagonista nasce editando a foto da "antes".
- **Sessões em paralelo (obrigatório, `references/paralelo.md`):** pasta, Chrome, porta, aba e prefixo de referência próprios por sessão; Chrome leve e fila como serviço com vigia; nunca reenviar cena "enviada sem link" sem procurar na Biblioteca.

## Pasta de trabalho

Crie `criativos/<oferta>-<AAAAMMDD>/`. Se já existir, **leia `roteiro.json` e veja o que falta**; não recomece.

```
briefing.md            copy, modo (novelinha|ugc), duração alvo, saldo de créditos
roteiro.json           personagens + cenas (formato em references/prompts.md)
personagens/           uma imagem aprovada por personagem
keyframes/             cena-NN-inicio.png (e cena-NN-fim.png quando houver)
prompts/               cena-NN.txt, o prompt de vídeo pronto para colar
cenas/                 cena-NN.mp4, só as aprovadas
```

## Etapas

1. **Briefing.** Peça: copy, modo, duração alvo, saldo atual de créditos do Flow (menu da conta). Grave em `briefing.md`. Se a duração alvo passar de ~1 minuto, avise do custo antes de seguir (`references/flow.md`).
2. **Personagens** (só novelinha). Proponha elenco; gere os prompts de imagem (`references/prompts.md`). O usuário gera no Flow (Nano Banana, 9:16), baixa a melhor de cada para `personagens/` e aprova.
3. **Roteiro.** Divida a copy em cenas, com cenas-ponte onde a história pula (`references/direcao-novelinha.md`, seção 1). Para cada cena, defina lugar, roupa de cada personagem e emoção. Itere em linguagem natural até aprovar. Grave `roteiro.json`.
3b. **Cenários e figurinos.** Todo lugar de 2+ cenas ganha imagem-mestra e referência Local; toda troca de roupa relevante (uniforme → festa, antes → depois) ganha referência própria do mesmo rosto. Aprove tudo lado a lado antes de gastar vídeo.
4. **Keyframes.** Um prompt de imagem por cena (início, e fim quando a cena tem muita ação). Usuário gera no Flow usando os personagens como referência, baixa para `keyframes/`, aprova a sequência inteira antes de qualquer vídeo.
5. **Prompts de vídeo + custo.** Um `prompts/cena-NN.txt` por cena, mais a estimativa de créditos. Aguarde o ok.
6. **Geração.** Se o usuário pediu Grok, use o modo script do Grok (`references/grok-script.md`): rode o plano (sem `--sim`), mostre quantos envios e para qual duração de 6/10/15s cada cena vai, e só com o ok rode com `--sim` (e `--baixar` se autorizado), com `--paralelo 3` para não esperar cena por cena. O keyframe de início vira o primeiro quadro; o de fim, o último. Sem keyframe, o Grok inventa o quadro. O rosto estável vem de `grokRef` (chip `@` de uma referência já criada no Imagine), não do retrato colado como primeiro quadro. No Flow (padrão): modo script (`references/flow-script.md`): peça a URL do projeto, preencha o `flowRef` dos personagens no `roteiro.json` (liste com `flow.mjs imagens` e confira a foto com `enviar --dry-run`), rode o plano, mostre o custo, e com o ok rode com `--sim` (e `--baixar` se autorizado), em lotes de até 6 cenas. Manual: entregue o passo a passo curto de `references/flow.md`. Assistido: gere pelo Chrome e peça a escolha entre as 2 saídas. Baixe só com ok explícito.
7. **Checagem.** Rode `scripts/checar-cenas.sh criativos/<pasta>`. Reporte o que falta, o que não é 9:16, o que está sem áudio ou com duração fora do planejado. Cena ruim volta ao passo 5 (ajuste o prompt, não repita igual).
8. **Fechamento.** Com todas as cenas aprovadas, resuma o que ficou pronto. A edição (legenda, efeitos, montagem) usa as skills de edição locais, ainda não integradas: não improvise montagem aqui.

## Erros comuns

- Descrever o cenário em texto em cada cena: o Grok cria uma sala diferente a cada envio. Use a referência Local.
- Frase de estilo diferente entre prompts: uma cena sai realista e a seguinte em animação 3D.
- Usar a referência de uniforme em cena de festa: personagem vai à igreja com roupa de trabalho.
- Gerar a protagonista "depois" do zero: sai outra mulher. Edite a foto da "antes".
- Gerar vídeo antes de aprovar os keyframes: gasta crédito para descobrir problema que a imagem mostraria de graça.
- Descrever a aparência dos personagens no prompt de vídeo: a imagem de referência define isso; o prompt descreve ação, câmera e fala.
- Confiar numa tabela de preço velha: o Flow mostra "A geração vai usar N créditos" antes de gerar. Peça ao usuário para conferir e atualize `references/flow.md` se divergir.
- Mais de 10s por clipe: acima disso só em plano pago e com custo maior por segundo.
