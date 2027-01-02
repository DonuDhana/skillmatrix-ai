# SkillMatrix AI Deployment Architecture

## Purpose

This document describes the target deployment architecture for SkillMatrix AI. It is written as a portfolio cloud design, not as a claim that every proposed AWS service is currently deployed.

The default operating model is **₹0/month recurring infrastructure cost**:

- Run the primary development environment on a developer workstation.
- Prefer free-tier eligible services where a separate hosted environment is useful.
- Use AWS only for short, explicitly approved demonstrations.
- Tear down demonstration resources immediately after validation.
- Never assume that a provider's free tier is permanent, unlimited, or available to every account.

**No AWS resources are created by this document or by the repository changes associated with it.** All AWS sections below are proposed options. Before any provisioning, the expected and maximum cost must be verified in the current AWS account, and explicit approval must be obtained from the repository owner.

## Status Key

- **Implemented**: Present in the repository or confirmed by project configuration.
- **Local available**: Supported by the local design but not all components are currently configured.
- **Proposed**: A future option that requires design review and cost approval.
- **Temporary**: Intended to exist only for a bounded demonstration or test.

## 1. Architecture Overview

### Logical Architecture

```mermaid
flowchart LR
    User[User browser]
    Web[React and TypeScript frontend]
    Nginx[Proposed Nginx reverse proxy and load balancer]
    API1[Spring Boot instance 1]
    API2[Spring Boot instance 2]
    Auth[Spring Security]
    MySQL[(MySQL 8.4)]
    Qdrant[(Qdrant vector database)]
    Ollama[Ollama AI runtime]
    Files[Uploaded and generated files]

    User --> Web
    Web -->|HTTPS API requests| Nginx
    Nginx -->|Round-robin or least-connections| API1
    Nginx -->|Round-robin or least-connections| API2
    API1 --> Auth
    API2 --> Auth
    API1 --> MySQL
    API2 --> MySQL
    API1 --> Qdrant
    API2 --> Qdrant
    API1 --> Ollama
    API2 --> Ollama
    API1 --> Files
    API2 --> Files
```

### Implemented and Proposed Capability Summary

| Area | Status | Details |
|---|---|---|
| React and TypeScript frontend | Implemented | Vite build and repository CI |
| Java 21 and Spring Boot backend | Implemented | Spring Boot modular monolith |
| MySQL 8.4 | Implemented locally | Docker Compose service and CI test service |
| Flyway | Implemented | Dependency configured for schema migrations |
| Spring Security | Implemented | API security foundation |
| Docker Compose | Implemented | Local MySQL development service |
| GitHub Actions CI | Implemented | Frontend build/lint and backend Maven verification |
| SonarQube Cloud | Implemented | CI analysis integrated |
| AWS OIDC from GitHub Actions | Confirmed by project context | Integration exists outside this document |
| Nginx Open Source | Proposed | Optional reverse proxy, load balancer and static file server; not currently installed or configured |
| Qdrant | Local/future work | Documented in architecture; not in the current Compose file |
| Ollama and Spring AI | Proposed/local | Local AI runtime; Spring AI integration is planned |
| Redis | Optional/proposed | Cache, rate limiting or session support where needed |
| RabbitMQ | Optional/proposed | Asynchronous event and worker communication if justified |
| AWS hosted deployment | Proposed | Optional temporary demonstration only |
| Application tracing | Proposed | OpenTelemetry, with a low-cost or local backend |

## 2. Local Development Architecture

The local environment is the primary zero-cost environment and the source of truth for implementation.

```mermaid
flowchart TB
    Developer[Developer workstation]

    subgraph Local Browser
        Vite[Vite dev server]
        React[React and TypeScript]
    end

    subgraph Docker Compose
        MySQL[(MySQL 8.4)]
        OptionalQdrant[(Qdrant - future)]
        OptionalRedis[(Redis - future)]
        OptionalRabbit[(RabbitMQ - future)]
    end

    subgraph Local Processes
        Backend[Spring Boot on Java 21]
        Ollama[Ollama]
        LocalFiles[Local file storage]
    end

    Developer --> Vite
    Vite --> React
    React -->|localhost API| Backend
    Backend --> MySQL
    Backend -. optional .-> OptionalQdrant
    Backend -. optional .-> OptionalRedis
    Backend -. optional .-> OptionalRabbit
    Backend -. AI inference .-> Ollama
    Backend --> LocalFiles
```

