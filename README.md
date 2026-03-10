# Proyecto Final - NewsExplorer (Full Stack)

Este workspace contiene **dos proyectos**:

- `frontend/`: React + Vite (Etapas 1.1 y 1.2)
- `backend/`: Node.js + Express + JWT (API de usuarios y artículos guardados)

## Estructura

- `frontend/src/components`: componentes React por carpeta
- `frontend/src/utils`: cliente News API, backend API, storage, utilidades
- `backend/src/routes`: rutas REST
- `backend/src/controllers`: lógica de negocio
- `backend/data/db.json`: almacenamiento local para desarrollo

## Arranque rápido

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 2) Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Variables de entorno

### Frontend (`frontend/.env`)

- `VITE_NEWS_API_KEY`: clave de NewsAPI
- `VITE_NEWS_API_BASE`: por defecto `https://nomoreparties.co/news/v2`
- `VITE_BACKEND_URL`: por defecto `http://localhost:3001`

### Backend (`backend/.env`)

- `PORT`: puerto API (default 3001)
- `JWT_SECRET`: secreto JWT
- `ALLOWED_ORIGIN`: origen permitido CORS

## Endpoints backend

- `POST /signup`
- `POST /signin`
- `GET /users/me`
- `GET /articles`
- `POST /articles`
- `DELETE /articles/:id`
- `GET /health`

## Notas

- Si no configuras `VITE_NEWS_API_KEY`, el front usa datos demo para que puedas trabajar visualmente.
- El front funciona en modo híbrido: intenta backend real y, si no está disponible, usa fallback local para avanzar en UI.
