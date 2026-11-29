---
draft: false
---

Backend Engineer (Go/Golang) at Pismo (Visa), building the ledger and transaction limit services behind a core banking, payments and card issuing platform, at ~3,000 requests per second across 25+ production environments.

<details>
<summary><span class="more">Read more</span><span class="less">Read less</span></summary>

I build and maintain Go APIs and workers. Some serve synchronous HTTP requests; others consume and publish events through AWS SQS and SNS. Where the database and messaging must stay consistent, we use the transactional outbox pattern; where they don't, services publish directly and stay simpler.

- **Stack:** Go (Golang), AWS (SQS, SNS), SQL (PostgreSQL, CockroachDB), NoSQL (DynamoDB), Docker, Kubernetes, Terraform
- **Observability:** OpenTelemetry, distributed tracing, structured logging
- **Patterns:** event-driven architecture, transactional outbox, microservices, multi-tenancy
- **Domain:** core banking, payments and card issuing (ledger and transaction limit rules)

### Impact at Pismo (Visa)

- Cut our services' log volume by ~33% (from 4.5% to 3% of all logs generated across the platform) through structured logging improvements.
- Improved production observability with OpenTelemetry, distributed tracing and structured logging.
- Expanded regression test coverage, reducing manual validation before deployments.

### Earlier, at SG Desenvolvimento

- Built a unified payment gateway in Node.js that halved the time to integrate a new payment provider.
- Reduced response times of legacy Java/Spring systems by ~45% through query and algorithm optimization.

I use agentic AI tools daily (Claude, Codex and other providers) for research, implementation, debugging and refactoring, and validate every change with automated tests and code review.

AWS Certified Developer – Associate. Fluent professional English.

Based in Brazil (UTC-3). Open to remote Backend / Software Engineering roles, full-time or as a contractor.

### Education and certifications

- Technology Degree in Computer Systems, Federal Fluminense University (UFF), July 2023 – present
- Full Stack Software Development Certification, Cubos Academy, August 2022 – May 2023
- AWS Certified Developer – Associate
- AWS Certified Cloud Practitioner

</details>
