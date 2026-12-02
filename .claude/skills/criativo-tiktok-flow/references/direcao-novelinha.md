# Direção da novelinha: roteiro, cenário, estilo e figurino

Regras para todo criativo novo (Grok ou Flow). Nasceram dos erros do criativo "quanto menos eu comia" e de outras duas sessões, em 2026-12-01, e da reunião com o Rafael (2026-11-30). Leia antes de escrever o roteiro e antes de escrever qualquer prompt.

## 1. Roteiro conectado, como novela de verdade

O público é mais velho e quer uma história que se liga, não um amontoado de falas.

- **Nada de corte seco de assunto.** Trocar de cenário pode; trocar de conversa sem ponte, não. Cada cena começa amarrada na anterior: uma reação, um objeto que passa de uma cena para a outra (o papel com o nome da médica, o convite, o vestido), uma fala curta de transição ("No dia seguinte...", "Quando eu cheguei na médica...") ou um plano de passagem (ela saindo do mercado com o papel na mão).
- **Quando a copy é rasa ou pula etapas, proponha cenas-ponte** antes de aprovar o roteiro: sem mudar promessa nem oferta, só ligando os fatos (chegada, espera, olhar para o celular, a caminho). Mostre ao usuário o que é texto da copy e o que é ponte.
- Antes de aprovar, leia o roteiro em voz alta do começo ao fim: se em algum ponto o espectador se perguntaria "ué, como ela chegou aqui?", falta ponte.
- A ordem é a da história (dor → ajuda → explicação → transformação → prova social → CTA). A CTA é falada pela especialista, depois da história.

## 2. O mesmo lugar é o mesmo lugar

Se duas ou mais cenas acontecem no mesmo lugar, o fundo tem de ser idêntico (mesma parede, móveis na mesma posição, mesma janela, mesma luz). Descrever o cenário em texto em cada prompt **não** garante isso: o Grok reinventa a sala a cada envio.

Como fazer:

1. Liste os lugares do roteiro. Todo lugar que aparece em 2+ cenas ganha uma imagem-mestra antes de qualquer vídeo.
2. Gere a imagem-mestra no Imagine (modo Imagem, 9:16, "SEM PESSOAS", plano aberto, descrição fixa: o que fica à esquerda, no centro, no fundo, à direita, luz e hora do dia). Escolha a melhor de 2 e salve em `cenarios/<lugar>.jpg`.
3. Crie a referência em Referências → Novidades, **categoria Local**, com prefixo da sessão (ex.: `QM Consultório`).
4. No `roteiro.json`, o lugar entra em `personagens` como mais um item com `grokRef` e `imagem` (ex.: `{ "id": "consultorio", "nome": "Consultório", "tipo": "local", "grokRef": "QM Consultório", "imagem": "cenarios/consultorio.jpg" }`), e cada cena lista o id do lugar em `personagens`. O `grok.mjs` já insere o chip `@` de tudo que estiver ali.
5. No prompt de vídeo, não redescreva o cenário: diga só "no @lugar", o enquadramento e a ação. O que muda entre as cenas é a posição da câmera, não a sala.

O mesmo vale para objetos que voltam (o vestido, o convite, o papel com o nome da médica): referência categoria **Adereço** quando aparecem em 2+ cenas.

## 3. Um estilo só do começo ao fim

Algumas cenas saíram ultrarrealistas e outras como animação 3D. Isso quebra a novela.

- Defina o estilo no briefing e escreva a **mesma frase de estilo, palavra por palavra, no início de todo prompt** (vídeo e imagem). Padrão desta oferta: "Vídeo vertical 9:16, novela dramática com aparência fotográfica realista, como filmada com câmera de cinema, luz natural de cena. Não é desenho, não é animação, não é 3D de videogame."
- Retratos de personagem e imagens-mestras de cenário usam a mesma frase de estilo, para a referência já nascer no estilo certo.
- Na checagem, compare um quadro de cada cena lado a lado. Cena que destoa no estilo volta para regerar.

## 4. Figurino, corpo e expressão com bom senso

A referência fixa o rosto, não a roupa da cena. Pense em cada cena como figurinista.

- **Roupa segue o lugar e o momento.** Uniforme só no trabalho. Casamento, igreja e festa pedem roupa de festa simples de classe C. Casa pede roupa de casa. Consultório pede roupa do dia a dia. Se a referência foi criada de uniforme, crie uma segunda referência do mesmo rosto com a roupa certa (ex.: `QM Victor Terno`), editando a foto original.
- **Antes e depois tem de ser visível.** A versão "depois" da protagonista nasce **editando a foto da versão "antes"** (modo Imagem com a foto anexada): mesmo rosto, cabelo, tom de pele e idade, corpo bem mais magro. Gerar do zero cria outra mulher. Confira lado a lado antes de criar a referência.
- **Expressão casa com a fala.** Escreva no prompt a emoção visível em cada momento da cena (começa envergonhada, chora no meio, sorri no fim). Copy de dor pede rosto de dor; copy de alívio pede alívio.
- **Corpo e TikTok:** a protagonista "antes" precisa parecer acima do peso de verdade (regra do Rafael), mas sem barriga de fora nas cenas de dor. O peso aparece no volume do corpo e da roupa. Roupa que naturalmente mostra a barriga (top de academia) não é proibida; só não force barriga à mostra.
- Nada de luxo: público C e D. Casa simples, mercado, clínica popular, igreja e salão de bairro, roupa de loja popular.

## 5. Revisão antes de seguir

- Gere o bloco 1 (cenas 1 a 5), monte uma folha de contato (2 quadros por cena) e confira: mesmo cenário, mesmo estilo, roupa certa para o lugar, rosto consistente, emoção certa. Só então siga.
- Erro de cenário, estilo ou figurino se corrige na referência e no prompt, nunca regerando igual.
