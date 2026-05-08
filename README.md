# Gabriel Santos | Portfólio

Este repositório contém o código-fonte do meu portfólio pessoal, hospedado no GitHub Pages. O site apresenta meus projetos e habilidades como desenvolvedor de software, com foco em arquitetura de backend.

## Visão Geral

Eu desenvolvo APIs REST com forte ênfase em arquitetura, segurança e boas práticas. Meu foco é utilizar tecnologias como Spring Boot e Node.js, combinadas com PostgreSQL para gerenciamento de dados, JWT para segurança, Docker para conteinerização e OpenAPI para documentação clara.

## Core Skills

### Backend
*   Spring Boot or Node.js (Express)
*   JWT, validação, middleware/filtros
*   Swagger / OpenAPI para documentação
*   Arquitetura em Camadas (Controller/Service/Repository)

### Data & Infrastructure
*   PostgreSQL (modelagem e consultas)
*   Docker and docker-compose
*   Registro básico de logs e observabilidade

### Frontend (Support)
*   React para consumo de API
*   Componentização e gerenciamento de estado
*   Princípios de acessibilidade e responsividade

## Projetos em Destaque

O portfólio carrega e exibe dinamicamente informações de projetos a partir de arquivos JSON localizados em `assets/projects/info/`.

### 1. API de Usuários e Permissões (RBAC)
*   **Descrição:** Uma API focada em arquitetura em camadas, autenticação JWT, versionamento (`/api/v1`), validação de dados, tratamento global de erros e documentação OpenAPI.
*   **Stack:** Spring Boot, PostgreSQL, JWT, Docker.

### 2. Lista de Tarefas / Kanban (Full Stack)
*   **Descrição:** Um sistema de gerenciamento de tarefas com login de usuário e acompanhamento de status, integrando um frontend React com um backend REST API.
*   **Stack:** React, API REST, PostgreSQL.

### 3. API de Catálogo
*   **Descrição:** Uma API que demonstra o uso de DTOs, paginação, ordenação e filtragem via parâmetros de consulta, juntamente com registro básico de logs.
*   **Stack:** API REST, DTO, Paginação, Filtros, Logs.


## Implantação

O site é implantado automaticamente no GitHub Pages a cada push para a branch `main`. O processo de implantação é gerenciado pelo fluxo de trabalho do GitHub Actions definido em `.github/workflows/static.yml`.