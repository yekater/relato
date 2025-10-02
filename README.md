# Relato LMS Backend & Frontend

This project implements a minimal Learning Management System (LMS) with a **Spring Boot Backend** and a **React Frontend**. It includes full C.R.U.D. operations, Search, Pagination, and a Health Check endpoint.

## 🚀 Getting Started

### 1. Prerequisites

* Java Development Kit (JDK) 17+
* Apache Maven
* Node.js and npm (or yarn)

### 2. Backend Setup (Spring Boot)

1.  **Build:**
    ```bash
    cd [project_root_directory]
    mvn clean install
    ```
2.  **Run:**
    ```bash
    mvn spring-boot:run
    ```
    * The backend will run on port **8080**.
    * It uses an in-memory **H2 Database** by default.

### 3. Frontend Setup (React)

1.  **Install dependencies:**
    ```bash
    cd [project_root_directory]/frontend # Adjust path if necessary
    npm install
    ```
2.  **Run:**
    ```bash
    npm start
    ```
    * The frontend will run on port **3000** (or similar).

## 🗺️ API Routes

All endpoints are prefixed with `/api`.

| HTTP Method | Route | Description | Required Role |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/health` | **Health Check.** Pings the database connection. | Public |
| **POST** | `/api/lessons` | **Create** a new lesson. | Admin |
| **GET** | `/api/lessons/{id}` | **Read** a specific lesson by ID. | Public |
| **GET** | `/api/lessons?page=...&search=...` | **List, Search, and Paginate** lessons. | Public |
| **PUT** | `/api/lessons/{id}` | **Update** an existing lesson. | Admin |
| **DELETE** | `/api/lessons/{id}` | **Delete** a lesson by ID. | Admin |

### Query Parameters for Listing (`GET /api/lessons`)

| Parameter | Default | Description |
| :--- | :--- | :--- |
| `page` | `1` | The 1-based page number to retrieve. |
| `pageSize` | `10` | The number of elements per page. |
| `search` | (none) | Text to search by **lesson title** OR **tags** (case-insensitive). |

## 🧪 Testing

### Backend Integration Test

To run the full C.R.U.D. integration test suite:

```bash
mvn test
