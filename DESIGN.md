---
name: Paulo Valleriote
description: Blog-portfólio escuro em que o trabalho fica guardado em caixas etiquetadas, com a paleta do Legnaris.
colors:
  teal-abissal: "#061516"
  teal-faixa: "#0A1B1D"
  teal-elevado: "#0F2A2C"
  tampa-teal: "#1D4245"
  osso: "#F2EBE1"
  osso-apagado: "#CDC5B8"
  osso-linha: "rgba(242, 235, 225, 0.2)"
  osso-fantasma: "rgba(242, 235, 225, 0.52)"
  laranja-lava: "#F26A2E"
  laranja-lava-claro: "#FF8A52"
  tampa-lava: "#C94E18"
  tinta-sobre-lava: "#1C0D06"
  fio-sobre-lava: "rgba(28, 13, 6, 0.3)"
  branco-icone: "#FFFFFF"
typography:
  display:
    fontFamily: "'Archivo Variable', 'Archivo Fallback', 'Archivo Fallback Roboto', system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 16vw, 5.5rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 62"
  crate-title:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 9vw, 3.5rem)"
    fontWeight: 900
    lineHeight: 0.9
    fontVariation: "'wdth' 62"
  headline:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.5vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 62"
  box-label:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 75"
  title:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 350
    lineHeight: 1.15
  page-title:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 7vw, 4rem)"
    fontWeight: 250
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  intro:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 2vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  reading:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
  box-text:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  run:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.35
  run-number:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 300
    lineHeight: 1
  lede:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 400
  action:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 650
  meta:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  label:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 650
    letterSpacing: "0.04em"
  label-small:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 650
    letterSpacing: "0.02em"
rounded:
  box: "0px"
  sm: "4px"
  md: "6px"
spacing:
  gutter: "clamp(1.25rem, 5vw, 4rem)"
  section: "clamp(4rem, 9vw, 7rem)"
  shelf: "3.5rem"
  box-gap: "0.875rem"
  box-padding: "1rem 1.125rem"
  box-lid: "0.625rem"
  crate-lid: "2.25rem"
  target: "2.75rem"
components:
  button-primary:
    backgroundColor: "{colors.laranja-lava}"
    textColor: "{colors.tinta-sobre-lava}"
    typography: "{typography.action}"
    rounded: "{rounded.md}"
    padding: "0 1.25rem"
    height: "{spacing.target}"
  button-primary-hover:
    backgroundColor: "{colors.laranja-lava-claro}"
    textColor: "{colors.tinta-sobre-lava}"
  button-icon:
    textColor: "{colors.branco-icone}"
    rounded: "{rounded.md}"
    size: "{spacing.target}"
  button-icon-hover:
    textColor: "{colors.laranja-lava-claro}"
  box-project:
    backgroundColor: "{colors.laranja-lava}"
    textColor: "{colors.tinta-sobre-lava}"
    typography: "{typography.box-label}"
    rounded: "{rounded.box}"
    padding: "{spacing.box-padding}"
  box-project-lid:
    backgroundColor: "{colors.tampa-lava}"
    height: "{spacing.box-lid}"
  box-article:
    backgroundColor: "{colors.teal-elevado}"
    textColor: "{colors.osso}"
    typography: "{typography.box-label}"
    rounded: "{rounded.box}"
    padding: "{spacing.box-padding}"
  box-article-lid:
    backgroundColor: "{colors.tampa-teal}"
    height: "{spacing.box-lid}"
  crate:
    backgroundColor: "{colors.teal-elevado}"
    textColor: "{colors.osso}"
    typography: "{typography.crate-title}"
    rounded: "{rounded.box}"
  crate-lid:
    backgroundColor: "{colors.laranja-lava}"
    height: "{spacing.crate-lid}"
  filter-button-selected:
    backgroundColor: "{colors.laranja-lava}"
    textColor: "{colors.tinta-sobre-lava}"
    rounded: "{rounded.md}"
    height: "{spacing.target}"
---

# Design System: Paulo Valleriote

## Overview

**Creative North Star: "A Parede de Caixas"**

O trabalho fica guardado em caixas etiquetadas, empilhadas sobre um fundo teal quase preto. A home abre uma delas: a caixa do projeto em destaque, com a tampa laranja levantada e a captura à mostra. As outras ficam fechadas, cada uma com sua tampa, sua costura e uma etiqueta que diz o que há dentro. O tom continua pessoal e direto: o nome enorme e condensado abre a página, a bio é curta, e o leitor escolhe uma caixa.

