# TaskFlow API

API RESTful para gestión de proyectos y tareas, desarrollada con Node.js, Express y Sequelize (PostgreSQL). Incluye autenticación con JWT, paginación y relaciones entre entidades.

## Tecnologías

- Node.js + Express
- Sequelize (ORM) + PostgreSQL
- JWT (jsonwebtoken) para autenticación
- bcryptjs para hash de contraseñas
- Joi para validación de datos

## Estructura del proyecto

```
taskflow-api/
├── src/
│   ├── config/         # Configuración de entorno, JWT y logger
│   ├── controllers/    # Manejo de solicitudes y respuestas HTTP
│   ├── database/       # Conexión y sincronización de Sequelize
│   ├── entities/       # Modelos de Sequelize y sus relaciones
│   ├── middlewares/    # Autenticación, validación y manejo de errores
│   ├── repositories/   # Acceso y manipulación de datos
│   ├── routes/         # Definición de rutas y endpoints
│   ├── services/       # Lógica de negocio
│   ├── utils/          # Utilidades (errores, respuestas, catchAsync)
│   ├── validators/     # Esquemas de validación (Joi)
│   └── app.js          # Configuración de la app Express
├── server.js            # Punto de entrada
├── .env.example
├── .gitignore
└── package.json
```

## Modelos y relaciones

- **User** 1:N **Project** (un usuario tiene muchos proyectos)
- **Project** N:1 **User**
- **Project** 1:N **Task** (un proyecto tiene muchas tareas)
- **Task** N:1 **Project**

`Project` usa **soft delete** (paranoid): al eliminar un proyecto no se borra físicamente, se marca con `deleted_at`.

## Instalación local

### 1. Requisitos

- Node.js 18 o superior
- PostgreSQL instalado localmente (o una base de datos PostgreSQL remota)

### 2. Clonar e instalar dependencias

```bash
git clone <tu-repositorio>
cd taskflow-api
npm install
```

### 3. Configurar variables de entorno

Copia `.env.example` a `.env` y completa los valores:

```bash
cp .env.example .env
```

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=taskflow_db
DB_USER=postgres
DB_PASSWORD=tu_password

DATABASE_URL=

JWT_SECRET=un_secreto_largo_y_aleatorio
JWT_EXPIRES_IN=24h
```

> Si defines `DATABASE_URL`, esta tiene prioridad sobre las variables `DB_*` (así funciona en Render).

### 4. Crear la base de datos

```sql
CREATE DATABASE taskflow_db;
```

Las tablas se crean y sincronizan automáticamente al arrancar el servidor (no se necesitan migraciones manuales).

### 5. Ejecutar el servidor

```bash
npm run dev    # con nodemon (desarrollo)
npm start      # sin nodemon (producción)
```

El servidor arrancará en `http://localhost:3000`. Verifica que funciona con:

```bash
curl http://localhost:3000/api/health
```

## Endpoints principales

Todos los endpoints (excepto `/auth/register` y `/auth/login`) requieren el header:
```
Authorization: Bearer <token>
```

### Autenticación
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/auth/register` | Registrar un nuevo usuario |
| POST | `/api/auth/login` | Iniciar sesión y obtener token JWT |

### Proyectos
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/projects` | Obtener todos los proyectos del usuario |
| POST | `/api/projects` | Crear un nuevo proyecto |
| GET | `/api/projects/:id` | Obtener un proyecto con sus tareas |
| PUT | `/api/projects/:id` | Actualizar un proyecto |
| DELETE | `/api/projects/:id` | Eliminar un proyecto (soft delete) |

### Tareas
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/tasks/:projectId?page=1&limit=10` | Obtener tareas paginadas |
| POST | `/api/tasks/:projectId` | Crear una nueva tarea |
| PATCH | `/api/tasks/:projectId` | Actualizar una tarea (id en el body) |
| DELETE | `/api/tasks/:projectId` | Eliminar una tarea (id en el body) |
| PATCH | `/api/tasks/:projectId/complete` | Marcar una tarea como completada (id en el body) |

Todas las respuestas siguen el formato:
```json
{ "success": true, "message": "...", "data": { } }
```

## Despliegue en Render

### 1. Crear la base de datos PostgreSQL en Render

1. En el dashboard de Render, click en **New +** → **PostgreSQL**.
2. Ponle un nombre (ej. `taskflow-db`) y crea la base de datos.
3. Una vez creada, copia el valor de **Internal Database URL** (si el servicio web estará en la misma región) o **External Database URL**.

### 2. Crear el Web Service

1. Sube tu proyecto a un repositorio de GitHub.
2. En Render: **New +** → **Web Service** → conecta tu repositorio.
3. Configuración:
   - **Name**: debe estar formado por tu primer nombre y primer apellido (según la especificación), ej. `juan-perez`
   - **Region**: la misma que tu base de datos
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

### 3. Variables de entorno en Render

En la sección **Environment** del Web Service, agrega:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | (la Internal Database URL copiada en el paso 1) |
| `JWT_SECRET` | un secreto largo y aleatorio (puedes generarlo con `openssl rand -hex 32`) |
| `JWT_EXPIRES_IN` | `24h` |

No es necesario definir `PORT`: Render lo asigna automáticamente y la app ya lee `process.env.PORT`.

### 4. Deploy

Click en **Create Web Service**. Render instalará dependencias, arrancará el servidor y sincronizará los modelos con la base de datos automáticamente (gracias a `sequelize.sync()` en `src/database/connection.js`).

Al finalizar, tu API quedará disponible en una URL del tipo:
```
https://juan-perez.onrender.com
```

Verifica el despliegue con:
```bash
curl https://juan-perez.onrender.com/api/health
```

### 5. Entrega

Según las instrucciones del docente, enviar:
- El dominio del servicio desplegado (ej. `https://juan-perez.onrender.com`)
- Número de celular
- Estar atento a Classroom por observaciones

## Notas de diseño

- **Paginación**: `offset = (page - 1) * limit`, `totalPages = Math.ceil(totalItems / limit)`, usando `findAndCountAll` de Sequelize.
- **Include**: al obtener un proyecto por ID, se usa `include` con `as: 'tasks'` para traer sus tareas relacionadas en una sola consulta.
- **Aislamiento de datos**: todas las consultas de proyectos y tareas filtran por el `user_id` del token, de forma que un usuario nunca puede ver ni modificar recursos de otro usuario.
- **Manejo de errores**: centralizado en `src/middlewares/error.middleware.js`, con conversión automática de errores de Sequelize (validación, unicidad, llaves foráneas) a respuestas HTTP consistentes.
