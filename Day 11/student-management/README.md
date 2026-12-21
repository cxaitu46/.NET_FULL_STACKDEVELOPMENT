# Student Management

An Angular standalone application demonstrating reusable components and
client-side routing with static student data.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`. The root route redirects to `/home`.

## Routes

- `/home` — welcome page
- `/about` — institution introduction
- `/students` — all six students
- `/students?department=CSE` — CSE students
- `/students?department=ECE` — ECE students
- `/students?department=IT` — IT students
- `/students/101` and `/students/102` — student details by roll number

The header and footer remain visible across routes. Student records are kept in
`src/app/services/student.ts`; `StudentCard` is reused for every directory
entry.

## Build and tests

```bash
npm run build
npm test -- --watch=false
```