A cor vem do Legnaris, projeto do autor: teal profundo, texto cor de osso e um laranja lava que agora tem corpo. Projetos são caixas laranja; artigos e experiências, caixas de teal elevado. O laranja nunca pinta o chão da página. O sistema recusa o portfólio de freelancer com grade de skills e formulário, e o blog que esconde os projetos.

A lista de artigos usa as mesmas caixas e o mesmo letreiro da home. Nos posts o cabeçalho é a etiqueta da caixa (faixa da tampa, título, fio, fatos e minutos), mas o corpo e a página 404 continuam com o texto como matéria principal: linhas finas, respiro e leitura em coluna estreita. As caixas são para itens de trabalho, não para prosa.

**Key Characteristics:**
- Tema escuro único na tela; a impressão usa tinta escura sobre papel branco.
- Uma só família, Archivo Variable, variando peso, largura e tamanho; os títulos são condensados e pesados.
- Caixas de canto reto com tampa, costura e sombra curta deslocada para baixo.
- Projetos em laranja lava, artigos e experiências em teal elevado.
- A tampa que se levanta é a assinatura: abre ao entrar na tela na caixa em destaque e sobe no hover nas caixas fechadas.
- Movimento ligado ao scroll, sempre dispensável para ler.

## Colors

Paleta escura de teal profundo, com texto quente e um acento laranja que preenche só as caixas de projeto.

### Primary
- **Laranja Lava** (`laranja-lava`): corpo das caixas de projeto, tampa e borda de 3px da caixa aberta, botão principal, filtro escolhido, sublinhado de links, marcadores de lista, cursor de texto e seleção.
- **Tampa de Lava** (`tampa-lava`): faixa da tampa nas caixas de projeto fechadas, mais escura que o corpo, e nas caixas de artigo de bastidores de projeto.
- **Laranja Lava Claro** (`laranja-lava-claro`): hover, anel de foco e marcação de rascunho.
- **Tinta sobre Lava** (`tinta-sobre-lava`): todo texto e o anel de foco dentro de preenchimento laranja.
- **Fio sobre Lava** (`fio-sobre-lava`): costura da tampa e fios internos das caixas de projeto.

### Neutral
- **Teal Abissal** (`teal-abissal`): fundo da página, sempre.
- **Teal Elevado** (`teal-elevado`): corpo das caixas de artigo e experiência, interior da caixa aberta, citações, código em linha e barra de rolagem.
- **Tampa Teal** (`tampa-teal`): faixa da tampa nas caixas de artigo e experiência, mais clara que o corpo, para a tampa se destacar do fundo escuro.
- **Teal Faixa** (`teal-faixa`): fundo de blocos de código.
- **Osso** (`osso`): texto principal, incluindo as duas linhas do nome na home.
- **Osso Apagado** (`osso-apagado`): descrições, metadados, coluna lateral das caixas de teal e listas de experiência.
- **Osso Linha** (`osso-linha`): divisórias, costura e fios internos das caixas de teal, bordas neutras.
- **Osso Fantasma** (`osso-fantasma`): somente o rótulo do anúncio. Tem 4,9:1 sobre o fundo da página.
- **Branco de Ícone** (`branco-icone`): somente os ícones de redes no hero.

### Impressão
No papel os mesmos tokens são trocados: fundo branco, texto `#161210`, secundário `#403a34`, acento `#a83d0c`. As caixas perdem preenchimento e sombra e viram um contorno `osso-linha`; a tampa some.

### Named Rules
**A Regra do Chão.** O laranja preenche caixas de projeto, a tampa e a borda da caixa aberta e controles escolhidos. Nunca pinta o fundo da página nem uma faixa de seção, e nunca colore texto corrido.

**A Regra da Tinta.** Dentro do laranja, texto, fios e foco são em tinta sobre lava; nunca osso.

## Typography

**Display Font:** Archivo Variable (com reserva métrica em Arial ou Roboto)
**Body Font:** a mesma família

**Character:** pesada e condensada nos títulos, como letreiro de caixa; firme e legível no texto. O contraste vem do peso, da largura e do tamanho, nunca de uma segunda família.

