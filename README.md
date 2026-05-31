# Job Application Backend API

This is a NestJS application built with TypeScript, Prisma ORM, and PostgreSQL. It features Role-Based Access Control (RBAC), JWT Authentication, and distinct modules for Jobs and Applications.

## Setup Instructions

1. **Clone the repository** (if applicable) and navigate to the project root.
2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root of the project with the following contents:
   ```env
   # PostgreSQL connection string
   DATABASE_URL="postgresql://johndoe:randompassword@localhost:5432/mydb?schema=public"

   # Secret used for signing JWTs
   JWT_SECRET="your_super_secret_jwt_key_here"
   ```

4. **Run Prisma Migrations:**
   Once your database is running and `DATABASE_URL` is set, push the schema to your database:
   ```bash
   npx prisma migrate dev --name init
   ```
   *Alternatively, if you're not using migrations, you can run `npx prisma db push`.*

5. **Start the Application:**
   ```bash
   # development
   npm run start

   # watch mode
   npm run start:dev

   # production mode
   npm run start:prod
   ```

## Endpoints Overview

### Auth
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and receive a JWT

### Jobs
- `GET /jobs` - List jobs (USER, ADMIN)
- `GET /jobs/:id` - Get job details (USER, ADMIN)
- `POST /jobs` - Create a job (ADMIN)
- `PUT /jobs/:id` - Update a job (ADMIN)
- `DELETE /jobs/:id` - Delete a job (ADMIN)

### Applications
- `POST /jobs/:id/apply` - Apply for a job (USER)
- `GET /applications` - List all applications (ADMIN)
- `PATCH /applications/:id` - Update application status to approved/rejected (ADMIN)
