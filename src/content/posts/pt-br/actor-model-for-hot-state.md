---
title: "Modelo de atores para estado quente"
description: "Do saldo de uma conta a atores virtuais: como um ator por entidade evita race conditions, o que muda com vários nós e quais trade-offs vêm junto."
date: 2026-12-17
type: note
tags: [backend, architecture]
draft: false
---

Pense em um sistema com fluxos de alto volume. Para calcular o saldo de uma conta, a lógica inicial costuma ser: buscar o saldo atual no banco, somar ou subtrair o valor da operação e salvar o novo saldo.

Tirando pormenores, funciona. Mas até quando escala?

## O problema: ler, somar, gravar

Com duas operações chegando ao mesmo tempo para a mesma conta, as duas podem ler o mesmo saldo antes de qualquer uma gravar. A última a escrever vence, e a outra some sem deixar rastro.

## Um ator por entidade

Uma possível solução são os atores: cada um associado a uma entidade e responsável por realizar as operações dela. Aqui, a conta dona do saldo.

Em vez de buscar o saldo no banco a cada operação, o ator o carrega na inicialização e mantém esse estado quente em memória. Cada nova operação vai para a *mailbox* e é processada em sequência. Depois de atualizar o estado interno, o ator o persiste no banco.

![Sem ator, duas requisições leem o saldo 100 e a última gravação (70) apaga a soma de 10. Com ator, as duas entram na mailbox da conta A e são processadas em sequência: o saldo em memória vai de 100 a 110 e a 80, e só então é persistido](../../../assets/posts/actor-mailbox.pt-br.svg)

Assim evitamos race conditions sem precisar de um lock para proteger o estado, desde que exista uma única instância.

## Com vários nós, o problema volta

Esse raciocínio vale para um nó só. Com múltiplos nós, cada um pode criar seu próprio ator para a mesma conta. Passamos a ter instâncias concorrentes trabalhando sobre o mesmo estado, e os problemas anteriores voltam.

Há várias maneiras de lidar com isso. Uma delas é o **controle otimista de concorrência**: escritas condicionais no banco, com uma coluna `version` indicando se a operação recebida ainda é válida. Se outra operação já atualizou o estado, a escrita falha e a operação precisa ser refeita sobre a versão mais recente.

![Os nós X e Y leram a versão 7. O nó X grava a versão 8 e o banco aceita. O nó Y tenta gravar a versão 8 sobre a versão 7 e é recusado. Ele relê a versão 8, refaz a operação e grava a versão 9. A operação leva um id único, então nenhuma é aplicada duas vezes](../../../assets/posts/actor-optimistic.pt-br.svg)

Para os retries serem seguros, entra a **idempotência**: um identificador único por operação e algum mecanismo de deduplicação garantem que ela nunca seja aplicada mais de uma vez, mesmo com várias tentativas.

## Atores virtuais

Para evoluir a abordagem, podemos virtualizar esse comportamento. Com atores virtuais, a identidade lógica do ator fica separada da localização física dele no cluster.

Não importa se a requisição chega ao nó X ou ao nó Y: se ela é para o ator da conta A, precisa ser encaminhada ao nó responsável por ele. Se o ator não existir, pode ser criado sob demanda.

![Uma requisição chega ao nó X e outra ao nó Z, ambas para a conta A. O diretório diz que a conta A vive no nó Y, e as duas são encaminhadas para lá](../../../assets/posts/actor-virtual-routing.pt-br.svg)

Isso traz uma nova gama de preocupações:

- mecanismos para descoberta de membros do cluster;
- gerenciamento da localização dos atores;
- estratégias de posicionamento e de coordenação quando a composição do cluster muda.

Ferramentas como Kubernetes e ZooKeeper podem fazer parte dessa infraestrutura, além da lógica de identidade e localização dos atores. Diversas bibliotecas atacam esses problemas para as principais linguagens do mercado.

## O ciclo de vida das ativações

Os atores são criados sob demanda, geralmente na primeira mensagem recebida, e removidos da memória depois de um timeout. Esse ciclo permite trabalhar com milhões de identidades lógicas sem manter todas as instâncias em memória o tempo todo.

![Um ator inativo existe só como estado no banco. A primeira mensagem o ativa e carrega o estado. Enquanto ativo, processa a mailbox. Ocioso até o timeout, passiva: drena a mailbox, persiste e libera a memória, voltando a inativo](../../../assets/posts/actor-lifecycle.pt-br.svg)

O custo é que três coisas precisam ser garantidas:

- mensagens pendentes não se perdem durante a passivação (a desativação);
- o estado pode ser recuperado em uma nova ativação;
- falhas de posicionamento não geram instâncias concorrentes para o mesmo estado.

## O preço

Esta é apenas uma abordagem para processamento concorrente em sistemas distribuídos. Como as outras, tem trade-offs que precisam ser considerados antes da adoção.

Um ator por entidade serializa as operações daquela entidade. Quando há concentração excessiva de requisições em poucas entidades, ela vira um gargalo. É um problema parecido com o das *hot partitions*, aqui chamado de *hot keys* ou *hot actors*.
