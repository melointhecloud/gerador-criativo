# Várias sessões em paralelo no mesmo PC

O time roda 2 ou 3 sessões do Claude Code ao mesmo tempo, na mesma conta do Grok, num PC de 8 GB de RAM. Sem estas regras, uma sessão sobrescreve a outra e o kernel mata o Chrome por falta de memória (`Out of memory: Killed process ... chrome`), o que deixa cenas "enviadas sem link".

## Organização

- **Uma pasta por criativo e por sessão**, com nome que diga qual é a história, não a oferta: `criativos/<oferta>-<gancho-da-copy>-<AAAAMMDD>/` (ex.: `insulina-quanto-menos-eu-comia-20261130`). Nunca escreva na pasta de outra sessão.
- **Um Chrome por sessão:** perfil próprio (cópia do login, `rsync -a --exclude='Singleton*' --exclude='*/Cache/*' ~/.chrome-grok/ ~/.chrome-grok-<sessão>/`) e porta própria (`GROK_PERFIL`, `GROK_CDP`, ex.: 9335, 9336...). Nunca use o Chrome ou a porta de outra sessão.
- **Uma aba só** por Chrome. Feche as outras antes de gerar.
- **Referências `@` são da conta inteira:** todo título leva o prefixo da sessão (`QM `, `FF `...). Antes de criar, digite `@` e veja se já existe. Não apague nem reuse referência de outra sessão sem o usuário pedir.
- Anote no `notas.md` da pasta: porta, perfil, prefixo das referências, o que já saiu.

## Memória

- Abra o Chrome em modo leve: sem extensões, sem GPU, sem sync, no máximo 2 processos de renderização, cache pequeno, áudio mudo (ex.: `~/bin/chrome-leve.sh`, apontado por `GROK_CHROME`). Antes de abrir, apague `Singleton*` do perfil se não houver Chrome usando ele (trava velha impede o Chrome de subir).
- Rode o Chrome e a fila como **serviços do usuário** (`systemd-run --user --unit=grok-<sessão>-... -p MemoryHigh=...`), fora do processo do Claude Code. Assim a fila não morre quando a sessão cai, e cada sessão tem teto de memória.
- Não abra Chrome extra para conferir vídeo: baixe e tire quadros com `ffmpeg`. Para olhar várias cenas, monte uma folha de contato numa imagem só.
- Feche o Chrome da sessão (`systemctl --user stop ...`) quando terminar de gerar.

## Fila resistente a quedas

- Gere por um vigia: um laço que roda `grok.mjs criativo ... --sim --baixar` e recomeça se o processo cair (cenas com link são puladas).
- Cena com `enviadoEm` e sem link: **não reenvie** (gasta cota). Abra a Biblioteca (`https://grok.com/imagine/saved`), ache o vídeo pelo texto do prompt e pela duração, baixe com a sessão logada e grave `links` e `arquivos` no `grok-estado.json`.
- Entrada vazia (`{}`) no estado não é envio: pode apagar e rodar de novo.
- Imagens geradas no modo Imagem: pegue pela Biblioteca (as mais novas que não existiam antes do envio), não pela tela de geração, que fica pesada.
