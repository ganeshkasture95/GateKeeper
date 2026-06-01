# GateKeeper — Full-Stack Auth & RBAC

A full-stack authentication and role-based access control (RBAC) demo built with **Spring Boot 4** (backend) and **React 19 + Vite** (frontend), backed by **Supabase PostgreSQL**.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Spring Boot 4.0.6, Spring Security, JPA/Hibernate |
| JWT | jjwt 0.12.6 |
| Mapping | MapStruct 1.6.3 |
| Database | Supabase (managed PostgreSQL) |
| API Docs | SpringDoc OpenAPI 3 (Swagger UI) |
| Frontend | React 19, Vite 8, TypeScript |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| State | TanStack Query v5, React Context |
| Forms | React Hook Form v7 |
| HTTP | Axios |

---

## Project Structure

```
BotMakers/
├── gatekeeper/          # Spring Boot backend
│   ├── src/main/java/com/botmakers/gatekeeper/
│   │   ├── config/      # SecurityConfig, CorsConfig, OpenApiConfig, DataInitializer
│   │   ├── controller/  # AuthController, ContentController
│   │   ├── dto/         # RegisterRequest, LoginRequest, AuthResponse, UserResponse, MessageResponse
│   │   ├── entity/      # User, Role, RoleName
│   │   ├── exception/   # GlobalExceptionHandler, EmailAlreadyExistsException
│   │   ├── mapper/      # UserMapper (MapStruct)
│   │   ├── repository/  # UserRepository, RoleRepository
│   │   ├── security/    # JwtService, JwtAuthenticationFilter, CustomUserDetailsService
│   │   └── service/     # AuthService, UserService
│   └── src/main/resources/application.properties
│
├── frontend/            # React frontend
│   └── src/
│       ├── api/         # axiosClient, authApi, contentApi
│       ├── components/  # Navbar, ProtectedRoute, UserContentCard, AdminContentCard
│       ├── context/     # AuthContext
│       ├── hooks/       # useAuth
│       ├── pages/       # LoginPage, RegisterPage, DashboardPage
│       ├── routes/      # AppRoutes
│       └── types/       # auth.ts
│
└── README.md
```

---

## Screenshots

### Admin Dashboard

![Admin Dashboard](screenshots/dashboard-admin.png)

> ADMIN role sees both **User Area** (shared with USER role) and the exclusive **Admin Area** card. The navbar displays the role badge and a logout button.

---

## Supabase PostgreSQL Setup

1. Create a project at [supabase.com/dashboard](https://supabase.com/dashboard).
2. Go to **Project Settings → Database** and note:
   - **Host**: `db.<project-ref>.supabase.co`
   - **Port**: `5432`
   - **Database**: `postgres`
   - **User**: `postgres`
   - **Password**: your project DB password
3. The JDBC URL format (SSL required):
   ```
   jdbc:postgresql://db.<ref>.supabase.co:5432/postgres?sslmode=require
   ```
4. GateKeeper uses `spring.jpa.hibernate.ddl-auto=update` — tables (`roles`, `users`) are created automatically on first startup. The `DataInitializer` seeds `USER` and `ADMIN` roles.

---

## Environment Variables

### Backend — `gatekeeper/.env`

Copy `gatekeeper/.env.example` to `gatekeeper/.env` and fill in your values:

```env
DB_URL=jdbc:postgresql://db.<ref>.supabase.co:5432/postgres?sslmode=require
DB_USERNAME=postgres
DB_PASSWORD=your_supabase_db_password

# Generate with: openssl rand -base64 64
JWT_SECRET=your_long_random_base64_secret
```

### Frontend — `frontend/.env`

```env
VITE_API_BASE_URL=http://localhost:8080
```

---

## Running the Application

### Prerequisites

- Java 17+
- Maven 3.9+
- Node.js 20+

### Backend

```powershell
cd gatekeeper
# Windows PowerShell
.\run.ps1
# or directly
mvn spring-boot:run
```

The API starts on **http://localhost:8080**.  
Swagger UI: **http://localhost:8080/swagger-ui.html**

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

The UI starts on **http://localhost:5173**.

---

## API Endpoints

### Authentication

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login; returns JWT |

### Content (RBAC demo)

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/public` | None | Public content |
| GET | `/api/user` | USER or ADMIN | User-only content |
| GET | `/api/admin` | ADMIN only | Admin-only content |

### Register request body

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "Password1",
  "role": "USER"
}
```

> **Note:** Selecting `ADMIN` at registration is allowed for this demo. In production, restrict admin creation to a super-admin endpoint.

---

## Authentication Flow

1. **Register** → `POST /api/auth/register` → 201 Created
2. **Login** → `POST /api/auth/login` → `{ token, role, name }`
3. Frontend stores token in `localStorage` key `gatekeeper_auth`
4. All subsequent requests include `Authorization: Bearer <token>`
5. Spring Security validates the JWT on every protected request
6. Roles are enforced both in `SecurityConfig` route rules and `@PreAuthorize` annotations

---

## Verification Checklist

After starting both services, verify:

- [ ] Register a USER account via UI (`/register`)
- [ ] Register an ADMIN account via UI
- [ ] Login returns JWT with correct `role` and `name`
- [ ] `GET /api/public` works without a token (curl/Postman)
- [ ] `GET /api/user` returns `401` without token; `200` for USER and ADMIN
- [ ] `GET /api/admin` returns `403` for USER; `200` for ADMIN
- [ ] Dashboard shows **UserContentCard** for both roles
- [ ] Dashboard shows **AdminContentCard** only for ADMIN
- [ ] Logout clears `localStorage` and redirects to `/login`
- [ ] Weak password rejected on register (no uppercase / no digit / < 8 chars)
- [ ] Duplicate email returns `409 Conflict`
- [ ] Swagger UI functional at `/swagger-ui.html` with Bearer auth

---

## Future Improvements

- Refresh token mechanism (sliding sessions)
- Email verification flow
- Password reset via email link
- Rate limiting on auth endpoints (Spring Security or API gateway)
- Docker Compose for one-command local startup
- Restrict ADMIN self-registration behind an invite or super-admin guard
- Unit + integration tests (JUnit 5, MockMvc, TestContainers)
