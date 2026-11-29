---
title: "Outbox pra quem merece"
description: "Como garanto que uma mudança de plano não se perca no Legnaris: transactional outbox, relay com lease e retry, e por que quase nenhum outro evento passa por ele."
date: 2026-11-29
type: project
tags: [backend, architecture, testing]
draft: false
---

Imagine que alguém acabou de assinar um plano. O sistema grava o plano novo no banco e, na linha seguinte, vai publicar `plan.changed` para avisar o resto do mundo. Entre uma coisa e outra, o processo cai.

O cenário é hipotético, mas o buraco é real. O banco diz que o plano mudou. Quem dependia do evento nunca fica sabendo. E não sobra nada para tentar de novo, porque a intenção de publicar só existia na memória do processo que morreu.

Isso é o *dual write*: duas escritas em sistemas diferentes, sem uma transação que cubra as duas.

No [Legnaris](https://legnaris.paulovalleriote.io/), meu projeto de ficha de personagem, resolvi isso com um transactional outbox. Mas só para os eventos que não podem se perder.

## Por que o óbvio não resolve

**Inverter a ordem.** Publicar primeiro e salvar depois troca um problema por outro. Se o banco falhar, você anunciou uma mudança que não aconteceu.

**Tentar o `publish` de novo.** Um retry em memória ajuda quando o broker pisca. Não ajuda quando quem faria o retry é o processo que caiu.

**Colocar o `publish` dentro da transação.** O broker não participa da transação do banco. Se o commit falhar depois do envio, a mensagem já saiu. E a transação fica aberta esperando a rede.

O que falta é a intenção de publicar ficar gravada no mesmo lugar, e no mesmo instante, que a mudança.

## O evento entra na mesma transação

A ideia do outbox é simples: em vez de publicar, você grava o evento em uma tabela (no meu caso, a coleção `event_outbox`) dentro da mesma transação que altera a entidade. Ou as duas escritas acontecem, ou nenhuma.

No Legnaris, o consumidor de billing lê a assinatura no Stripe e só depois abre a transação ([`consumer.go`](https://github.com/paulo-valleriote/legnaris/blob/2afda39e379344e7c69edf85d34bb789277f6f17/backend/internal/billing/consumer.go)). Um trecho resumido:

```go
return c.deps.Tx.WithTransaction(ctx, func(txCtx context.Context) error {
    written, _, err := c.writeSnapshot(txCtx, ev.UserID, snap, readAt, now)
    if err != nil {
        return err
    }
    if !written {
        return c.deps.Ledger.MarkEventProcessed(txCtx, ev.ID, ReasonIgnored, now)
    }
    return c.deps.Ledger.MarkEventProcessed(txCtx, ev.ID, "", now)
})
```

Lá dentro, `writeSnapshot` atualiza a assinatura e recalcula o plano. Se o plano mudou, o evento é gravado com o mesmo contexto, aqui com o tratamento de erro encurtado:

```go
version, err := c.deps.Ledger.SetPlan(ctx, userID, derived)
if err != nil {
    return false, err
}
entry, err := outbox.NewEntry(events.Event{
    Type:             PlanChangedEvent,
    AggregateType:    userAggregate,
    AggregateID:      userID,
    AggregateVersion: version,
    Data:             map[string]string{"from": current, "to": derived},
}, now)
if err != nil {
    return false, err
}
if err := c.deps.Outbox.Insert(ctx, entry); err != nil {
    return false, err
}
```

Repare no que não aparece: nenhuma chamada ao RabbitMQ. A requisição ao Stripe também fica fora da transação. Dentro dela só há banco.

Um detalhe de quem usa MongoDB: transação com mais de um documento exige replica set, então o Legnaris roda um, mesmo que de um nó só.

## O relay publica depois

Gravar o evento não entrega nada. Quem entrega é um processo separado, o relay, que a cada 30 segundos procura linhas pendentes.

![O consumidor de billing grava o plano e o evento na mesma transação do MongoDB. Depois, o relay reivindica a linha pendente, publica no RabbitMQ, espera a confirmação do broker e só então marca a linha como publicada](../../../assets/posts/outbox-flow.pt-br.svg)

Como pode haver mais de uma réplica do relay, cada linha é reivindicada com um *lease*: um `findOneAndUpdate` grava quem pegou (`locked_by`) e até quando (`locked_until`, cinco minutos). O filtro é este ([`repository.go`](https://github.com/paulo-valleriote/legnaris/blob/2afda39e379344e7c69edf85d34bb789277f6f17/backend/internal/events/outbox/repository.go)):

```go
func claimFilter(now time.Time) bson.D {
    return bson.D{
        {Key: fieldStatus, Value: StatusPending},
        {Key: fieldNextAttemptAt, Value: bson.D{{Key: operandLTE, Value: now}}},
        {Key: operandOr, Value: bson.A{
            bson.D{{Key: fieldLockedUntil, Value: nil}},
            bson.D{{Key: fieldLockedUntil, Value: bson.D{{Key: operandLTE, Value: now}}}},
        }},
    }
}
```

Em português: pendente, já na hora de tentar e sem dono, ou com um dono cujo prazo venceu. Se um relay morrer segurando uma linha, ela volta para a fila sozinha. O preço é que ela fica invisível até o lease expirar.

Publicar também não basta. O relay espera o *publisher confirm* do broker e só então marca a linha como `published`. As publicadas são removidas depois por um índice TTL, em sete dias por padrão.

## Quando o broker cai

Cada evento do outbox tem três tentativas. Depois da primeira falha, o relay espera 5 minutos. Depois da segunda, 30. Se a terceira falhar, a linha vira `dead`. A política cabe em poucas linhas ([`main.go`](https://github.com/paulo-valleriote/legnaris/blob/2afda39e379344e7c69edf85d34bb789277f6f17/backend/cmd/relay/main.go)):

```go
const eventOutboxAttemptCap = 3

func eventOutboxRetryDelay(attempt int) time.Duration {
    if attempt <= 1 {
        return 5 * time.Minute
    }
    return 30 * time.Minute
}
```

A primeira versão não era assim: tentava de novo na passada seguinte, a cada 30 segundos, até a quinta falha. Pelas contas, uma queda de dois a três minutos no broker bastava para matar um evento que existia justamente para não se perder. Descobri isso revisando o código para escrever este post, e [corrigi antes de publicar](https://github.com/paulo-valleriote/legnaris/pull/332).

A política nova cobre cerca de 35 minutos de indisponibilidade. O trade-off é que uma falha momentânea também espera 5 minutos.

`dead` não significa perdido: a linha continua no banco, e o TTL não a remove. Mas ninguém tenta de novo sozinho, e ainda não existe um comando de replay. Um alerta avisa que a fila falhou, e alguém precisa olhar. Outbox não dispensa operação.

## O preço

**A entrega é *at-least-once*.** Se o relay cair depois da confirmação e antes de marcar a linha, o evento será publicado de novo. Por isso o ID do envelope vai como `MessageId`: quem consumir precisa deduplicar por ele.

**Não há garantia de ordem.** O envelope carrega a versão da entidade, para quem consome poder decidir o que é velho.

**Há mais peças.** Uma escrita a mais, um processo a mais para rodar e monitorar, e uma coleção que pode acumular problema se ninguém olhar.

Em troca, a garantia é testável. O teste abaixo injeta uma falha logo depois do insert no outbox e confere que as duas escritas foram desfeitas ([`repository_test.go`](https://github.com/paulo-valleriote/legnaris/blob/2afda39e379344e7c69edf85d34bb789277f6f17/backend/internal/events/outbox/repository_test.go)):

```go
t.Run("Error: a crash after the outbox insert rolls back both writes", func(t *testing.T) {
    mdb, repo := newOutboxFixture(t)
    entryID := newUUIDString(t)

    crashing := db.NewTransactor(mdb.Client(), failAt(db.StepAfterOutboxInsert))
    err := writeEntityAndEntry(context.Background(), crashing, repo, mdb, entryID, newEntryFor(t, now))
    require.ErrorIs(t, err, db.ErrTransactionAborted)
    assert.Equal(t, int64(0), countDocs(t, mdb, entityCollection))
    assert.Equal(t, int64(0), countEntries(t, mdb))
})
```

O mesmo arquivo tem um caso de borda que vale o alerta: um insert feito com o contexto de fora, e não com o da transação, **não participa dela**. O código compila, o caminho feliz funciona e a garantia não existe.

## Quem merece

No Legnaris, só dois eventos passam pelo outbox: `plan.changed` e `user.deleted`. O critério é este: se quem reage ao evento perder esse fato, o estado dele fica errado. Alguém continua com um plano que não tem, ou guarda dados de uma conta que não existe mais.

Os outros, como `sheet.updated` ou `campaign.created`, são *best-effort*. Vão para um buffer em memória e a requisição não espera o RabbitMQ. Se o broker estiver fora ou o buffer encher, o evento é descartado e uma métrica conta o descarte. Para análise de uso, um número aproximado serve.

Dar a mesma garantia a todos os eventos seria pagar escrita, armazenamento e operação por fatos que ninguém sentiria falta. A pergunta que eu faço antes não é "como publico com segurança?", é **"o que quebra se este evento sumir?"**

E no seu sistema: você sabe dizer quais eventos não podem se perder?