### Hierarchy
- **Display** (900, largura 62, `clamp(3.25rem, 16vw, 5.5rem)`, 0.86): o nome na home, em maiúsculas, as duas linhas em osso.
- **Crate title** (900, largura 62, `clamp(2.5rem, 9vw, 3.5rem)`, 0.9): título da caixa aberta, em maiúsculas.
- **Headline** (800, largura 62, até 2.25rem, 1): títulos das prateleiras e das seções, em maiúsculas, sem número.
- **Box label** (700, largura 75, 1.3125rem, 1.08): o rótulo de cada caixa fechada, em maiúsculas, com fio abaixo.
- **Título de post** (700, largura normal, `clamp(2.25rem, 6vw, 3.5rem)`, 1.04, `-0.02em`): frase em caixa normal, pesada mas legível; o letreiro condensado fica para títulos curtos.
- **Page title** (250, até 4rem, `-0.015em`): só a 404. A lista de artigos usa o letreiro.
- **Intertítulos do post:** h2 em 700 a 1.75rem (`-0.01em`), h3 em 700 a 1.3125rem.
- **Intro** (400, até 1.25rem, 1.55): bio da home, com no máximo 34ch; o trecho de prova vai em `osso-apagado`.
- **Body** (400, 1.0625rem, 1.65): texto da interface.
- **Reading** (400, 1.125rem, 1.75): corpo dos posts, com no máximo 68ch.
- **Box text** (400, 0.9375rem, 1.45): descrição dentro da etiqueta.
- **Run** (400, 0.8125rem, 1.35) e **Run number** (300, 1.75rem, 1): a coluna lateral da caixa; o número (minutos de leitura) fica grande e leve sobre a legenda.
- **Label** (650, 0.8125rem, 0.04em): menu em maiúsculas; `label-small` até 30rem.
- **Apoio:** `lede` em descrições, `action` em botões e links de ação, `meta` em metadados com algarismos tabulares.

### Named Rules
**A Regra de Uma Família.** Hierarquia se resolve com peso, largura, tamanho e caixa da Archivo.

**A Regra do Letreiro.** Largura condensada (62 a 75) só em títulos curtos em maiúsculas: nome, prateleiras, seções e rótulos de caixa. Texto corrido fica na largura normal.

## Layout

Coluna central de até 76rem com margem lateral fluida (`gutter`); posts em 46rem.

A primeira tela da home ocupa a altura toda (`100svh`) sem o menu; em uma coluna, o hero preenche a tela e a ilustração repousa no pé. Na home, a partir de 60rem, a página tem duas colunas (0.8 e 1.2, intervalo `clamp(2rem, 4vw, 4rem)`): à esquerda o nome, a bio, as redes e a ilustração de até 26rem; quando a tela também tem ao menos 68rem de altura, essa coluna fica presa logo abaixo da barra (`sticky`, `--bar` + 1.5rem) enquanto as prateleiras rolam à direita. Abaixo de 60rem tudo vira uma coluna, na ordem nome, bio, redes, ilustração (até 21rem) e prateleiras.

Cada prateleira é um título seguido das caixas; entre prateleiras há `shelf` de respiro. A caixa aberta ocupa a largura toda e, a partir de 40rem, divide-se em captura (1.5) e etiqueta (1). As caixas fechadas ficam em grade de 2 a partir de 40rem, com `box-gap` entre elas; experiências ficam uma por linha. Sobre e Experiência seguem como seções com fio no topo, título à esquerda (5) e conteúdo à direita (7) a partir de 60rem.

O menu tem quatro itens sem número, na ordem Projetos, Artigos, Sobre, Experiência. Até 30rem o seletor de idioma (e, fora da home, o nome) sobe para cima do menu; abaixo de 21.5rem o menu vira uma grade 2×2.

Todo controle isolado tem alvo mínimo de `target`; links dentro de frases são exceção. Nas caixas, o alvo é a caixa inteira.

## Elevation & Depth

As caixas têm volume. A profundidade vem de sombras curtas deslocadas para baixo, da tampa em tom próprio, mais larga que a caixa e com costura e da tampa da caixa aberta em perspectiva. A página em si é plana; seções e listas de texto continuam separadas por fios.

### Shadow Vocabulary
- **Caixa** (`box-shadow: 0 0.375rem 0.5rem rgba(0, 0, 0, 0.45)`): toda caixa fechada e a caixa aberta.
- **Faixa da tampa** (`box-shadow: 0 1px 2px rgba(0, 0, 0, 0.35)`): a tampa das caixas fechadas sobre o corpo.
- **Captura** (`box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.5)`): a captura dentro da caixa aberta, que fica acima do fundo da caixa.
- **Tampa** (`box-shadow: 0 -0.25rem 0.75rem rgba(0, 0, 0, 0.35)`): a tampa levantada da caixa aberta, projetando para cima.

