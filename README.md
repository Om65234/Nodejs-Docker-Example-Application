# Nodejs Docker Example Application

This repository contains a sample project that demonstrates Dockerization and CI/CD setup for a Node.js and React.js application.



---

## Dockerize Node.js and React.js Applications

- **Backend (Node.js)**: Multi-stage Dockerfile to keep the image lightweight.
- **Frontend (React.js)**: Built with Node.js and served via Nginx.
- **Reverse Proxy**: Nginx handles routing between frontend and backend.
- **Orchestration**: Managed via `docker-compose`.

### Run Locally

```bash
docker-compose up --build -d
```
