# TV Series Explorer

Angular application demonstrating HttpClient, dependency injection, routing,
Bootstrap, and reusable custom pipes with live TVmaze data.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`. The app uses the public API at
[TVmaze](https://www.tvmaze.com/api).

## Routes

- `/home` — introduction
- `/shows` — show listings, search, and filters
- `/shows/:id` — show details
- `/shows/:id/episodes` — episodes with season filtering

## Build and tests

```bash
npm run build
npm test -- --watch=false
```
