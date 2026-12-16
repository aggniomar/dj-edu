# DJ Edu

DJ Edu is a learning platform for DJs and electronic music producers. Students browse and enroll in courses filtered by genre, skill level and format, and book one-on-one sessions that coaches publish. Coaches manage their own courses and sessions, students and coaches can message each other, and admins manage users, courses and the coaching history. The frontend is a React single-page app; the backend is a Laravel JSON API with token authentication.

## Features

- **Courses**: catalog with genre, level (beginner to masterclass) and format (self-paced, live class, workshop, bootcamp) filters, plus student enrollment. Unpublished courses are visible only to their coach and to admins.
- **Coaching sessions**: coaches publish sessions; students browse open sessions and book them. Booking is atomic, so a session can only be booked once.
- **Role-based dashboards** for students, coaches and admins.
- **Admin management** of users (create, edit, change role, delete, approve coach applications) and courses, plus a history of all coaching sessions.
- **Messaging** between students and coaches, with unread counts.

## Tech stack

| Layer    | Technology |
|----------|------------|
| Frontend | React 18, TypeScript, Tailwind CSS, React Router, SWR, Axios (Create React App) |
| Backend  | Laravel 12, PHP 8.2+ |
| Auth     | Laravel Sanctum (bearer tokens) |
| Database | SQLite |

## Project structure

```
dj-edu/
├── backend/                  Laravel API
│   ├── app/Http/Controllers/Api/   Auth, Course, Coaching, Message, Admin controllers
│   ├── app/Http/Middleware/        RoleMiddleware (role:student|coach|admin)
│   ├── app/Models/                 User, Course, Lesson, Genre, Enrollment, CoachingSession, Message
│   ├── database/migrations/
│   ├── database/seeders/           GenreSeeder, DemoUsersSeeder (optional)
│   └── routes/api.php
└── frontend/                 React app
    └── src/
        ├── components/             Navbar, Messaging, Toast, ...
        ├── pages/                  Home, Courses, Coaching, dashboards, admin pages
        └── services/api.ts         Axios client (adds the bearer token)
```

## Getting started

### Prerequisites

- PHP 8.2+ with the `pdo_sqlite`, `sqlite3`, `mbstring`, `openssl`, `fileinfo`, `curl` and `zip` extensions
- Composer
- Node.js 18+ and npm

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate --seed
php artisan serve            # http://localhost:8000
```

`migrate --seed` creates the schema and the music genres. For local demo data you can also run:

```bash
php artisan db:seed --class=DemoUsersSeeder
```

This creates an admin (`admin@example.com` / `password`), 5 coaches and 10 students, all with the password `password`. Use it for local development only.

### Frontend

```bash
cd frontend
npm install
npm start                    # http://localhost:3000
```

The dev server proxies `/api` requests to `http://localhost:8000` (see `proxy` in `frontend/package.json`).

To create a production build: `npm run build`.

### Tests

```bash
cd backend
php artisan test
```

## Roles and permissions

| Action | Student | Coach | Admin |
|--------|:-------:|:-----:|:-----:|
| Browse published courses, enroll | ✓ | | |
| Create / edit / delete courses | | own (once approved) | all |
| See unpublished courses | | own | all |
| Create coaching sessions | | own | for any coach |
| Book an open coaching session | ✓ | | |
| Edit a coaching session | notes, feedback, rating on own booking | own sessions | all |
| Delete a coaching session | | own sessions | all |
| Message | coaches only | anyone | anyone |
| List students | | ✓ | ✓ |
| Manage users | | | ✓ (cannot change own role or delete self) |

**Coach approval.** Anyone can sign up as a coach, but a new coach account stays *pending* until an admin approves it. A pending coach can log in and sees a "pending approval" screen; every coach action (courses, sessions, messaging, student list) returns `403` until then. Admins approve or reject applications from the Users page. Rejecting keeps the account but turns it into a student account. Coaches created by an admin are approved straight away.

Login and registration are rate limited to 10 requests per minute.

## API overview

All endpoints are under `/api`. Except for `register` and `login`, they need an `Authorization: Bearer <token>` header.

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/register` | public | Create a student or coach account, returns a token (coach accounts start pending approval) |
| POST | `/login` | public | Returns a token |
| POST | `/logout` | auth | Revoke the current token |
| GET | `/me` | auth | Current user |
| GET | `/courses` | auth | Paginated courses; filters `genre`, `level`, `format` |
| GET | `/courses/{id}` | auth | Course with published lessons |
| POST / PUT / DELETE | `/courses[/{id}]` | coach, admin | Manage courses |
| POST | `/courses/{id}/enroll` | student | Enroll in a published course |
| GET | `/my-courses` | student | Enrollments of the current student |
| GET | `/coaching-sessions` | auth | Own sessions (all for admin); `?status=confirmed` lists open sessions |
| GET | `/coaching-sessions/{id}` | auth | Session details (participants, admin, or open session) |
| POST | `/coaching-sessions` | coach, admin | Publish a session (`pending` or `confirmed`) |
| POST | `/coaching-sessions/{id}/book` | student | Book an open session (409 if already taken) |
| PUT | `/coaching-sessions/{id}` | owner coach, booked student, admin | Update a session |
| DELETE | `/coaching-sessions/{id}` | owner coach, admin | Delete a session |
| GET | `/student/dashboard`, `/coach/dashboard`, `/admin/dashboard` | matching role | Dashboard data |
| GET | `/genres` | auth | Genre list for forms |
| GET | `/messages/conversations` | auth | Conversation list |
| GET | `/messages/{userId}` | auth | Messages with a user (marks them read) |
| POST | `/messages` | auth | Send a message |
| GET | `/messages/unread/count` | auth | Unread message count |
| GET | `/coaches` | auth | Coaches to message |
| GET | `/students` | coach, admin | Students to message |
| GET / POST / PUT / DELETE | `/admin/users[/{id}]` | admin | User management |
| PATCH | `/admin/users/{id}/approve` | admin | Approve a pending coach |
| PATCH | `/admin/users/{id}/reject` | admin | Reject a pending coach (account becomes a student) |
| GET / POST / PUT / DELETE | `/admin/courses[/{id}]` | admin | Course management |
| GET | `/admin/coaching-sessions` | admin | All coaching sessions |
