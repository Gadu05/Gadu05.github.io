# Gabriel Santos | Portfolio

Source code of my personal portfolio, published on Cloudflare Pages: **https://gadu.dev.br**

Interactive resume (PT/EN) and downloads: **https://curriculo.gadu.dev.br**

I'm a junior backend developer (Java/Spring) with a B.Sc. in Computer Science from IFSP, building REST APIs with a focus on architecture, security and good practices.

🇧🇷 [Versão em português](README.md)

## Skills

- **Backend:** Java, Spring Boot, Spring Security, JWT, Bean Validation, Swagger/OpenAPI, layered architecture, JUnit and Mockito
- **Data & Infra:** PostgreSQL, JPA/Hibernate, data modeling and SQL, Docker and Docker Compose, Flyway/Liquibase, logging
- **Frontend (support):** React, API consumption, componentization, accessibility and responsive design

## Projects

| Project | Status | Stack |
|---|---|---|
| [Users & Permissions API (RBAC)](https://github.com/Gadu05/rbac-api) ⭐ | Done | Java 17, Spring Boot 3, Spring Security, PostgreSQL, JWT, Docker |
| [To-Do / Kanban](https://github.com/Gadu05/kanban) | In progress | React, REST API, PostgreSQL |
| [Inclusive Math App (thesis)](https://github.com/Gadu05/TCC-Aplicativo-Matematica-Inclusiva) | Done | C#, Unity, LiteDB |

The RBAC project has a full case study on the site (technical decisions, endpoints, how to run it and lessons learned).

## Adding a project

Create `assets/projects/info/<slug>.json` and list the slug in `assets/projects/index.json` (`order` sets the order, `featured: true` highlights the card). The JSON fields are documented in the [Portuguese README](README.md#como-adicionar-um-projeto).

## Running locally

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Deployment

Every push to `main` publishes the site through Cloudflare Pages (project `gadu-portfolio`). The build command copies only what goes live into `_site`:

```bash
mkdir -p _site && cp -r index.html 404.html assets projects _headers _redirects _site/
```

Any new site folder must be added to that command.
