# Platzi Admin

Sistema web em Angular 21 com Bootstrap 5 para simular um painel administrativo da Platzi Fake Store API.

## Tecnologias

- Angular 21
- TypeScript
- Bootstrap 5 e Bootstrap Icons
- Angular Router
- Reactive Forms
- Services
- Guards `CanActivate` e `CanDeactivate`
- Interceptor HTTP com JWT

## Estrutura

```text
src/app
|-- core
|   |-- guards
|   |-- interceptors
|   |-- models
|   `-- services
|-- features
|   |-- auth
|   |-- categories
|   `-- products
`-- shared
    |-- components
    `-- layout
```

## Como executar

```bash
npm install
npm start
```

Acesse `http://localhost:4200`.

## Login de exemplo

```text
E-mail: admin@mail.com
Senha: admin123
```

## Endpoints usados

A aplicacao usa a base publica da Platzi Fake Store API:

```text
https://api.escuelajs.co/api/v1
```

- `POST /auth/login`
- `GET /auth/profile`
- `GET /products`
- `GET /products/:id`
- `GET /categories`
- `GET /categories/:id`

Criacao, edicao e exclusao foram implementadas como simulacao visual, conforme o objetivo academico do projeto.

## Rotas

- `/login`
- `/products`
- `/products/new`
- `/products/:id/edit`
- `/categories`
- `/categories/new`
- `/categories/:id/edit`

## Deploy

Para gerar uma versao de producao:

```bash
npm run build
```

O resultado fica em `dist/guard`. Ele pode ser hospedado em Netlify, Vercel, Firebase Hosting ou GitHub Pages. Configure fallback para `index.html`, pois o projeto usa Angular Router.