### Current Local Services

The checked-in Compose file currently provides MySQL 8.4 on host port `3307`, using a persistent Docker volume. The frontend and backend run as local processes, while Docker supplies the database. The current Compose file does **not** start Qdrant, Redis or RabbitMQ.

### Proposed Nginx Local Setup

**Proposed/Future:** Nginx is not currently configured or present in the checked-in Docker Compose file. A future local demonstration could run the Nginx Open Source container as the single entry point for API traffic while two Spring Boot containers or processes use separate ports.

```mermaid
flowchart LR
    Client[Client or React frontend]
    Nginx[Future Nginx Open Source container]
    API1[Spring Boot instance 1, local port 8081]
    API2[Spring Boot instance 2, local port 8082]
    MySQL[(Shared MySQL 8.4)]
    Qdrant[(Future Qdrant container)]
    Ollama[Local Ollama runtime]

    Client -->|HTTP or HTTPS| Nginx
    Nginx -->|upstream instance 1| API1
    Nginx -->|upstream instance 2| API2
    API1 --> MySQL
    API2 --> MySQL
    API1 -. optional .-> Qdrant
    API2 -. optional .-> Qdrant
    API1 -. AI calls .-> Ollama
    API2 -. AI calls .-> Ollama
```

Multiple backend instances could also run as separate Java processes on ports such as `8081` and `8082`. Nginx could listen on another local port and forward `/api/*` requests to the upstream group. The React development server could be accessed separately or served through Nginx if static-file configuration is added.

This setup remains a proposed local demonstration. It must not be interpreted as an existing Docker Compose feature, and the existing Compose file would remain unchanged unless a separate future implementation is explicitly approved.

Recommended local conventions:

- Keep infrastructure secrets outside source control.
- Use environment variables or an ignored local `.env` file for database credentials.
- Bind MySQL to loopback for development.
- Use Ollama only for local inference and avoid sending portfolio data to an external AI provider.
- Add Qdrant, Redis and RabbitMQ to Compose only when their application features are implemented.

### Local Observability

Before adding hosted observability, use:

- Spring Boot Actuator health endpoints.
- Spring application logs.
- Docker container logs.
- Browser developer tools.
- SonarQube Cloud for static quality analysis.

For a future distributed trace, use OpenTelemetry with a local or developer-tool trace exporter rather than a continuously paid collector.

## 3. AWS Demonstration Architecture

AWS should be treated as an on-demand portfolio demonstration, not an always-on production target.

```mermaid
flowchart LR
    Reviewer[Portfolio reviewer]
    Actions[GitHub Actions]
    IAM[IAM deployment role]

    subgraph Optional AWS Demonstration
        CDN[Static hosting and CDN option]
        Nginx[Proposed Nginx on existing application host]
        App1[Spring Boot instance 1]
        App2[Spring Boot instance 2]
        DB[(Managed or local demonstration MySQL)]
        Vector[(Qdrant demo instance)]
        S3[(Object storage for files)]
        Secrets[Secrets Manager or Parameter Store option]
        Logs[Logs and metrics]
    end

    Reviewer --> CDN
    CDN --> Nginx
    Reviewer --> Nginx
    Nginx -->|Round-robin or least-connections| App1
    Nginx -->|Round-robin or least-connections| App2
    App1 --> DB
    App2 --> DB
    App1 --> Vector
    App2 --> Vector
    App1 --> S3
    App2 --> S3
    App1 -. reads .-> Secrets
    App2 -. reads .-> Secrets
    App1 --> Logs
    App2 --> Logs
    Actions -->|OIDC assume role| IAM
    IAM -->|Approved deployment| Nginx
```

This diagram is a reference model, not a deployment blueprint. For a temporary AWS demonstration, the preferred approach is to run Nginx Open Source on an existing application host rather than introduce a separately managed AWS Application Load Balancer or Network Load Balancer. Nginx can proxy public API traffic to two Spring Boot processes or containers on the same host or on an approved private network.

Nginx Open Source has no software licensing fee. It does not make AWS infrastructure free: EC2 compute, block storage, storage, public IP addressing, networking, data transfer and any optional AWS services can still incur charges.

### Temporary AWS Options

