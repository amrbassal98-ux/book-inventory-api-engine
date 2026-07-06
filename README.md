# Book Inventory Engine with JWT-Authenticated Review Pipeline

A modular Express.js REST API implementing role-based access control over an in-memory book catalog. Features JWT token lifecycle management, session-based authentication, and a per-user book review system with ISBN-scoped routing.

---

## Architecture Overview

The service follows a **layered middleware routing pattern** with three distinct execution tiers:

### Request Flow

```
Client Request
  |
  v
[Express Session Middleware]  -- Session initialization, secret binding
  |
  v
[Route Layer]                 -- /users (auth), /books (data), / (info)
  |
  v
[JWT Auth Middleware]         -- Token verification, user context injection
  |
  v
[Controller Logic]            -- Business rules, data mutation, response formatting
```

### Design Patterns

- **Modular Router Decomposition**: Each domain entity (`users`, `books`) is isolated into its own `express.Router()` instance with dedicated middleware chains, enabling independent route-level middleware composition.
- **Middleware-First Auth Gate**: The `auth.js` middleware intercepts protected routes, validates JWT integrity via `jsonwebtoken.verify()`, and injects the authenticated username into `req.user` before any controller logic executes.
- **In-Memory State Store**: User and book data live in plain JavaScript arrays/objects within `data/`, eliminating external database dependencies for rapid prototyping while maintaining a clean data-access interface.
- **Session-Bound Token Persistence**: JWT tokens are stored in `express-session`, enabling server-side session management without client-side token storage.

---

## Technical Stack Matrix

| Component | Technology | Version | Role |
|:---|:---|:---|:---|
| Runtime | Node.js | 18+ | JavaScript execution engine |
| Framework | Express | ^5.2.1 | HTTP routing, middleware pipeline |
| Auth Tokens | jsonwebtoken | ^9.0.3 | JWT sign/verify lifecycle |
| Session Store | express-session | ^1.19.0 | Server-side session persistence |
| Dev Server | nodemon | ^3.1.11 | Auto-restart on file changes |
| Module System | CommonJS | - | `require()`/`module.exports` |

---

## Operational Blueprint

### Prerequisites

- Node.js 18+ (via NVM recommended)
- npm 9+

### Local Setup

```bash
# Clone the repository
git clone https://github.com/amrbassal98-ux/books-library-server.git
cd books-library-server

# Install dependencies (user-space, no sudo)
npm install

# Start the development server
npm start
```

The server boots on `http://localhost:5000`.

### API Endpoints

| Method | Path | Auth Required | Description |
|:---|:---|:---|:---|
| `GET` | `/` | No | Service welcome message |
| `POST` | `/users/register` | No | Register new user (username + password) |
| `POST` | `/users/login` | No | Authenticate and receive JWT session |
| `GET` | `/users/logout` | No | Destroy session |
| `GET` | `/users` | Yes | List all registered users |
| `GET` | `/books` | No | List books (optional `?author=` / `?title=` filters) |
| `GET` | `/books/:isbn` | No | Get book by ISBN |
| `GET` | `/books/:isbn/reviews` | No | Get reviews for a book |
| `POST` | `/books/:isbn/reviews` | Yes | Add review (body: `{ "review": "..." }`) |

### Authentication Flow

```
1. POST /users/register  { "username": "alice", "password": "s3cret" }
2. POST /users/login     { "username": "alice", "password": "s3cret" }
   -> Sets session with JWT token
3. POST /books/978-0143127550/reviews  { "review": "Excellent read" }
   -> Uses session-bound JWT for auth
```

---

## Project Structure

```
books-library-server/
  server.js                 # Application entry point, middleware wiring
  package.json              # Dependencies and scripts
  middleware/
    auth.js                 # JWT verification middleware
  routes/
    books.js                # Book CRUD + review routes
    user.js                 # User registration, login, logout routes
  data/
    books.js                # In-memory book catalog (seed data)
    users.js                # In-memory user store
```

---

## Architectural Modernization Roadmap

### 1. Containerized Multi-Stage Dockerfile

Implement a two-stage Docker build: Stage 1 compiles dependencies in a `node:18-alpine` builder image; Stage 2 copies only `node_modules/` production artifacts into a minimal runtime image. This eliminates the 150MB+ `node_modules/` from the development context and produces a sub-50MB deployable artifact.

### 2. Structural Input Validation with Joi

Replace manual `if (!req.body)` checks with Joi schema validation middleware. Define `registerSchema`, `loginSchema`, and `reviewSchema` as reusable validation chains that enforce type constraints, string min/max lengths, and pattern matching (e.g., ISBN format). Attach validation errors to a structured error response format.

### 3. OpenAPI 3.0 Specification Layer

Generate a machine-readable API specification using `swagger-jsdoc` annotations embedded in route files. Serve the spec via `swagger-ui-express` at `/api-docs`, enabling automated client SDK generation, contract testing, and integration with API gateways.

---

*Part of the IBM Full-Stack Cloud Developer Professional Certificate portfolio.*
