# Job Seeking Website

A MERN job portal: an Express + MongoDB API in `Backend/` and a React + Vite client in `frontend/`.

## Run with Docker Compose

```bash
docker compose up --build
```

This starts three containers:

| Service  | URL                    |
|----------|------------------------|
| frontend | http://localhost:5173  |
| backend  | http://localhost:3000  |
| mongo    | localhost:27017        |

Stop everything with `docker compose down` (add `-v` to also delete the MongoDB volume).
