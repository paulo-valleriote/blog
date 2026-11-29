---
title: "Regras devem ser respeitadas, não lembradas"
description: "Agora a regra quebra o build: checks no lugar de prosa, o teste como contrato, contexto sob demanda e agentes em paralelo."
date: 2026-11-19
type: project
tags: [ai, agents, architecture, testing]
draft: false
---

Assisti a uma [palestra da Lauren Tan sobre IA produzindo slop na codebase](https://www.youtube.com/watch?v=O_zcc6Xl12g) e uma parte me chamou muita atenção: a ideia de arquitetura orgânica, ou jardinagem.

A IA replica o que está na codebase. Comentário desatualizado, doc solto, workaround temporário que ninguém removeu: tudo vira padrão, porque o agente vê e copia. Quando a arquitetura vai sendo construída de forma orgânica pelos agentes, ela precisa de controle e de confiança. E essa confiança não pode depender de um humano no meio do loop revisando tudo.

Resolvi aplicar isso em um projeto pessoal.

## Regra que o computador decide vira check

Prosa não segura. Auditei 10 arquivos `AGENTS.md` (796 linhas): 19% (~148 linhas) eram regras desse tipo. Cerca de 34 já eram cobradas por CI ou lint e só repetiam isso, e cerca de 114 podiam virar checagem. A própria auditoria achou código quebrando essas regras.

O que fiz:

- Corrigi as violações existentes primeiro, para os checks já nascerem verdes.
- Configurei o `golangci-lint` com mensagens de erro que já dizem qual é a alternativa correta.
- Escrevi scripts de CI para o que nenhum linter cobre: sem comentários no código, nomes de testes, mudança de comportamento exige teste e drift de mocks.
- Montei hooks do Claude Code e pre-commit para feedback em segundos.
- Transformei cada regra cobrada em uma linha apontando para o check, ou apaguei.

O `AGENTS.md` ficou só com o que exige julgamento: contratos de domínio, armadilhas e o porquê das coisas.

## O teste é o contrato

Ninguém contrata "Query Engineer", mas "Prompt Engineer" virou assunto de novo no LinkedIn. O nome do cargo é o de menos. O que importa é como você diz para a IA o que ela precisa fazer, e a forma mais precisa que eu encontrei foi escrever o teste.

Depois que a IA passou a escrever boa parte do meu código, parei de revisar tanto a implementação e passei a revisar o teste. O modelo escreve código plausível muito rápido, e plausível não é o mesmo que correto. Explicar em texto o que eu quero deixa espaço para interpretação. Teste não deixa.

### Um arquivo de casos, duas linguagens

No [Legnaris](https://legnaris.paulovalleriote.io/), meu projeto de ficha de personagem, o mesmo comportamento precisa ser validado no servidor, em Go, e também no cliente, em TypeScript, e os dois têm que responder igual. É o caso das expressões de dados, como `1d20`. Então as duas suítes de teste leem o mesmo arquivo de casos, o [`testdata/dice/vectors.json`](https://github.com/paulo-valleriote/legnaris/blob/c021bf984b117398e9bd785bfac6bbff6a13511d/testdata/dice/vectors.json). Ele é o contrato: a IA só termina quando passa.

Um trecho dele, com um caso válido e um inválido:

```json
{
  "valid": [
    { "name": "implicit one die", "expr": "d20", "canonical": "1d20" }
  ],
  "invalid": [
    { "name": "empty", "expr": "", "class": "empty" }
  ]
}
```

Em Go, o [`parse_test.go`](https://github.com/paulo-valleriote/legnaris/blob/c021bf984b117398e9bd785bfac6bbff6a13511d/backend/internal/dice/parse_test.go) percorre os casos:

```go
for _, vec := range set.Valid {
    t.Run("Happy path: "+vec.Name, func(t *testing.T) {
        expr, err := dice.Parse(vec.Expr)
        require.NoError(t, err)
        assert.Equal(t, vec.Canonical, expr.String())
    })
}
for _, vec := range set.Invalid {
    t.Run("Error: "+vec.Name, func(t *testing.T) {
        _, err := dice.Parse(vec.Expr)
        require.Error(t, err)
        assert.Equal(t, vec.Class, classOf(t, err))
    })
}
```

Em TypeScript, o [`dice_parse.test.ts`](https://github.com/paulo-valleriote/legnaris/blob/c021bf984b117398e9bd785bfac6bbff6a13511d/web/src/test/dice_parse.test.ts) consome as mesmas listas:

```ts
it.each(diceVectors.valid)('Happy path: $name ($expr)', ({ expr, canonical }) => {
  const parsed = parseDice(expr);
  expect(parsed.ok).toBe(true);
  if (parsed.ok) {
    expect(canonicalForm(parsed.value)).toBe(canonical);
  }
});

it.each(diceVectors.invalid)('Error: $name is refused as $class', ({ expr, class: reason }) => {
  const parsed = parseDice(expr);
  expect(parsed.ok).toBe(false);
  if (!parsed.ok) {
    expect(parsed.error.class).toBe(reason);
  }
});
```

Se um dos lados interpretar uma expressão de outro jeito, o teste daquele lado falha.

### O que passei a exigir

- Edge case antes do caminho feliz.
- Integração contra infra de verdade.
- Race detector limpo.

O race detector já achou um lock recursivo que travava quando havia um escritor na fila, algo que eu não ia ver lendo o código.

Se a IA escreve o código, o teste é o que separa plausível de correto.

## Contexto sob demanda em vez de 60 mil linhas de docs

O repositório carregava ~60 mil linhas de documentação de design (40 specs, 14 ADRs, runbooks datados), boa parte desatualizada e sem ponto de entrada. Doc velha é perigosa para o agente: ele lê, acredita e replica. Eu já tinha abolido o uso de spec-driven e de comentários no código (agora uso as skills do mattpocock).

Troquei tudo por um `context.md` como índice e um `context/<feature>.md` por feature (12 arquivos). O agente carrega só a feature em que está trabalhando, e o CI exige que mexer na feature X atualize o `context/X.md`. Saíram ~65 mil linhas.

## Como escalei a execução

- Crio o épico usando `/grilling` para cobrir o que não enxerguei e ter mais contexto da feature.
- O Opus planeja, quebra o épico em tarefas pequenas com spec fechada e integra os resultados.
- O DeepSeek implementa as tarefas em paralelo, cada uma no seu git worktree.
- Um revisor, também DeepSeek, analisa cada diff.
- O CI e os hooks são o juiz final. Se o executor erra uma convenção, o build avisa e eu não preciso confiar que ele "leu" o `AGENTS.md`.

Esse refactor foi de ~50 tarefas, entregues em paralelo em poucas horas, no mesmo dia.