| Component | Preferred demonstration option | Charge risk |
|---|---|---|
| Frontend | Static export to a free-tier eligible or existing hosting account, or temporary S3 hosting | Storage, CDN requests, data transfer and custom-domain services may incur charges |
| Backend | Short-lived EC2 instance or time-bounded container service | Compute, load balancing, IP addressing and data transfer may incur charges |
| Reverse proxy/load balancer | Proposed Nginx Open Source on an existing application host | The software has no license fee, but compute, storage, public IP and networking charges still apply |
| Database | Temporary EC2-hosted MySQL, or a managed MySQL service only for a bounded test | Compute, storage, backups and public connectivity may incur charges |
| Qdrant | Container on the same temporary compute resource | Compute and storage are charged outside a free allowance |
| File storage | S3 bucket with lifecycle rules and private access | Storage, requests, data transfer and retention can incur charges |
| Secrets | AWS Secrets Manager or Systems Manager Parameter Store | Use must be verified against current pricing and free-tier limits |

AWS pricing and eligibility change over time. Verify the current account, region, free-tier status and the service's current pricing before provisioning. No service is guaranteed to remain free.

## 4. Deployment Options by Component

### Frontend

**Implemented locally:** Vite builds the React application.

**Zero-cost portfolio preference:** Keep the application on a local environment or use an account and provider that clearly remains free for the intended usage.

**AWS demonstration options:**

- Build and publish static assets to an S3 bucket behind CloudFront.
- Use a time-bounded static hosting stack for portfolio review.
- Configure a long cache lifetime for hashed assets and a short/no-cache policy for the entry document.

CloudFront, S3 and DNS/custom-domain configuration may incur or indirectly create charges. Provision only after cost verification.

### Nginx Reverse Proxy and Load Balancer

**Proposed/Future:** Nginx Open Source is an optional self-managed component between the client/React application and the Spring Boot instances. It is not currently deployed in the repository.

Nginx Open Source can provide:

- **Round-robin load balancing** across configured Spring Boot upstream instances.
- **Least-connections load balancing** to favor the upstream with fewer active connections.
- **Reverse proxying** of browser API requests to backend instances.
- **SSL/TLS termination** at the proxy edge.
- **Static file serving** for a built frontend or selected assets.
- **Basic passive failure detection and handling** during actual proxied requests. Nginx observes failures while forwarding requests to upstream servers and can temporarily avoid an upstream based on configured failure conditions.

This passive behavior is not the same as independent periodic active health probes. Nginx Open Source does not perform a separate continuous probe of upstream servers as a standard active health-check feature. Advanced active health checking, live activity monitoring and several enterprise traffic-management features require Nginx Plus and are not claimed as standard open-source capabilities. Standard open-source Nginx should be considered for routing and demonstration, not as a complete managed load-balancing or observability platform.

**Why Nginx for this portfolio:** Nginx Open Source provides useful reverse-proxy and load-balancing behavior without a managed cloud load-balancer fee or another separately provisioned commercial dependency. It is suitable for a single temporary host or local Docker demonstration. A managed AWS load balancer may offer stronger integrations and operational features, but it is not mandatory for this project's low-cost model and can introduce avoidable recurring charges.

For the AWS demonstration, Nginx should first be considered on an existing application host alongside the temporary backend instances. AWS Application Load Balancer and Network Load Balancer are not required components and should not be provisioned unless a future requirement and approved cost justify them.

### Backend

**Implemented:** Java 21, Spring Boot, Maven, Actuator and modular monolith layering.

**Local:** Run the backend on the workstation and connect it to local MySQL.

**AWS demonstration options:**

1. Deploy as a container image on a short-lived EC2 instance or time-bounded container platform.
2. Use a small managed container service only when orchestration and networking cost less than the operational overhead justify.
3. Consider serverless functions only after assessing cold-start, Spring Startup, database connectivity and timeouts.

Always enable health checks and stop or terminate compute after the demonstration.

### Database

**Implemented:** MySQL 8.4 in Docker for local development and CI.

**Proposed AWS:** Run MySQL on the same temporary EC2 instance for a short demo, or use a managed MySQL service for a separately bounded test.

Managed database options provide operational benefits but can be among the highest recurring costs. They are not the default at the ₹0/month target.

Use Flyway migrations, parameterized backups, encrypted storage and a private network path. Do not expose the database publicly.

### Vector Database

**Future/proposed:** Run Qdrant locally in Docker and in a temporary AWS demonstration.

For demonstrations:

