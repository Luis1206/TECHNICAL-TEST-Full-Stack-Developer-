<p align="center">
  <a href="#english">🇬🇧 English</a> | <a href="#español">🇪🇸 Español</a>
</p>

---

# <a id="english"></a>📝 To-Do List Application (Technical Test)

A Full-Stack To-Do List application featuring task reordering (Drag & Drop), dark mode, and local database persistence.
This application was built strictly following the client's requirements, but with a strong focus on clean architecture and coding best practices to ensure scalability and easy maintenance.

## 🛠 Tech Stack

**Backend:**
- Java 21
- Spring Boot 3
- Spring Data JPA
- H2 Database (In-Memory / File)
- Lombok
- Jakarta Validations
- Mockito & JUnit 5
- Swagger (OpenAPI 3.0)

**Frontend:**
- React 19
- Vite
- Redux Toolkit
- Tailwind CSS v4
- @dnd-kit (Drag & Drop)
- Lucide React
- Axios

---

## 🏛 Architecture & Engineering Decisions

At the code level, several advanced concepts were implemented to ensure a clean, enterprise-ready architecture:

- Strict implementation of the **DTO Pattern** (Data Transfer Object).
- Use of **Constructor Dependency Injection** instead of Field Injection (`@Autowired`).
- Centralized exception handling using `@RestControllerAdvice`.
- Automated testing focused on isolating business logic using Mockito.

---

## 🚀 How to Run the Project Locally

### 1. Backend
You must have Java 21 and Maven installed.
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
The database will persist its memory locally in a file at the root folder called `/data/todolist`.

### 2. Frontend
Make sure you have Node.js (v18+) installed.
```bash
cd frontend
npm install
npm run dev
```
Start the interactive view that will launch on port **`http://localhost:5173`**.

---

## 📖 Interactive Documentation (Swagger) & API Examples

The Backend automatically exposes a graphic interface where you can test all the endpoints without needing Postman. 
Make sure the Backend is running and go to: 👉 **`http://localhost:8080/swagger-ui/index.html`**

If you want to test the communication directly, here are the exact *Payloads* (JSON) you can paste into the Request Body in Swagger:

**POST /api/tasks (Create Task):**
```json
{
  "title": "Prepare technical demo",
  "description": "Ensure the code runs on Spring Boot 3",
  "completed": false
}
```

**PUT /api/tasks/{id} (Update/Complete Task):**
```json
{
  "title": "Prepare technical demo",
  "description": "Ensure the code runs on Spring Boot 3",
  "completed": true
}
```

**PUT /api/tasks/reorder (Drag & Drop Reordering):**
```json
[
  { "id": 2, "orderIndex": 0 },
  { "id": 1, "orderIndex": 1 }
]
```

<br><br>

---

# <a id="español"></a>📝 To-Do List Application (Prueba Técnica)

Aplicación Full-Stack para gestión de tareas (To-Do List) con soporte para reordenamiento (Drag & Drop), modo oscuro, y persistencia en base de datos.
Esta aplicación fue construida respetando los requerimientos de cliente al pie de la letra, pero con un enfoque riguroso de arquitectura y buenas prácticas a nivel de código para asegurar escalabilidad y facilidad de mantenimiento.

## 🛠 Stack Tecnológico

**Backend:**
- Java 21
- Spring Boot 3
- Spring Data JPA
- H2 Database (In-Memory / File)
- Lombok
- Jakarta Validations
- Mockito & JUnit 5
- Swagger (OpenAPI 3.0)

**Frontend:**
- React 19
- Vite
- Redux Toolkit
- Tailwind CSS v4
- @dnd-kit (Drag & Drop)
- Lucide React
- Axios

---

## 🏛 Decisiones de Arquitectura e Ingeniería

A nivel de código, se implementaron conceptos avanzados para asegurar una arquitectura limpia orientada a entornos corporativos de la vida real:

- Implementación estricta del **Patrón DTO** (Data Transfer Object).
- Uso de **Inyección de Dependencias por Constructor** en lugar de inyección por variables (Field Injection).
- Control de excepciones centralizado (`@RestControllerAdvice`).
- Testing enfocado en el aislamiento de lógica pura con Mockito.

---

## 🚀 Cómo correr el proyecto localmente

### 1. Backend
Debes tener instalado Java 21 y Maven.
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
La base de datos persistirá su memoria localmente en un archivo en la raíz llamado `/data/todolist`.

### 2. Frontend
Asegúrate de contar con Node.js (v18+).
```bash
cd frontend
npm install
npm run dev
```
Inicia la vista interactiva que se lanzará en el puerto **`http://localhost:5173`**.

---

## 📖 Documentación Interactiva (Swagger) y Ejemplos API

El Backend expone automáticamente un entorno gráfico para probar todos los endpoints sin necesidad de Postman. 
Asegúrate de encender el Backend e ingresa a: 👉 **`http://localhost:8080/swagger-ui/index.html`**

Si deseas probar la comunicación directamente, aquí tienes los *Payloads* exactos que debes pegar en el cuerpo (Request Body) de Swagger:

**POST /api/tasks (Crear Tarea):**
```json
{
  "title": "Preparar demo técnica",
  "description": "Asegurarme de que el código corre en Spring Boot 3",
  "completed": false
}
```

**PUT /api/tasks/{id} (Actualizar/Completar Tarea):**
```json
{
  "title": "Preparar demo técnica",
  "description": "Asegurarme de que el código corre en Spring Boot 3",
  "completed": true
}
```

**PUT /api/tasks/reorder (Ordenamiento para Drag & Drop):**
```json
[
  { "id": 2, "orderIndex": 0 },
  { "id": 1, "orderIndex": 1 }
]
```

---

*Desarrollado para revisión técnica.*
