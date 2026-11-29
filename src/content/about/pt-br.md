---
draft: false
---

Engenheiro Backend (Go/Golang) na Pismo (Visa), construindo os serviços de ledger e de limites de transação por trás de uma plataforma de core banking, pagamentos e emissão de cartões, a ~3.000 requisições por segundo em mais de 25 ambientes de produção.

<details>
<summary><span class="more">Ler mais</span><span class="less">Ler menos</span></summary>

Construo e mantenho APIs e workers em Go. Alguns atendem requisições HTTP síncronas; outros consomem e publicam eventos via AWS SQS e SNS. Onde o banco de dados e a mensageria precisam permanecer consistentes, usamos o padrão transactional outbox; onde não precisam, os serviços publicam diretamente e continuam mais simples.

- **Stack:** Go (Golang), AWS (SQS, SNS), SQL (PostgreSQL, CockroachDB), NoSQL (DynamoDB), Docker, Kubernetes, Terraform
- **Observabilidade:** OpenTelemetry, tracing distribuído, logging estruturado
- **Padrões:** arquitetura orientada a eventos, transactional outbox, microsserviços, multi-tenancy
- **Domínio:** core banking, pagamentos e emissão de cartões (regras de ledger e de limites de transação)

### Impacto na Pismo (Visa)

- Reduzi em ~33% o volume de logs dos nossos serviços (de 4,5% para 3% de todos os logs gerados na plataforma) com melhorias em logging estruturado.
- Melhorei a observabilidade em produção com OpenTelemetry, tracing distribuído e logging estruturado.
- Ampliei a cobertura de testes de regressão, reduzindo a validação manual antes dos deploys.

### Antes, na SG Desenvolvimento

- Construí um gateway de pagamentos unificado em Node.js que reduziu à metade o tempo de integração de um novo provedor de pagamento.
- Reduzi em ~45% os tempos de resposta de sistemas legados em Java/Spring com otimização de consultas e algoritmos.

Uso ferramentas de IA agêntica diariamente (Claude, Codex e outros provedores) para pesquisa, implementação, debugging e refatoração, e valido cada mudança com testes automatizados e code review.

AWS Certified Developer – Associate. Inglês profissional fluente.

Moro no Brasil (UTC-3). Aberto a vagas remotas de Backend / Engenharia de Software, em tempo integral ou como contractor.

### Formação e certificações

- Tecnólogo em Sistemas de Computação, Universidade Federal Fluminense (UFF), julho de 2023 – atual
- Certificação em Desenvolvimento de Software Full Stack, Cubos Academy, agosto de 2022 – maio de 2023
- AWS Certified Developer – Associate
- AWS Certified Cloud Practitioner

</details>
