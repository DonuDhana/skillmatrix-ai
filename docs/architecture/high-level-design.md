# SkillMatrix AI – High-Level Design

## 1. Architecture Style
Modular Monolith.

## 2. Frontend
React, TypeScript, Redux Toolkit and Tailwind CSS.

## 3. Backend
Java 21, Spring Boot, Spring Security and Spring AI.

## 4. Modules
- Authentication and Authorization
- Assessment Management
- Question Bank
- Candidate Attempts
- Assessment Analytics
- AI Question Generation
- Document Intelligence (RAG)
- Skill Gap Analysis
- Learning Recommendations

## 5. Data Storage
- MySQL: Users, assessments, questions, answers and results.
- Qdrant: Document embeddings and semantic retrieval.

## 6. AI
Ollama for local model inference.
Spring AI for model integration and RAG orchestration.

## 7. Infrastructure
Docker Compose for local services.
AWS for a limited-cost portfolio deployment.
