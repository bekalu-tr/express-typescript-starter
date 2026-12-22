# Express TypeScript Starter

A clean, reusable backend starter template built with **Node.js, Express, TypeScript, and PostgreSQL**.

This template provides a structured foundation for building REST APIs without having to configure a backend project from scratch every time.

## 🚀 Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – Backend web framework
- **TypeScript** – Static typing
- **PostgreSQL** – Relational database
- **pg** – PostgreSQL client for Node.js
- **Helmet** – HTTP security headers
- **Morgan** – HTTP request logging
- **CORS** – Cross-Origin Resource Sharing
- **dotenv** – Environment variable management
- **tsx** – TypeScript development and watch mode

## 📁 Project Structure

```text
project/
├── src/
│   ├── config/
│   │   └── db.ts
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── types/
│   ├── app.ts
│   └── index.ts
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/express-typescript-starter.git
```

### 2. Navigate into the project

```bash
cd express-typescript-starter
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory using `.env.example` as a reference.

Example:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=your_database
```

Replace the database values with your own PostgreSQL configuration.

### 5. Start the development server

```bash
npm run dev
```

Your API should now be running at:

```text
http://localhost:5000
```

## 📜 Available Scripts

| Command         | Description                                     |
| --------------- | ----------------------------------------------- |
| `npm run dev`   | Start development server with automatic restart |
| `npm run build` | Compile TypeScript into JavaScript              |
| `npm start`     | Run the compiled application                    |

## 🔐 Environment Variables

| Variable      | Description             |
| ------------- | ----------------------- |
| `PORT`        | Server port             |
| `NODE_ENV`    | Application environment |
| `DB_HOST`     | PostgreSQL host         |
| `DB_PORT`     | PostgreSQL port         |
| `DB_USER`     | Database username       |
| `DB_PASSWORD` | Database password       |
| `DB_NAME`     | Database name           |

**Important:** Never commit your `.env` file or expose database credentials. Use `.env.example` to document required variables.

## 🏗️ Architecture

The project follows a modular structure:

- **Routes:** Define API endpoints.
- **Controllers:** Handle incoming requests and responses.
- **Services:** Contain business logic.
- **Middleware:** Handle shared request-processing tasks.
- **Config:** Manage database and application configuration.
- **Types:** Store reusable TypeScript types and interfaces.

## 🧪 Health Check

The starter includes a health endpoint:

```http
GET /health
```

Use it to check whether the API is running.

## 📌 Built to Reuse

This repository is designed to be a starting point for new backend projects.

You can use it to build:

- Task management APIs
- Authentication systems
- E-commerce backends
- Student management systems
- REST APIs of different kinds

Instead of configuring everything again, create a new repository from this GitHub template and start building your application.

## 📄 License

This project is available under the MIT License.
