---
name: Paulo Valleriote
description: Blog-portfólio escuro e tipográfico, com a paleta do Legnaris.
colors:
  teal-abissal: "#061516"
  teal-faixa: "#0A1B1D"
  teal-elevado: "#0F2A2C"
  osso: "#F2EBE1"
  osso-apagado: "#CDC5B8"
  osso-linha: "rgba(242, 235, 225, 0.2)"
  osso-fantasma: "rgba(242, 235, 225, 0.52)"
  laranja-lava: "#F26A2E"
  laranja-lava-claro: "#FF8A52"
  tinta-sobre-lava: "#1C0D06"
  borda-brasa: "rgba(242, 106, 46, 0.45)"
  branco-icone: "#FFFFFF"
typography:
  display:
    fontFamily: "'Archivo Variable', 'Archivo Fallback', 'Archivo Fallback Roboto', system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 8.5vw, 6rem)"
    fontWeight: 200
    lineHeight: 0.95
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 105"
  headline:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3.8vw, 2.75rem)"
    fontWeight: 250
    lineHeight: 1.15
  title:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 350
    lineHeight: 1.15
  card-title:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.15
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
  label:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 650
    letterSpacing: "0.04em"
  intro:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.4vw, 1.5rem)"
    fontWeight: 400
  greeting:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2rem)"
    fontWeight: 400
  section-number:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 3vw, 2rem)"
    fontWeight: 200
  page-title:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 7vw, 4rem)"
    fontWeight: 250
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
  label-small:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 650
rounded:
  sm: "4px"
  md: "6px"
  lg: "10px"
spacing:
  card-gap: "1rem"
  card-padding: "1.5rem"
  gutter: "clamp(1.25rem, 5vw, 4rem)"
  section: "clamp(4rem, 9vw, 7rem)"
  target: "2.75rem"
components:
  button-primary:
    backgroundColor: "{colors.laranja-lava}"
    textColor: "{colors.tinta-sobre-lava}"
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
  card-project:
    backgroundColor: "{colors.teal-elevado}"
    textColor: "{colors.osso}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
---

# Design System: Paulo Valleriote

## Overview

**Creative North Star: "O Caderno de Bastidores"**

Um caderno escuro onde cada seção é um capítulo numerado e o texto é a matéria principal. O tom é pessoal e sóbrio: primeira pessoa, hierarquia clara e muito respiro. O nome em maiúsculas leves abre a página; a ilustração 3D é a única peça com volume.

O sistema recusa o portfólio de freelancer com grade de skills e formulário. A cor vem do Legnaris, projeto do autor: um teal quase preto, um texto cor de osso e um laranja lava reservado ao que o leitor pode acionar ou que marca a identidade.

**Key Characteristics:**
- Tema escuro único na tela; a impressão usa tinta escura sobre papel branco.
- Uma só família, Archivo, variando peso e tamanho.
- Seções numeradas de 01 a 04, separadas por linhas finas.
- Um acento quente sobre neutros frios e osso.
- Movimento ligado ao scroll, sempre dispensável para ler.

## Colors

Paleta escura de teal profundo, com texto quente e um único acento.

### Primary
- **Laranja Lava** (`laranja-lava`): ação principal, saudação do hero, sublinhado de links, marcadores de lista, cursor de texto e seleção.
- **Laranja Lava Claro** (`laranja-lava-claro`): hover, anel de foco e marcação de rascunho.
- **Tinta sobre Lava** (`tinta-sobre-lava`): texto sobre preenchimento laranja.
- **Borda Brasa** (`borda-brasa`): contorno dos cards de projeto.

### Neutral
- **Teal Abissal** (`teal-abissal`): fundo da página.
- **Teal Faixa** (`teal-faixa`): fim do gradiente dos cards e fundo de blocos de código.
- **Teal Elevado** (`teal-elevado`): início do gradiente dos cards, citações, código em linha e barra de rolagem.
- **Osso** (`osso`): texto principal.
- **Branco de Ícone** (`branco-icone`): somente os ícones de redes no hero.
- **Osso Apagado** (`osso-apagado`): sobrenome do hero, descrições, metadados e listas de experiência.
- **Osso Linha** (`osso-linha`): divisórias e bordas neutras.
- **Osso Fantasma** (`osso-fantasma`): somente os números decorativos do menu e das seções. Tem 4,9:1 sobre o fundo da página.

### Impressão
No papel os mesmos tokens são trocados: fundo branco, texto `#161210`, secundário `#403a34`, acento `#a83d0c`.

### Named Rules
**A Regra da Brasa.** O laranja marca ação, foco ou identidade. Não preenche fundos de seção nem colore texto corrido.

## Typography

**Display Font:** Archivo Variable (com reserva métrica em Arial ou Roboto)
**Body Font:** a mesma família

**Character:** leve e ampla nos títulos, firme e legível no texto. O contraste vem do peso e do tamanho, nunca de uma segunda família.

### Hierarchy
- **Display** (200, até 6rem, 0.95): nome no hero, em maiúsculas, largura 105%. Abaixo de 60rem usa `clamp(2.75rem, 14vw, 6rem)`.
- **Headline** (250, até 2.75rem): títulos de seção em maiúsculas. O título de post usa até 4rem com `-0.015em`.
- **Title** (350, 1.625rem): artigos e experiências.
- **Card title** (600, 1.375rem): projetos.
- **Body** (400, 1.0625rem, 1.65): texto da interface.
- **Reading** (400, 1.125rem, 1.75): corpo dos posts, com no máximo 68ch.
- **Label** (650, 0.8125rem, 0.04em): menu em maiúsculas; `label-small` em telas estreitas.
- **Apoio:** `greeting` e `intro` no hero, `section-number` nas seções, `page-title` nas páginas internas, `lede` em descrições, `action` em botões e `meta` em metadados.

