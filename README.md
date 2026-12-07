# Gabriel Santos | Portfólio

Código-fonte do meu portfólio pessoal, publicado no GitHub Pages: **https://gadu05.github.io**

Sou desenvolvedor backend júnior (Java/Spring), bacharel em Ciência da Computação pelo IFSP, e construo APIs REST com foco em arquitetura, segurança e boas práticas.

🇺🇸 [English version](README-EN.md)

## Skills

- **Backend:** Java, Spring Boot, Spring Security, JWT, Bean Validation, Swagger/OpenAPI, arquitetura em camadas, JUnit e Mockito
- **Dados & Infra:** PostgreSQL, JPA/Hibernate, modelagem e SQL, Docker e Docker Compose, Flyway/Liquibase, logs
- **Frontend (apoio):** React, consumo de API, componentização, acessibilidade e responsividade

## Projetos

| Projeto | Status | Stack |
|---|---|---|
| [API de Usuários & Permissões (RBAC)](https://github.com/Gadu05/rbac-api) ⭐ | Concluído | Java 17, Spring Boot 3, Spring Security, PostgreSQL, JWT, Docker |
| [To-Do / Kanban](https://github.com/Gadu05/kanban) | Em desenvolvimento | React, API REST, PostgreSQL |
| [Aplicativo de Matemática Inclusiva (TCC)](https://github.com/Gadu05/TCC-Aplicativo-Matematica-Inclusiva) | Concluído | C#, Unity, LiteDB |

O RBAC tem um estudo de caso completo no site (decisões técnicas, endpoints, como rodar e aprendizados).

## Estrutura

```
index.html                 página principal
404.html                   página de erro (servida pelo GitHub Pages em qualquer URL inexistente)
projects/detalhes.html     estudo de caso de um projeto (?proj=<slug>)
assets/css/styles.css      estilos e tokens de tema (claro/escuro)
assets/js/theme.js         botão de tema e ano do rodapé (todas as páginas)
assets/js/main.js          menu, cards de projeto e link do currículo
assets/js/detalhes.js      renderização do estudo de caso
assets/projects/index.json lista de projetos (ordem e destaque)
assets/projects/info/      um JSON por projeto
assets/img/                foto, og:image, favicon e prints dos projetos
```

## Como adicionar um projeto

1. Crie `assets/projects/info/<slug>.json`.
2. Inclua o slug em `assets/projects/index.json` (`order` define a ordem; `featured: true` coloca o card em destaque, ocupando a linha inteira).

Campos do JSON (só `title` é obrigatório; as seções do estudo de caso só aparecem se o campo existir):

```jsonc
{
  "title": "Nome do projeto",
  "status": "Concluído | Em desenvolvimento | Explorando",
  "summary": "Uma ou duas frases.",
  "stack": ["Java 17", "Spring Boot 3"],
  "features": ["..."],
  "context": "Por que o projeto existe.",
  "decisions": ["Decisão técnica e o motivo."],
  "endpoints": [{ "method": "GET", "path": "/api/v1/...", "access": "Público", "desc": "..." }],
  "run": { "commands": ["docker compose up -d"], "notes": ["Requer Java 17."] },
  "learnings": ["..."],
  "links": { "repo": "https://github.com/...", "docs": "", "demo": "" },
  "images": ["/assets/img/projects/<slug>/swagger.webp"]
}
```

Imagens usam caminho absoluto (`/assets/...`).

## Currículo

Os botões de currículo ficam ocultos até existir o arquivo `assets/docs/curriculo-gabriel-santos.pdf`. Basta adicioná-lo e fazer o push.

## Rodando localmente

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Os caminhos são absolutos (`/assets/...`), então sirva a partir da raiz do repositório.

## Implantação

Cada push na branch `main` publica o site pelo GitHub Actions (`.github/workflows/static.yml`). Só vão para o ar `index.html`, `404.html`, `assets/` e `projects/`; qualquer outra pasta nova precisa ser incluída no passo "Build site folder".
