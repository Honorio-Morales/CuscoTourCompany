# SIRGT - Sistema Integrado de Reservas y Gestión Turística

Plataforma web para gestionar de forma centralizada las operaciones de una empresa turística.

## Tecnologías

### Frontend
- React 19 + Vite + TypeScript
- Tailwind CSS
- React Router DOM
- Axios
- Chart.js
- React Hook Form + Zod

### Backend
- Node.js + Express + TypeScript
- Prisma ORM
- JWT + Bcrypt
- Multer + Nodemailer

### Base de Datos
- PostgreSQL

## Estructura del Proyecto

```
sirgt/
├── frontend/          # Aplicación React
├── backend/           # API REST
├── database/          # Scripts SQL
├── docs/              # Documentación
├── .github/workflows/ # CI/CD
└── README.md
```

## Instalación

### Backend
```bash
cd backend
npm install
cp .env.example .env  # Configurar variables de entorno
npx prisma migrate dev
npm run dev
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Scripts Principales

### Backend
- `npm run dev` - Iniciar servidor en desarrollo
- `npm run build` - Compilar TypeScript
- `npm run prisma:migrate` - Ejecutar migraciones
- `npm run prisma:seed` - Poblar base de datos
- `npm run test` - Ejecutar tests

### Frontend
- `npm run dev` - Iniciar servidor de desarrollo
- `npm run build` - Compilar para producción
- `npm run typecheck` - Validar TypeScript
- `npm run test` - Ejecutar tests
