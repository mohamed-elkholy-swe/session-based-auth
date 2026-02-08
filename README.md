# Session Based Authentication (Events App)

## Setup

### Backend
1. Navigate to `backend` folder.
2. Run `mvnw spring-boot:run` (Windows) or `./mvnw spring-boot:run` (Linux/Mac).
   - Alternatively, open in IDE and run `BackendApplication`.
   - Access H2 Console at `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:eventsdb`, User: `sa`, Password: `password`).

### Frontend
1. Navigate to `frontend` folder.
2. Run `npm install` (dependencies should already be installed).
3. Run `npm run dev`.
4. Open browser at `http://localhost:5173`.

## Features
- Register / Login (Session based).
- View all events.
- Create new event.
