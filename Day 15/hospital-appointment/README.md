# Hospital Appointment Booking

Angular practice application for data binding, template-driven forms,
validation, and parent-child component communication.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Features

- Home and appointment routes with shared header and footer.
- Validated template-driven appointment form with department-specific doctors.
- Parent-to-child and child-to-parent communication through `@Input()` and
  `@Output()`.
- Appointment search, department filtering, cancellation, and live summaries.
- Parent access to form reset and focus methods through `@ViewChild`.
- Responsive Bootstrap layout with static demonstration appointments.

## Build and tests

```bash
npm run build
npm test -- --watch=false
```
