# Backend NewsExplorer

API REST para autenticación y artículos guardados.

## Scripts

- `npm run dev`
- `npm start`

## Tecnologías

- Node.js
- Express
- JWT
- bcryptjs

## Endpoints

- `POST /signup` { email, password, name }
- `POST /signin` { email, password }
- `GET /users/me` (Bearer token)
- `GET /articles` (Bearer token)
- `POST /articles` (Bearer token)
- `DELETE /articles/:id` (Bearer token)