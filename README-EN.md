# Gabriel Santos | Portfólio

This repository contains the source code for my personal portfolio, hosted via GitHub Pages. The site showcases my projects and skills as a software developer with a focus on backend architecture.

## Overview

I build REST APIs with a strong emphasis on architecture, security, and best practices. My focus is on leveraging technologies like Spring Boot and Node.js, combined with PostgreSQL for data management, JWT for security, Docker for containerization, and OpenAPI for clear documentation.

## Core Skills

### Backend
*   Spring Boot or Node.js (Express)
*   JWT, validation, middleware/filters
*   Swagger / OpenAPI for documentation
*   Layered Architecture (Controller/Service/Repository)

### Data & Infrastructure
*   PostgreSQL (modeling and queries)
*   Docker and docker-compose
*   Basic logging and observability

### Frontend (Support)
*   React for API consumption
*   Componentization and state management
*   Accessibility and responsiveness principles

## Featured Projects

The portfolio dynamically loads and displays project information from JSON files located in `assets/projects/info/`.

### 1. Users & Permissions API (RBAC)
*   **Description:** An API focused on layered architecture, JWT authentication, versioning (`/api/v1`), data validation, global error handling, and OpenAPI documentation.
*   **Stack:** Spring Boot, PostgreSQL, JWT, Docker.

### 2. To-Do / Kanban (Full Stack)
*   **Description:** A task management system with user login and status tracking, integrating a React frontend with a REST API backend.
*   **Stack:** React, API REST, PostgreSQL.

### 3. Catalog API
*   **Description:** An API demonstrating the use of DTOs, pagination, sorting, and filtering via query parameters, along with basic logging.
*   **Stack:** API REST, DTO, Pagination, Filters, Logs.


## Deployment

The site is automatically deployed to GitHub Pages on every push to the `main` branch. The deployment process is managed by the GitHub Actions workflow defined in `.github/workflows/static.yml`.