# 🏗️ Arquitectura del Sistema — PortfolioAI

## Diagrama General

```
┌─────────────────────────────────────────────┐
│                  CLIENTES                    │
│  ┌──────────────┐    ┌────────────────────┐ │
│  │  Web (React) │    │  Mobile (RN/Expo)  │ │
│  └──────┬───────┘    └────────┬───────────┘ │
└─────────┼────────────────────┼─────────────┘
          │    HTTPS/REST       │
          ▼                     ▼
┌─────────────────────────────────────────────┐
│            BACKEND (Node.js/Express)         │
│  ┌──────────┐ ┌──────────┐ ┌─────────────┐ │
│  │  Auth    │ │Portfolio │ │  Chatbot    │ │
│  │Controller│ │Controller│ │ Controller  │ │
│  └──────────┘ └──────────┘ └──────┬──────┘ │
│         JWT Middleware             │        │
└─────────────────────────┬──────────┼────────┘
                          │          │
          ┌───────────────┘          │ Anthropic API
          ▼                          ▼
┌──────────────────┐    ┌────────────────────────┐
│  MySQL Database  │    │  Claude AI (Sonnet 4)   │
│  (Sequelize ORM) │    │  Chatbot + IA           │
└──────────────────┘    └────────────────────────┘
```

## Patrón MVC + Capas

```
Request → Router → Middleware (JWT) → Controller → Model (Sequelize) → MySQL
                                         ↕
                                    Service Layer
                                  (Anthropic, File)
```

## Estructura de Carpetas Completa

```
portfolioai/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # Conexión Sequelize/MySQL
│   │   ├── controllers/
│   │   │   ├── auth.controller.js   # Register, login, me
│   │   │   ├── portfolio.controller.js
│   │   │   ├── chat.controller.js   # IA + historial
│   │   │   └── user.controller.js
│   │   ├── middleware/
│   │   │   └── auth.middleware.js   # JWT verify
│   │   ├── models/
│   │   │   ├── index.js             # Asociaciones
│   │   │   ├── User.js
│   │   │   ├── Portfolio.js
│   │   │   ├── Template.js
│   │   │   ├── Project.js
│   │   │   ├── Experience.js
│   │   │   ├── ChatSession.js
│   │   │   └── ChatMessage.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── portfolio.routes.js
│   │   │   ├── template.routes.js
│   │   │   ├── user.routes.js
│   │   │   └── chat.routes.js
│   │   └── server.js                # Entry point
│   ├── uploads/                     # Archivos subidos
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── ui/
│   │   │       └── Layout.jsx       # Sidebar + nav
│   │   ├── context/
│   │   │   └── authStore.js         # Zustand store
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── PortfolioEditorPage.jsx
│   │   │   ├── TemplatesPage.jsx
│   │   │   ├── ChatPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   └── PublicPortfolioPage.jsx
│   │   ├── services/
│   │   │   └── api.js               # Axios config
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── App.jsx                  # Router
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── mobile/                          # React Native (Expo)
│   └── src/
│       ├── screens/
│       ├── navigation/
│       └── services/
│
└── docs/
    ├── database.sql
    ├── API.md
    ├── ARCHITECTURE.md
    └── DEPLOY.md
```

## Flujo del Usuario

```
1. Landing → Register/Login
2. Login → JWT token → Dashboard
3. Dashboard → Nueva plantilla / Chatbot IA
4. Editor → Personalizar → Publicar
5. URL pública → /p/mi-slug
```