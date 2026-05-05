# 🚀 Guía de Despliegue — PortfolioAI

## Opción 1: Railway (Recomendada para empezar)

### Backend en Railway
1. Sube el código a GitHub
2. Crea cuenta en [railway.app](https://railway.app)
3. "New Project" → "Deploy from GitHub"
4. Selecciona la carpeta `backend`
5. Agrega MySQL plugin en Railway
6. Configura las variables de entorno desde el panel

### Frontend en Vercel
```bash
cd frontend
npm run build
# Sube a vercel.com o usa CLI:
npx vercel --prod
```

---

## Opción 2: Docker Compose (Desarrollo local completo)

### docker-compose.yml
```yaml
version: '3.8'
services:
  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpass
      MYSQL_DATABASE: portfolioai
    ports:
      - "3306:3306"
    volumes:
      - db_data:/var/lib/mysql

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      DB_HOST: db
      DB_NAME: portfolioai
      DB_USER: root
      DB_PASSWORD: rootpass
      JWT_SECRET: tu_secreto_aqui
      ANTHROPIC_API_KEY: sk-ant-...
    depends_on:
      - db

  frontend:
    build: ./frontend
    ports:
      - "5173:80"
    depends_on:
      - backend

volumes:
  db_data:
```

```bash
docker-compose up -d
```

---

## Opción 3: VPS (DigitalOcean / Linode)

```bash
# 1. Instalar dependencias
sudo apt update && sudo apt install -y nodejs npm mysql-server nginx

# 2. Clonar proyecto
git clone https://github.com/tu-usuario/portfolioai

# 3. Configurar backend
cd portfolioai/backend
npm install
cp .env.example .env
# Editar .env con tus valores
npm start

# 4. Usar PM2 para mantener vivo el proceso
npm install -g pm2
pm2 start src/server.js --name portfolioai-api
pm2 startup

# 5. Build frontend
cd ../frontend
npm install && npm run build

# 6. Nginx para servir frontend
# /etc/nginx/sites-available/portfolioai
server {
    listen 80;
    server_name tudominio.com;

    root /var/www/portfolioai/frontend/dist;
    index index.html;

    location /api {
        proxy_pass http://localhost:5000;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## Variables de Entorno en Producción

```env
NODE_ENV=production
PORT=5000
DB_HOST=tu-host-mysql
DB_NAME=portfolioai
DB_USER=tu-usuario
DB_PASSWORD=contraseña-segura
JWT_SECRET=secreto-muy-largo-y-aleatorio-64chars
ANTHROPIC_API_KEY=sk-ant-api03-...
FRONTEND_URL=https://tudominio.com
```

## Checklist de Producción

- [ ] Cambiar JWT_SECRET por uno aleatorio y seguro
- [ ] Configurar HTTPS con Let's Encrypt
- [ ] Activar backups automáticos de MySQL
- [ ] Configurar CORS solo para tu dominio
- [ ] Usar variables de entorno reales (nunca hardcodear)
- [ ] Activar rate limiting en producción
- [ ] Configurar logs de errores