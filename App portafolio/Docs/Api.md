# 📡 PortfolioAI — API REST Endpoints

Base URL: `http://localhost:5000/api`

## 🔐 Autenticación

| Método | Endpoint           | Descripción                    | Auth |
|--------|--------------------|--------------------------------|------|
| POST   | /auth/register     | Registrar nuevo usuario        | ❌   |
| POST   | /auth/login        | Iniciar sesión (retorna JWT)   | ❌   |
| GET    | /auth/me           | Obtener usuario autenticado    | ✅   |

### Ejemplo: POST /auth/register
```json
// Request
{ "name": "Juan García", "email": "juan@email.com", "password": "123456" }

// Response 201
{ "token": "eyJhbG...", "user": { "id": 1, "name": "Juan García", ... } }
```

---

## 👤 Usuarios

| Método | Endpoint           | Descripción               | Auth |
|--------|--------------------|---------------------------|------|
| GET    | /users/profile     | Ver perfil propio         | ✅   |
| PUT    | /users/profile     | Actualizar perfil         | ✅   |
| POST   | /users/avatar      | Subir foto de perfil      | ✅   |
| PUT    | /users/password    | Cambiar contraseña        | ✅   |

---

## 📁 Portafolios

| Método | Endpoint                  | Descripción                   | Auth |
|--------|---------------------------|-------------------------------|------|
| GET    | /portfolios               | Listar portafolios del usuario | ✅   |
| POST   | /portfolios               | Crear nuevo portafolio        | ✅   |
| GET    | /portfolios/:id           | Ver portafolio por ID         | ✅   |
| PUT    | /portfolios/:id           | Actualizar portafolio         | ✅   |
| DELETE | /portfolios/:id           | Eliminar portafolio           | ✅   |
| GET    | /portfolios/public/:slug  | Vista pública (sin auth)      | ❌   |

### Ejemplo: POST /portfolios
```json
// Request
{
  "title": "Mi Portafolio 2025",
  "template_id": 2,
  "description": "Desarrollador Full Stack",
  "config": { "primaryColor": "#6366f1" }
}
```

---

## 🎨 Plantillas

| Método | Endpoint        | Descripción             | Auth |
|--------|-----------------|-------------------------|------|
| GET    | /templates      | Listar todas plantillas | ❌   |
| GET    | /templates/:id  | Ver plantilla           | ❌   |

---

## 🤖 Chatbot IA

| Método | Endpoint                         | Descripción               | Auth |
|--------|----------------------------------|---------------------------|------|
| GET    | /chat/sessions                   | Listar sesiones           | ✅   |
| POST   | /chat/sessions                   | Crear sesión              | ✅   |
| GET    | /chat/sessions/:id/messages      | Ver mensajes de sesión    | ✅   |
| POST   | /chat/sessions/:id/messages      | Enviar mensaje a IA       | ✅   |

### Ejemplo: POST /chat/sessions/:id/messages
```json
// Request
{ "content": "¿Qué secciones debería incluir en mi portafolio?" }

// Response
{
  "message": {
    "id": 42,
    "role": "assistant",
    "content": "Te recomiendo incluir: 1) Hero con foto y título...",
    "created_at": "2025-01-01T10:00:00Z"
  }
}
```

---

## 🔑 Autenticación JWT

Envía el token en el header de cada petición protegida:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## ❌ Códigos de Error

| Código | Significado                        |
|--------|------------------------------------|
| 400    | Datos de entrada inválidos         |
| 401    | No autenticado o token inválido    |
| 403    | Sin permisos (rol insuficiente)    |
| 404    | Recurso no encontrado              |
| 409    | Conflicto (email duplicado, etc.)  |
| 429    | Rate limit excedido                |
| 500    | Error interno del servidor         |