- Keep Qdrant and the backend on the same temporary private network.
- Use Qdrant's local/disk-backed mode where sufficient.
- Avoid provisioned managed vector services unless a specific portfolio requirement is demonstrated.
- Define embedding lifecycle, collection ownership and rebuild procedures.

### File Storage

**Future/proposed:** Store uploaded documents and generated artifacts outside the application container.

Candidate options:

- Local filesystem or mounted Docker volume for development.
- S3 for a temporary AWS demonstration.
- S3-compatible object storage only if already available at an approved low cost.

Store only application-owned assets. Use private objects, presigned upload/download flows if required, lifecycle expiration and maximum object size limits.

### High Availability and Limitations

**Future:** A single Nginx instance is a potential single point of failure. If it stops or the host fails, clients may lose access even when multiple Spring Boot instances are healthy.

Future high-availability improvements could include:

- Running Nginx on separate hosts or containers.
- Using a floating IP or approved DNS failover mechanism.
- Rehealing or replacing unhealthy proxy instances automatically.
- Monitoring Nginx availability, upstream response times and failed requests.
- Reviewing Nginx Plus or a managed load balancer only if the added cost and operational benefit are explicitly approved.

These improvements are not part of the current implementation and should not be assumed. Nginx load balancing also does not provide application high availability by itself. Spring Boot instances still need safe session or state handling, deployment procedures and shared or externally managed state where required.

Load balancing does not automatically scale or improve MySQL. Multiple application instances may still contend on the same database, which remains a separate scaling and recovery concern. Qdrant collection health, Ollama availability and file-storage durability also remain independent dependencies.

"A shared Ollama runtime may become a throughput bottleneck because local AI inference is resource-intensive. AI request concurrency, model availability and inference capacity must be managed separately from API load balancing."

Multiple Spring Boot instances sharing one Ollama runtime do not provide independent AI inference capacity or automatic AI high availability. Adding API instances can increase demand sent to Ollama faster than the shared runtime can serve it.

## 5. CI/CD Architecture

```mermaid
flowchart LR
    Push[Push or pull request]
    Frontend[Frontend job]
    Backend[Backend job]
    Sonar[SonarQube Cloud]
    Artifact[Build artifacts]
    OIDC[GitHub OIDC]
    AWS[Short-lived AWS deployment role]

    Push --> Frontend
    Push --> Backend
    Frontend -->|npm lint and build| Artifact
    Backend -->|Maven clean verify| Artifact
    Backend --> Sonar
    Artifact -. future approved deployment .-> OIDC
    OIDC -. assume role .-> AWS
```

### Implemented CI

The CI workflow is triggered for pushes and pull requests to `main`. It:

- Runs frontend npm lint and build jobs on Node.js 24.
- Runs backend Maven verification on Java 21.
- Starts MySQL 8.4 as a CI service.
- Sends the frontend and backend sources to SonarQube Cloud.
- Uses repository variables for Sonar project and organization values.
- Uses a GitHub secret for the Sonar token.

The CI workflow's current permissions are read-only for repository contents.

### AWS Deployment via OIDC

Project context confirms that AWS OIDC integration with GitHub Actions is already configured. The deployment layer should use an assumed AWS role rather than storing IAM access keys.

Recommended controls:

- Restrict the role trust policy to the exact GitHub organization, repository and branch/environment.
- Use separate roles or strict conditions for pull request validation and production-like demonstrations.
- Limit permissions to the specific resources needed for deployment.
- Use the GitHub Actions environment protection approval for a demonstration deployment.
- Require a successful CI and Sonar gate before deployment.
- Produce an explicit teardown step in the workflow only after the resources and workflow behavior have been reviewed.

No deployment workflow or AWS resource is added by this document.

## 6. Secrets and IAM Security

### GitHub Secrets

Store only the minimum repository or environment secrets required by CI. GitHub Secrets is appropriate for:

- SonarQube Cloud tokens.
- Short-lived deployment inputs that cannot be public.

Do not place database passwords, IAM access keys or private keys in source code or build logs.

### Runtime Secrets

Proposed AWS runtime secret options:

- Systems Manager Parameter Store for non-sensitive or low-cost configuration.
- AWS Secrets Manager for secret rotation or a stronger centralized secret model.

The selected option must be justified and cost-verified. Local development should use ignored environment files or OS-managed secret storage.

### IAM Strategy

