# SkillMatrix AI — GitHub Copilot Instructions

## Project Overview
SkillMatrix AI is a personal portfolio project demonstrating enterprise-level assessment management, AI-powered skill intelligence, and document-based knowledge retrieval.

This is a personal learning and portfolio project, not a production SaaS application with real customers.

## Technology Stack

### Backend
- Java 21
- Spring Boot 4.x
- Maven
- Spring Security
- Spring Data JPA
- MySQL 8.4
- Flyway
- Spring AI (planned)

### Frontend
- React
- TypeScript
- Redux Toolkit
- Tailwind CSS
- Vite

### Infrastructure
- Docker Compose
- Qdrant (planned)
- Ollama (planned)
- AWS limited-cost deployment (planned)

## Backend Architecture

Use a modular monolith with layered architecture:

Controller → Service → Repository → Database

Organize Java packages under `com.skillmatrix.api`.

- config
- controller
- dto
- entity
- repository
- service
- exception
- security

## Coding Standards
1. Use Java 21 features appropriately.
2. Follow Spring Boot best practices.
3. Use constructor injection.
4. Keep controllers thin.
5. Put business logic in service classes.
6. Use DTOs for API requests and responses.
7. Never expose entity objects directly through REST APIs.
8. Validate incoming requests.
9. Use meaningful exception handling.
10. Use BCrypt for password hashing.
11. Never store plain-text passwords.
12. Use Flyway for database schema migrations.
13. Avoid unnecessary abstractions and microservices.
14. Write unit tests for business logic.

## Current Implementation

Completed:
- Spring Boot project generated.
- MySQL 8.4 running in Docker.
- Database named `skillmatrix`.
- Database user `skillmatrix_user`.
- Application configured to connect through localhost:3307.
- HealthController implemented.
- GET /api/v1/health returns HTTP 200.
- SecurityConfig permits public access to GET /api/v1/health.
- Other API requests require authentication.

## Development Roadmap

1. User Management
2. Authentication and JWT
3. Role-Based Access Control
4. Assessment Management
5. Question Bank
6. Candidate Attempts
7. Assessment Analytics
8. AI Question Generation
9. Document Intelligence and RAG
10. Skill Gap Analysis
11. Learning Recommendations

## Instructions for Copilot

- Inspect existing project files before making changes.
- Do not overwrite existing working configurations without explanation.
- Implement one feature at a time.
- Explain the purpose of each new file.
- Include necessary tests.
- Explain database migrations.
- Do not introduce additional technologies without justification.
- Ask before making large architectural changes.
- Prefer readable, maintainable code over unnecessarily complex implementations.
## Git and Version Control Rules

1. Never commit or push code automatically.
2. Work on feature-specific branches.
3. Keep main branch stable.
4. Complete one logical feature at a time.
5. Review all generated changes before committing.
6. Run relevant tests before committing.
7. Use conventional commit messages:
   - feat: new functionality
   - fix: bug fixes
   - test: add or update tests
   - refactor: code restructuring
   - docs: documentation changes
   - chore: configuration and maintenance
8. Never commit secrets, passwords, .env files, build outputs, or unnecessary generated files.
9. Ask for user approval before committing, pushing, or merging.