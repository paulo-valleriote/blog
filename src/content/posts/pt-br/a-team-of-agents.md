---
title: "Opus manda, DeepSeek executa: meu time de agentes"
description: "Como uso o OpenBot com papéis diferentes para planejar, implementar e revisar, como o time chegou nesse formato e o que saiu em menos de três dias."
date: 2026-11-29
type: project
tags: [ai, agents]
draft: false
---

É uma forma engraçada de trabalhar, porque você minimiza muito a sua atuação: se torna importante no começo e um pouco menos importante no final.

Todas as features sou eu que planejo, e a palavra final é minha. Os agentes fazem o resto, do rastreio no Jira até a entrega do PR já revisado. Testei isso no [Legnaris](https://legnaris.paulovalleriote.io/), meu projeto de gerenciamento de fichas de RPG, com o OpenBot rodando em uma VPS.

![Os nove agentes no OpenBot: BOSS, PO, PM, CTO, SRE, Designer, Dev Front-End, Dev Back-End e QA](../../../assets/posts/openbot-team.png)

## Quem faz o quê

| Papéis | Modelo | Função |
| --- | --- | --- |
| BOSS, PO, PM, CTO | Claude Opus, low effort | Mandam, conversam em alto nível e orquestram |
| SRE | Claude Opus, low effort | Cuida de infra, deploy e secrets, e corrige o que não envolve código |
| Dev Front-End, Dev Back-End | DeepSeek 4.1 | Implementam |
| Designer, QA | DeepSeek 4.1 | Só revisam |

A divisão que mais importa é a última: quem revisa não é quem escreve.

## O caminho de uma feature

Eu entro no começo, para definir a feature, e no final, para revisar e testar.

![Fluxo de uma feature: eu levo a ideia ao PO, quando falta definir, ou direto ao CTO. O CTO quebra em tarefas, o PM cria os cards, o CTO distribui para os devs, que abrem os PRs. Designer e QA revisam e devolvem achados. O CTO avisa que está pronta, eu reviso e testo, e o merge acontece](../../../assets/posts/feature-flow.pt-br.svg)

## Como o time chegou nesse formato

Cada papel entrou por causa de uma necessidade:

1. **Primeira versão:** PM, CTO e devs.
2. **Designer e QA:** senti que precisava de revisores.
3. **PO:** percebi mais erros em features pouco definidas. Ele nasceu para comparar ideias e refinar o produto.
4. **SRE:** nasceu para focar em infra, deploy e gerenciamento de secrets. No [#297](https://github.com/paulo-valleriote/legnaris/pull/297), corrigiu o Prometheus de produção, que reiniciava em loop e deixava os dashboards sem dados.

## O que a revisão pegou

**O teste que não testava.** O QA removeu de propósito a proteção que um teste deveria cobrir, e o teste continuou passando. Depois da correção, a mesma remoção passou a quebrá-lo ([#279](https://github.com/paulo-valleriote/legnaris/pull/279)).

**A simulação otimista.** Um teste fingia que o servidor aceitava um membro repetido em uma campanha. Na verdade, ele recusava. O QA percebeu, e o servidor foi corrigido ([#283](https://github.com/paulo-valleriote/legnaris/pull/283)).

**O chat por cima do botão.** O painel do chat cobria os controles de salvar da ficha. O Designer bloqueou a entrega ([#293](https://github.com/paulo-valleriote/legnaris/pull/293)), e a correção veio no [#305](https://github.com/paulo-valleriote/legnaris/pull/305).

## O que dá errado

Algumas tarefas sofrem alucinação e não entregam exatamente o que foi pedido.

Um exemplo: pedi que os jogadores não pudessem abrir as fichas de NPCs e inimigos. Os agentes entenderam que o problema era o nome ([#310](https://github.com/paulo-valleriote/legnaris/pull/310)).

![Diagrama comparando o esperado e o entregue no PR #310. Esperado: o mestre revela o NPC, o jogador vê o card com o nome e não abre a ficha, que é só do mestre. Entregue: o nome do NPC foi escondido, mas o jogador ainda abria e lia a ficha](../../../assets/posts/npc-sheet-expected-delivered.pt-br.svg)

Apontei o desalinhamento, e a regra certa saiu em dois PRs: o [#315](https://github.com/paulo-valleriote/legnaris/pull/315) no servidor e o [#316](https://github.com/paulo-valleriote/legnaris/pull/316) na tela.

## O que foi entregue

Peguei o intervalo do [PR #263](https://github.com/paulo-valleriote/legnaris/pull/263) ao [PR #321](https://github.com/paulo-valleriote/legnaris/pull/321), de 26 a 29 de novembro de 2026. Foram **56 PRs do OpenBot com merge em menos de três dias**, com tempo mediano de cerca de 1h50 entre abrir e fazer o merge. Somados, são 27.368 linhas adicionadas e 2.281 removidas, contando testes, documentação e datasets.

| Frente | PRs | O que saiu |
| --- | --- | --- |
| Chat em tempo real | 17 | Mensagens, não lidas e moderação |
| Fichas | 17 | Salvamento, nome e correções |
| Campanhas | 10 | Convites, leitura e NPCs |
| Base | 12 | Infra, IA, testes e segurança |

Número de PRs não é medida de qualidade. Como o fluxo foi sendo adaptado aos poucos, nem tudo seguiu o desenho atual: 27 desses PRs têm revisão registrada no GitHub.

## Quanto custa

| Item | Por mês |
| --- | --- |
| Claude | R$ 120 |
| OpenCode | R$ 50 |
| VPS que roda o OpenBot | cerca de R$ 49 |
| **Total** | **cerca de R$ 219** |

## Para fechar

O que mais mudou o resultado não foi colocar mais agentes escrevendo código. Foi dar um papel para cada problema que apareceu: alguém para revisar, alguém para definir melhor, alguém para cuidar da operação.

E continua sendo uma forma engraçada de trabalhar. A minha parte pesa no começo, quando a feature precisa ficar clara. Quanto melhor ela é definida ali, menos sobra para corrigir no final.

Sobre os checks que também julgam o que a IA escreve, contei no [primeiro artigo](/pt-br/posts/rules-that-break-the-build/).
