# Public Grievance Portal — Backend

Java + Spring Boot REST API for the Citizen Voice Escalate grievance portal.
Replaces the original Supabase + Node/Express setup with a Spring Boot +
JPA + MySQL stack.

## Tech stack

- Java 17, Spring Boot 3.3
- Spring Web (REST controllers)
- Spring Data JPA + Hibernate
- MySQL (default) / H2 in-memory (dev profile, zero setup)
- Spring Mail (citizen status-update notifications)
- Maven, Lombok, Bean Validation

## Prerequisites

- **Java 17** (JDK). Check with `java -version`. If it's missing, install
  Temurin 17 from https://adoptium.net.
- You do **not** need Maven installed separately — this project includes
  the Maven Wrapper (`mvnw` / `mvnw.cmd`), which downloads the right Maven
  version automatically the first time you run it.

## Running with MySQL (default)

1. Create the database (or let `createDatabaseIfNotExist` do it for you):
   ```sql
   CREATE DATABASE grievance_portal;
   ```
2. Set credentials via environment variables (defaults to `root`/`root`):
   ```sh
   export DB_USER=root
   export DB_PASS=root
   ```
3. (Optional) Configure SMTP so status-update emails actually send:
   ```sh
   export SMTP_USER=you@gmail.com
   export SMTP_PASS=your-app-password
   ```
4. Run it:
   ```sh
   ./mvnw spring-boot:run          # macOS/Linux
   mvnw.cmd spring-boot:run        # Windows
   ```

The API starts on `http://localhost:8080`, base path `/api`.

## Running with H2 (no MySQL install needed)

```sh
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev        # macOS/Linux
mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=dev"    # Windows
```

Uses an in-memory H2 database, seeded with the same sample complaints. Handy
for quickly demoing the project or running it without installing MySQL.
H2 console available at `http://localhost:8080/h2-console`.

## API overview

| Method | Endpoint                              | Description                          |
|--------|----------------------------------------|---------------------------------------|
| POST   | `/api/auth/login`                      | Sign in (citizen requires Gmail)      |
| POST   | `/api/auth/register`                   | Register a new account                |
| GET    | `/api/complaints`                      | List all complaints                   |
| GET    | `/api/complaints/{id}`                 | Get one complaint                     |
| POST   | `/api/complaints`                      | File a new complaint                  |
| POST   | `/api/complaints/{id}/escalate-role`   | Officer escalates to the next role    |
| POST   | `/api/complaints/{id}/escalate`        | Admin escalates one step              |
| POST   | `/api/complaints/{id}/resolve`         | Mark a complaint resolved             |
| POST   | `/api/email/send`                      | Send an arbitrary email               |
| GET    | `/api/health`                          | Health check                          |

CORS is configured in `application.properties`
(`app.cors.allowed-origins`) to allow the Vite frontend origin.

## Project layout

```
src/main/java/com/grievanceportal/
  model/        JPA entities (User, Complaint, TimelineEvent) + enums
  repository/   Spring Data repositories
  service/      Business logic (auth, complaints, email, seed data)
  controller/   REST controllers
  dto/          Request/response payloads
  config/       CORS configuration
  exception/    Centralized error handling
```
