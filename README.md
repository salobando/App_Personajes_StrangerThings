# 📘 Aplicación de Gestión de Personajes – Stranger Things

## 🧾 Descripción General

Esta aplicación permite gestionar personajes de la serie *Stranger Things* mediante un sistema completo de **CRUD (Crear, Leer, Actualizar y Eliminar)**.

El sistema está compuesto por:

* 🎨 **Frontend** desarrollado en React
* ⚙️ **Backend** como microservicio en Spring Boot
* 🌐 Comunicación mediante protocolo **HTTP**
* 🗄️ Persistencia de datos en base de datos relacional

---

## 🏗️ Arquitectura del Sistema

La aplicación sigue una arquitectura cliente-servidor:
```
Frontend (React)
        ↓ HTTP (REST API)
Backend (Spring Boot)
        ↓
Base de Datos (MySQL/PostgreSQL)
```
---

## 🎨 Frontend (React)

El frontend fue desarrollado con React y permite la interacción del usuario con la aplicación.

### 🔹 Funcionalidades:

* Visualizar personajes
* Crear nuevos personajes
* Editar personajes existentes
* Eliminar personajes
* Ordenar por nombre o fecha

---

## ⚙️ Backend (Spring Boot)

El backend está implementado como un **microservicio REST** que gestiona la lógica de negocio.

### 🔹 Funcionalidades:

* Exposición de endpoints REST
* Manejo de lógica de negocio
* Persistencia de datos
* Gestión de fechas de creación (`createdAt`)

---

## 🌐 Comunicación (HTTP)

El frontend se comunica con el backend mediante el protocolo HTTP utilizando `fetch`.

### 🔹 Tipo de arquitectura:

* RESTful API
* Intercambio de datos en formato JSON

---

## 🔗 Endpoints del API

| Método | Endpoint               | Descripción          |
| ------ | ---------------------- | -------------------- |
| POST   | `/api/personajes`      | Crear personaje      |
| GET    | `/api/personajes`      | Listar personajes    |
| GET    | `/api/personajes/{id}` | Obtener por ID       |
| PUT    | `/api/personajes/{id}` | Actualizar personaje |
| DELETE | `/api/personajes/{id}` | Eliminar personaje   |

---

## 🗄️ Base de Datos

La aplicación utiliza una base de datos relacional con la siguiente estructura:

### Tabla: `personajes`

* id (PK)
* nombre
* identificacion
* tipo
* estado
* imagen
* created_at

---

## 🚀 Cómo ejecutar la aplicación

### 🔹 1. Backend

1. Abrir el proyecto en un IDE (IntelliJ / Eclipse)
2. Configurar la base de datos
3. Ejecutar la aplicación Spring Boot

El servidor se ejecuta en:

```
http://localhost:8080
```

---

### 🔹 2. Frontend

1. Abrir la carpeta del proyecto
2. Ejecutar:

```
npm install
npm run dev
```

El frontend se ejecuta en:

```
http://localhost:5173
```

---

## 🧑‍💻 Cómo usar la aplicación

### 🔹 Crear personaje

1. Ir a la sección **Crear**
2. Llenar el formulario
3. Hacer clic en **Guardar**

---

### 🔹 Ver personajes

1. Ir a **Personajes**
2. Se mostrará la lista en formato de tarjetas

---

### 🔹 Editar personaje

1. Hacer clic en **Editar**
2. Modificar los datos
3. Guardar cambios

---

### 🔹 Eliminar personaje

1. Hacer clic en **Eliminar**
2. El registro se elimina de la base de datos

---

### 🔹 Ordenar personajes

* Por nombre
* Por fecha de creación

---

## 🧪 Pruebas del API

Los endpoints pueden probarse con:

* Postman
---

## 📦 Tecnologías utilizadas

* React
* Java
* Spring Boot
* Hibernate / JPA
* MySQL / PostgreSQL
* REST API
* HTTP / JSON

---

## 🎯 Conclusión

Esta aplicación implementa un sistema completo de gestión de datos utilizando una arquitectura moderna basada en microservicios y frontend desacoplado, permitiendo una interacción eficiente entre cliente y servidor.

---