- Prefer GitHub OIDC with short-lived credentials.
- Never store long-lived AWS access keys in GitHub.
- Use least-privilege IAM policies.
- Separate CI permissions from application runtime permissions.
- Scope trust and resource ARNs as narrowly as practical.
- Avoid wildcard resource permissions except for clearly understood read-only discovery paths.
- Rotate or revoke any previously exposed credentials.
- Use private networking and security groups as the default.

## 7. Monitoring, Logging and Distributed Tracing

### Implemented

- GitHub Actions build and test logs.
- SonarQube Cloud code analysis.
- Spring Boot Actuator dependency.

### Proposed Baseline

For a local environment:

- Spring application structured logs.
- Docker/host log access.
- Actuator health and liveness endpoints.
- Correlation IDs propagated through REST requests.

For an AWS demonstration:

- A short retention period in AWS CloudWatch or a local exporter.
- Application, infrastructure and security logs.
- Metric dashboards only for the demonstration period.
- Alarms limited to cost, health and security signals.

AWS logging, metrics, dashboards and retention may incur charges. Configure bounded retention and delete demonstration log groups during teardown.

### Distributed Tracing

Distributed tracing is future work. A proposed design uses OpenTelemetry SDKs or agents for:

- Frontend request correlation.
- Spring Boot inbound and outbound spans.
- Database, HTTP and message-broker spans.
- Optional Ollama or Spring AI calls.

Use sampling to control volume. During local development, export to a developer or temporary trace backend. A paid tracing service is not required for the zero-cost design.

## 8. Cost-Control Strategy

### Strict Operating Rule

Infrastructure must remain at ₹0/month unless the repository owner explicitly approves a demonstration budget.

Before provisioning:

1. Estimate the resources and duration.
2. Verify current AWS eligibility and pricing for the selected account and region.
3. Verify whether an existing free allowance applies.
4. Set a budget alarm and a manual stop/teardown deadline.
5. Record the approval and expected teardown date.

No service is considered permanently free.

### Cost Controls

- Use local Docker Compose as the normal environment.
- Use temporary AWS resources only.
- Prefer self-managed Nginx Open Source on an existing local or temporary host instead of adding a separately billed managed load balancer.
- Do not introduce Nginx Plus or paid cloud load-balancing, tracing or monitoring services for the ₹0/month model.
- Prefer a single temporary compute instance for demos.
- Set storage lifecycle and log retention policies.
- Avoid always-on load balancers, NAT gateways, managed databases and unused public IP addresses.
- Delete stopped or orphaned resources, snapshots and images.
- Disable unused AWS services and regions.
- Review billing and service usage after every demonstration.
- Use GitHub Actions environment approval for deployments.
- Do not enable autoscaling without a cost ceiling and teardown mechanism.

### Resource Teardown Checklist

Complete this checklist after every AWS demonstration:

- [ ] Stop or terminate compute instances.
- [ ] Delete temporary container clusters and services.
- [ ] Delete load balancers and target groups.
- [ ] Release Elastic IP addresses.
- [ ] Delete demonstration database instances and verify backup/snapshot deletion policy.
- [ ] Delete Qdrant volumes and unneeded EBS volumes.
- [ ] Delete temporary S3 buckets and all objects.
- [ ] Remove uploaded test files and generated artifacts.
- [ ] Delete demonstration secrets and parameter entries.
- [ ] Remove temporary IAM roles and policies.
- [ ] Delete temporary CloudWatch log groups, dashboards and alarms.
- [ ] Delete temporary DNS records and certificates.
- [ ] Remove or disable demonstration GitHub Actions environments.
- [ ] Review the AWS billing dashboard, Cost Explorer and active-resource inventory.
- [ ] Confirm no resources remain in the approved region.

## 9. Environment Strategy

| Environment | Runtime | Data | AI | AWS | Target |
|---|---|---|---|---|---|
| Local | Workstation and Docker Compose | Local MySQL volume | Ollama | None | ₹0/month |
| Development | Workstation CI-compatible services | Disposable test database | Mock or local inference | None by default | ₹0/month |
| Demonstration | Temporary AWS resources | Synthetic or anonymized data | Mock or temporary Ollama/container if justified | Explicitly approved only | Time-bounded, verified cost |

### Local

Use for daily implementation, debugging and portfolio development.

### Development

Use for CI and integration testing. The existing CI runs frontend and backend builds with an ephemeral MySQL 8.4 service. It should not require persisted AWS infrastructure.

