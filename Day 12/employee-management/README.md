# Employee Management

Angular standalone application demonstrating practice authentication,
role-based protected routes, and structural directives. Bootstrap 5 is used
for responsive styling.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`; the root route redirects to `/login`.

## Practice credentials

| Role     | Email                | Password       |
| -------- | -------------------- | -------------- |
| Admin    | `admin@gmail.com`    | `Admin@123`    |
| Employee | `employee@gmail.com` | `Employee@123` |

Authentication is implemented with static credentials and `localStorage` for
learning purposes only; it is not suitable for production authentication.

## Routes

- `/login` — public sign-in page
- `/admin/dashboard` — admin-only dashboard and employee list
- `/admin/employees` — admin-only employee directory
- `/employee/dashboard` — employee-only profile and assigned tasks
- `/unauthorized` — public access-denied page

## Build and tests

```bash
npm run build
npm test -- --watch=false
```