### Named Rules
**A Regra da Sombra com Origem.** Uma sombra tem deslocamento, desfoque suave e cor preta. Halo colorido sem deslocamento é decoração e não entra.

**A Regra do Volume Contado.** Só caixas e o que está dentro delas têm sombra. Texto, seções, menu e botões são planos.

## Shapes

Caixas de canto reto (`box`), sem raio. Controles têm cantos discretos: `sm` no código em linha, `md` em botões, ícones, filtros, citações e blocos de código. A caixa aberta tem borda de 3px em laranja lava; as caixas fechadas não têm borda e se definem pelo preenchimento, pela tampa e pela sombra. Fios internos de 1px separam rótulo, texto e coluna lateral. Não há pílulas nem círculos.

## Components

A direção é **tátil e marcante**: presença clara, contraste e resposta visível ao ponteiro e ao foco.

### Buttons
- **Primary:** preenchido em laranja lava, texto em tinta sobre lava, `action`, altura `target`, canto `md`. Na impressão vira contorno.
- **Hover / Focus:** o fundo clareia; foco global com contorno de 2px em lava claro, afastado 4px.
- **Ícone:** quadrado de `target`, borda `osso-linha`, ícone branco de 1.25rem; no hover, borda e ícone em lava claro.
- **Resumo expansível:** contorno laranja, sem preenchimento ("Read more").

### Caixa fechada
Assinatura das listas de trabalho na home.
- **Estrutura:** tampa de `box-lid` no topo, 3px mais larga que a caixa de cada lado, com costura de 1px e sombra de faixa; abaixo, etiqueta à esquerda (`box-padding`) e coluna lateral à direita (6.25rem; 9rem em experiências), separadas por fio vertical. O rótulo em `box-label` tem fio abaixo.
- **Projeto:** corpo em laranja lava, tampa em tampa de lava, fios em fio sobre lava, texto e foco em tinta sobre lava.
- **Artigo e experiência:** corpo em teal elevado, tampa em tampa teal, fios em osso linha; coluna lateral em osso apagado, com o número de minutos em osso. Artigos de bastidores de projeto (`type: project`) trocam a tampa por tampa de lava; o corpo continua teal e o tipo também aparece escrito.
- **Ação:** o link do rótulo cobre a caixa inteira. No hover ou foco, a caixa sobe 0.25rem e a tampa se descola 0.375rem e inclina 35°, em 350ms com a curva de chegada. Experiências não têm link e não se movem.
- **Estreito:** abaixo de 40rem a experiência empilha, com as datas acima da etiqueta.

### Caixa aberta
A caixa do projeto em destaque, uma por página.
- **Estrutura:** interior em teal elevado com borda de 3px em laranja lava e sombra de caixa; captura com sombra própria e etiqueta com título em `crate-title`, descrição em osso apagado, metadados e links de ação.
- **Tampa:** faixa laranja de `crate-lid` presa pela borda de cima, em perspectiva. Em repouso fica inclinada a 40°; no hover ou foco dentro da caixa, abre para 30°. Na primeira vez que a caixa aparece (35% visível) a página a marca como aberta, e a tampa gira uma vez de 88° (quase fechada) para os 40° de repouso, em 1100ms com a curva de chegada e 150ms de atraso. Um script inline, rodando durante a leitura do HTML, a deixa fechada (88°) antes da primeira pintura, para que ela não apareça aberta e depois feche. Sem JavaScript ou com movimento reduzido, a tampa já está em repouso, aberta.

### Lista de artigos
Título da página em maiúsculas, com o tamanho e a largura do `display` (900, largura 62), sem fio abaixo; depois o filtro. Cada artigo é uma caixa de artigo de largura inteira, uma por linha, com intervalo de 1.25rem: rótulo, tipo e data, descrição em `osso-apagado` (até 60ch) e tags; minutos na coluna lateral. As tags ficam acima do link que cobre a caixa. Um artigo escondido pelo filtro some com a caixa (`.box[hidden]`).

### Cabeçalho do post
A etiqueta da caixa de onde o post saiu. No topo, uma faixa plana de `box-lid` na cor da tampa (tampa de lava em `type: project`, tampa teal em notas), sem sombra; depois título, resumo em `lede` e, sob um fio `osso-linha`, a linha de fatos: tipo, data e tags à esquerda; à direita, separada por fio vertical, a coluna de minutos (`run-number` sobre `run`). Um fio fecha o cabeçalho.