### Demonstration

Use for bounded validation or a public portfolio review. All demonstration data must be synthetic or properly anonymized. It should have a clear start, owner, budget and teardown deadline.

## 10. Architecture Decisions, Trade-offs and Future Improvements

### Architecture Decisions

#### Modular monolith

**Decision:** Keep the backend as a Spring Boot modular monolith.

**Reason:** A monolith is easier to run locally, test and demonstrate with the project size and current roadmap. It reduces network and operational complexity.

**Trade-off:** Independent scaling and deployment of modules are more difficult.

#### MySQL as the system of record

**Decision:** Use MySQL for relational users, assessments, questions, attempts and results.

**Reason:** The existing repository and CI are already based on MySQL 8.4, and the schema fits relational transaction models.

**Trade-off:** Horizontal scaling and specialized full-text/vector workloads may require future partitioning or auxiliary stores.

#### Qdrant as a vector store

**Decision:** Keep vector storage separate from MySQL.

**Reason:** Semantic document retrieval is an embedding-specific workload and should not be modeled as the primary relational store.

**Trade-off:** The application must maintain consistency and index lifecycle between MySQL documents and Qdrant collections.

#### Ollama for local AI

**Decision:** Prefer local Ollama inference for development.

**Reason:** It avoids recurring hosted AI charges and keeps portfolio development under local control.

**Trade-off:** Model quality, hardware requirements and latency depend on the workstation.

#### Nginx Open Source

**Decision:** Use Nginx Open Source as an optional reverse proxy and load balancer for future local or temporary AWS demonstrations.

**Reason:** It supports round-robin and least-connections load balancing, reverse proxying, TLS termination and static file serving without a software license fee. It also fits a single-host cost-conscious demonstration better than provisioning a separate managed load balancer.

**Trade-off:** A single Nginx instance can become a single point of failure, requires patch and configuration management, and provides only basic open-source passive failure handling. Nginx load balancing does not make MySQL or the application stateless and highly available.

#### GitHub Actions and OIDC

**Decision:** Use GitHub-hosted CI and short-lived AWS role assumptions.

**Reason:** This minimizes secrets and avoids always-on build infrastructure.

**Trade-off:** A future deployment workflow requires careful trust scoping and environment approval.

### Trade-offs

| Area | Benefit | Trade-off |
|---|---|---|
| Local-only default | Zero recurring AWS cost | Not publicly reachable outside the workstation |
| Temporary AWS demo | Validates cloud integration | Requires disciplined teardown and current cost verification |
| Static frontend hosting | Low operational complexity | API and private environment configuration require separate review |
| EC2-hosted demo services | Simple networking and predictable control | Manual patching and uptime management |
| Managed database | Backups and operations | Potentially high recurring cost |
| Qdrant container | Local control and simple demonstration | Operator-managed backup and upgrades |
| Nginx Open Source | Reverse proxy and low-cost load balancing | Single-instance failure risk and manual proxy operations |
| Nginx Plus or managed load balancer | Advanced health checks and enterprise operations | Paid licensing or cloud charges and recurring cost risk |
| Redis/RabbitMQ | Supports caching and asynchronous workflows | Additional services and complexity before application use cases justify them |

### Future Improvements

These items are proposed and should be implemented only when user and operational requirements justify them:

1. Add health, readiness and startup endpoints for all deployed components.
2. Add Docker configurations for Qdrant and optional Redis/RabbitMQ.
3. Implement Spring AI integration with Ollama.
4. Add document ingestion, embeddings and Qdrant collection management.
5. Add OpenTelemetry tracing and a bounded observability backend.
6. Add immutable container builds and image vulnerability scanning.
7. Add database migration verification and rollback rehearsals.
8. Add environment-specific configuration rather than environment-dependent code.
9. Add deployment smoke tests and a timed teardown job for approved demonstrations.
10. Evaluate Nginx redundancy, upstream monitoring and failover only after local load-balancing behavior is demonstrated.
11. Evaluate managed load balancers or Nginx Plus only after a recurring-cost budget is approved.

### Approval Boundary

Any AWS, managed database, managed vector database, external AI service or paid monitoring service changes the cost model. It must not be provisioned unless the repository owner has:

- Reviewed the resource scope.
- Verified current account eligibility and pricing.
- Approved a maximum spend and demonstration duration.
- Confirmed that teardown and billing review owners are assigned.
