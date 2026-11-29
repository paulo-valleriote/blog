---
title: "Observabilidade não é logar tudo"
description: "Do cliente de banco e da intuição aos logs, alertas, traces e percentis: o que registrar, o que deixar de fora e como começar a praticar."
date: 2026-11-29
type: note
tags: [backend, observability]
draft: false
---

Passei o primeiro ano da minha carreira como dev "monitorando" sistema com um cliente de banco e muita intuição.

Sempre que algo dava errado, ou eu suspeitava de um bug, o roteiro era o mesmo: abrir o DBeaver, olhar os dados, tentar reproduzir na minha máquina e torcer para descobrir uma solução. Às vezes para um problema que nem era um erro, para início de conversa.

Nem eu, nem ninguém que trabalhava comigo, pensava em como facilitar a nossa vida e tornar mais fácil descobrir o que estava errado. Eu descobria um bug quando alguém me contava.

Eu até tinha ouvido falar de ferramentas como Grafana e Prometheus. Mas conhecer o nome é diferente de saber usar e de entender por que elas importam.

## O que mudou

Principalmente depois de começar a trabalhar em uma empresa com um volume enorme, observabilidade virou parte da rotina:

- **Logs estruturados:** você busca em vez de reproduzir.
- **Alertas:** o sistema avisa antes de o problema virar ticket.
- **Tracing:** você acompanha a requisição pelas várias camadas.
- **P95 e P99:** a média esconde justamente quem está sofrendo.

Um exemplo com números inventados para esse último ponto: de 100 requisições, 94 respondem em 100 ms e 6 levam 4 segundos. A média fica em 334 ms, um número que não descreve nenhuma delas. O P95 é de 4 segundos, e é ele que mostra que tem gente esperando.

Esse é um dos tópicos que eu mais ignorei no começo da carreira, e teria sido extremamente importante nos sistemas em que eu trabalhava.

Mas talvez tenha sido bom. Junto com o entendimento de como usar, hoje tenho maturidade para saber que um sistema observável e rastreável não é um sistema que loga tudo.

## A tentação de logar tudo

Quando eu ainda estava me achando no assunto, a tentação era logar cada ação e cada request. Vai que precisa.

O pulo do gato não é ter terabytes de dados jogando o custo lá em cima e ocupando espaço precioso. É ter a informação certa. Quando algo quebrar, o log precisa mostrar exatamente qual foi o erro e quais informações cruciais do fluxo estavam presentes naquele momento.

Dado que não tem importância no fluxo só aumenta o ruído. E, na hora do incidente, ruído esconde problema.

Em Go, com o `log/slog`, um exemplo ilustrativo de um pagamento que falhou:

```go
slog.ErrorContext(ctx, "payment capture failed",
    "request_id", requestID,
    "order_id", order.ID,
    "customer_id", order.CustomerID,
    "provider_status", resp.StatusCode,
    "error", err,
)
```

A mensagem é fixa, então dá para buscar por ela. Os campos dizem qual requisição, qual pedido, qual cliente e o que o provedor respondeu. O corpo da requisição não está ali.

## O que você guarda também precisa de cuidado

Acho que esta é a parte mais ignorada. Senha, token, CPF, e-mail, dado de cartão: quando vão para um log, vão parar em um lugar com retenção longa e acesso amplo.

A minha regra:

- O que não ajuda a diagnosticar **não entra**.
- O que ajuda, mas é sensível, **entra mascarado ou como identificador**, nunca o valor em si.

No exemplo acima, `customer_id` permite chegar ao cliente sem escrever o e-mail ou o CPF de ninguém. Vale conferir também o que vem dentro do `err`, porque uma mensagem de erro pode carregar o dado que você teve o cuidado de não logar.

Antes de logar, pergunte: **"isso me leva a alguma conclusão?"**

Um log bom conta a história do erro. Um log ruim é um despejo de dados que ninguém vai ler, ou em que vão só passar o olho, e que ainda cria risco para você e para o seu usuário.

## Como começar

Hoje não tem mais desculpa. Com IA, o setup básico de logs, métricas e dashboards sai em uma hora (quiçá em alguns minutos), não em dias ou semanas.

Se você tem um projeto pessoal rodando, instrumente. Entenda quais fluxos da sua aplicação precisam de logs e quais dados devem entrar neles. É o melhor treino que existe, e um ótimo lugar para praticar o que logar e o que não logar.

E você, dá valor à observabilidade nos seus sistemas? Se sim, quanto tempo levou para perceber a importância dela?
