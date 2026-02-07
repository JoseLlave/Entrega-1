# Entrega Final - API REST de Mascotas y Adopciones

API REST desarrollada con Node.js + Express + MongoDB para la gestión de mascotas, usuarios y adopciones.

## Imagen Docker Hub

Imagen oficial:  
https://hub.docker.com/r/josellave123/entrega-final

## Características principales

- **Gestión completa (CRUD)** de:
  - Mascotas
  - Usuarios
  - Adopciones
- Sistema de **autenticación** con JWT y manejo de roles
- **Documentación automática** de la API con **Swagger / OpenAPI**
- **Testing** automatizado (unitario e integración) con:
  - Mocha
  - Chai
  - Supertest
- **Contenerización** lista para producción con **Docker** + **Docker Compose**
- Módulo de **mocking** para generar datos de prueba masivos (usuarios y mascotas)
- Soporte para **subida de imágenes** de mascotas (con Multer)
- Persistencia de datos con **MongoDB** + **Mongoose**

## Tecnologías utilizadas

- Node.js ≥ 18
- Express
- MongoDB + Mongoose
- JWT (autenticación)
- Swagger / swagger-ui-express / swagger-jsdoc
- Mocha + Chai + Supertest
- Docker + Docker Compose
- dotenv
- Multer (manejo de archivos/imágenes)
- Faker / @faker-js/faker (mocking)

## Ejecución con Docker

### Opción 1: Docker Compose (Recomendado)

Levanta automáticamente la API + MongoDB

```bash
# Iniciar servicios
docker-compose up

# Iniciar en segundo plano
docker-compose up -d

# Ver logs en tiempo real
docker-compose logs -f app

# Detener y eliminar contenedores
docker-compose down

# API Endpoints - Adopción de Mascotas

## URL Base

http://localhost:8080/api


## Mascotas (`/api/pets`)

- **GET** `/api/pets`  
  Obtener todas las mascotas

- **POST** `/api/pets`  
  Crear nueva mascota

- **POST** `/api/pets/withimage`  
  Crear mascota con imagen

- **PUT** `/api/pets/:pid`  
  Actualizar mascota

- **DELETE** `/api/pets/:pid`  
  Eliminar mascota

## Usuarios (`/api/users`)

- **GET** `/api/users`  
  Obtener todos los usuarios

- **POST** `/api/users`  
  Crear nuevo usuario

- **GET** `/api/users/:uid`  
  Obtener usuario por ID

- **PUT** `/api/users/:uid`  
  Actualizar usuario

- **DELETE** `/api/users/:uid`  
  Eliminar usuario

## Adopciones (`/api/adoptions`)

- **GET** `/api/adoptions`  
  Obtener todas las adopciones

- **POST** `/api/adoptions`  
  Crear nueva adopción

- **GET** `/api/adoptions/:aid`  
  Obtener adopción por ID

- **PUT** `/api/adoptions/:aid`  
  Actualizar adopción

## Autenticación (`/api/sessions`)

- **POST** `/api/sessions/register`  
  Registrar nuevo usuario

- **POST** `/api/sessions/login`  
  Iniciar sesión

- **POST** `/api/sessions/logout`  
  Cerrar sesión

- **GET** `/api/sessions/current`  
  Obtener usuario actual

## Mocks (`/api/mocks`)

- **POST** `/api/mocks/users/:count`  
  Generar usuarios de prueba

- **POST** `/api/mocks/pets/:count`  
  Generar mascotas de prueba

## Documentación Swagger
La documentación interactiva de la API está disponible en:

http://localhost:8080/api-docs