### Named Rules
**A Regra de Uma Família.** Hierarquia se resolve com peso, tamanho e caixa da Archivo.

## Layout

Coluna central de até 76rem com margem lateral fluida (`gutter`); posts em 46rem. A partir de 60rem, o hero fica em duas colunas (1.15 e 0.85) e cada seção divide título e conteúdo (5 e 7). A seção de projetos ocupa a largura toda: um card em destaque com dois terços e dois empilhados no terço restante. Abaixo de 60rem tudo vira uma coluna.

Até 30rem o seletor de idioma sobe para cima do menu e os números do menu somem. Abaixo de 21.5rem o menu vira uma grade 2×2.

O ritmo é aberto: seções com `section` de respiro vertical, cards com intervalo curto. Todo controle isolado tem alvo mínimo de `target`; links dentro de frases são exceção.

## Elevation & Depth

Hoje a interface é plana: não há `box-shadow`. A profundidade vem de linhas finas, do gradiente de `teal-elevado` para `teal-faixa` nos cards e das camadas da ilustração, que se movem com o ponteiro e, quando há mapa de profundidade, giram em WebGL.

Sombras são permitidas em componentes novos. Nenhum valor está definido; o primeiro uso deve registrá-lo aqui.

### Named Rules
**A Regra da Sombra com Origem.** Uma sombra tem deslocamento e desfoque suave. Halo colorido sem deslocamento é decoração e não entra.

## Shapes

Cantos discretos em três passos: `sm` no código em linha, `md` em botões, ícones, citações e blocos de código, `lg` nos cards. Contornos de 1px. Não há pílulas nem círculos na interface.

## Components

A direção para componentes novos é **tátil e marcante**: presença clara, contraste e resposta visível ao ponteiro e ao foco. Os componentes atuais, descritos abaixo, são mais contidos; torná-los mais marcantes é uma mudança à parte.

### Buttons
- **Primary:** preenchido em laranja lava, texto em tinta sobre lava, peso 650, 0.9375rem, altura `target`.
- **Hover / Focus:** o fundo clareia; foco com contorno de 2px em lava claro, afastado 4px.
- **Ícone:** quadrado de `target`, borda `osso-linha`, ícone branco de 1.25rem; no hover, borda e ícone em lava claro.
- **Resumo expansível:** contorno laranja, sem preenchimento ("Read more").

### Cards / Containers
- **Corner Style:** `lg`.
- **Background:** gradiente a 160° de `teal-elevado` para `teal-faixa`.
- **Border:** 1px em `borda-brasa`.
- **Internal Padding:** `card-padding`; metadados empurrados para a base.
- **Captura:** no hover a imagem cresce para 1.02 em 400ms, sem mover o card.

### Linhas de artigo e experiência
Lista sem caixa, separada por linhas `osso-linha`. Título em `title`, metadados em 0.875rem `osso-apagado`. A linha inteira do artigo é clicável pelo link do título; no hover, o título fica em lava claro.

### Tags e filtro
Na linha do artigo e no cabeçalho do post, as tags são links de texto com `#`, em `meta`, `osso-apagado`, com sublinhado laranja. Na página de artigos, o filtro é uma fileira de botões de altura `target`, canto `md` e borda `osso-linha`; o escolhido é preenchido em laranja lava. Um filtro por vez, guardado em `?tag=`.

### Navigation
Menu numerado no topo, em maiúsculas, sem sublinhado; hover em lava claro. O seletor de idioma é um link sublinhado à direita. Há um link para pular ao conteúdo.

### Cabeçalho de seção
Número grande em peso 200 e `osso-fantasma`, seguido do título em maiúsculas. A numeração segue a ordem do menu.

### Ilustração do topo
Camadas recortadas sobre uma tela de proporção 2:3: a figura reage ao ponteiro e quatro objetos flutuam em ciclos de 5.6 a 7.6s. Um botão pausa o movimento. Os objetos param fora da tela.

### Movimento
- **Entrada do nome:** revelação por `clip-path` em 900ms, `cubic-bezier(0.16, 1, 0.3, 1)`, com 100ms entre linhas.
- **Chegada por scroll:** títulos de seção usam a mesma revelação lateral; conteúdo, cards e experiências sobem até 6rem, limitados a 12% da altura da tela. A opacidade completa na metade do intervalo.
- **Intervalos:** limitados pela altura da tela (`min` entre rem e `svh`), para telas baixas não ficarem com texto apagado.
- **Um por vez:** projetos e experiências entram individualmente; no desktop, o segundo card e a primeira experiência atrasam.
- **Alternativas:** com movimento reduzido, na impressão ou sem suporte a `animation-timeline`, o conteúdo está simplesmente visível.

## Do's and Don'ts

### Do:
- **Do** usar os tokens de `:root`; a paleta de impressão depende deles.
- **Do** manter o conteúdo visível por padrão; animação é acréscimo.
- **Do** separar conteúdo com linhas finas e respiro antes de criar um card.
- **Do** dar a todo controle isolado pelo menos 2.75rem de alvo e foco visível.
- **Do** escrever as animações de scroll com propriedades separadas; o minificador quebra o atalho com `animation-timeline`.

### Don't:
- **Don't** montar o portfólio de freelancer com grade de skills e formulário.
- **Don't** introduzir uma segunda família tipográfica de destaque.
- **Don't** usar `osso-fantasma` em texto que o leitor precisa ler.
- **Don't** animar a seção inteira e seus itens ao mesmo tempo.
- **Don't** usar halo colorido como sombra.