### Mais artigos
No fim do post, depois do anúncio, uma prateleira com o título "More articles / Mais artigos" em `headline`, as duas caixas de artigo mais recentes além do post atual (o mesmo componente da home) e o link para a lista. Sem outros posts, fica só o link.

### Tags e filtro
As tags são links de texto com `#`, em `meta`, `osso-apagado`, com sublinhado laranja. Na página de artigos, o filtro é uma fileira de botões de altura `target`, canto `md` e borda `osso-linha`; o escolhido é preenchido em laranja lava. Um filtro por vez, guardado em `?tag=`.

### Navigation
Menu de quatro itens no topo, em `label` maiúsculo, sem número e sem sublinhado; hover em lava claro. Projetos, Sobre e Experiência são âncoras da home; Artigos abre a lista completa. Na lista ele leva `aria-current="page"` e, dentro de um post, `aria-current="true"`; nos dois casos ganha sublinhado laranja de 2px. Na home a barra é fixa: no topo da página ela é transparente e mostra só o seletor de idioma; depois de 40px de rolagem ganha fundo `teal-abissal` e fio `osso-linha` embaixo, e o menu entra (opacidade e 0.5rem de descida, 300 a 400ms com a curva de chegada). O foco do teclado também revela o menu, e sem JavaScript ele fica sempre visível. As âncoras compensam a altura da barra (`--bar`: 4.25rem, 7rem até 30rem). Fora da home, o nome "Paulo Valleriote" abre o topo à esquerda, no letreiro (900, largura 62, 1.25rem), e leva à home; até 30rem ele divide a primeira linha com o seletor de idioma e o menu desce para a segunda. O seletor de idioma é um link sublinhado em osso apagado à direita. Há um link para pular ao conteúdo.

### Cabeçalho de seção
Título em `headline`, sozinho, sem número nem rótulo acima. É o mesmo letreiro das prateleiras.

### Ilustração do topo
Camadas recortadas sobre uma tela de proporção 2:3: a figura reage ao ponteiro (e gira em WebGL quando há mapa de profundidade) e quatro objetos flutuam em ciclos de 5.6 a 7.6s. Um botão de `target` pausa o movimento. Os objetos param fora da tela.

### Movimento
- **Curva de chegada:** `cubic-bezier(0.16, 1, 0.3, 1)` em todo movimento de entrada e resposta.
- **Entrada do nome:** revelação por `clip-path` em 900ms, com 100ms entre linhas.
- **Tampa da caixa aberta:** animação por tempo, disparada uma vez quando a caixa entra na tela (`IntersectionObserver`, 35%); não é ligada ao scroll.
- **Seções:** títulos usam a revelação lateral; o corpo de Sobre sobe até 6rem, limitado a 12% da altura da tela, e a opacidade completa na metade do intervalo. Experiências entram uma por vez; no desktop a primeira atrasa para o título chegar antes.
- **Intervalos:** limitados pela altura da tela (`min` entre rem e `svh`), para telas baixas não ficarem com texto apagado.
- **Alternativas:** com movimento reduzido, na impressão ou sem suporte a `animation-timeline`, o conteúdo está simplesmente visível e a tampa, em repouso aberta; transições são desligadas com movimento reduzido.

## Do's and Don'ts

### Do:
- **Do** usar os tokens de `:root`; a paleta de impressão depende deles.
- **Do** guardar itens de trabalho (projetos, artigos, experiências) em caixas e deixar a prosa em coluna com fios.
- **Do** dar a cada caixa fechada sua tampa mais larga, com costura, e a sombra de caixa (`0 0.375rem 0.5rem rgba(0, 0, 0, 0.45)`).
- **Do** fazer o link do rótulo cobrir a caixa inteira quando a caixa leva a algum lugar.
- **Do** manter o conteúdo visível por padrão; animação é acréscimo.
- **Do** dar a todo controle isolado pelo menos 2.75rem de alvo e foco visível; dentro do laranja, foco em tinta sobre lava.
- **Do** escrever as animações de scroll com propriedades separadas; o minificador quebra o atalho com `animation-timeline`.

### Don't:
- **Don't** montar o portfólio de freelancer com grade de skills e formulário.
- **Don't** pintar o fundo da página ou uma faixa de seção de laranja.
- **Don't** introduzir uma segunda família tipográfica de destaque.
- **Don't** arredondar os cantos das caixas.
- **Don't** usar `osso-fantasma` em texto que o leitor precisa ler.
- **Don't** abrir mais de uma caixa por página.
- **Don't** animar a seção inteira e seus itens ao mesmo tempo.
- **Don't** usar halo colorido como sombra.
