# Mixjammer — Local build & deployment

This README explains how to build and run the Mixjammer app locally and how to create a Docker image for deployment.

## Build & run locally (production mode)
1. Build frontend:

```powershell
cd mixjammer-frontend
npm install
npm run build
```

2. Start backend (serves the built frontend):

```powershell
cd ../mixjammer-backend
# set production env
$env:NODE_ENV = 'production'
$env:PORT = 3000
node server.js
```

Open http://localhost:3000

## Run with Docker

Build the Docker image (from repo root):

```powershell
docker build -t mixjammer:latest .
```

Run the container:

```powershell
docker run -p 3000:3000 --env NODE_ENV=production --env AWS_ACCESS_KEY_ID=... --env AWS_SECRET_ACCESS_KEY=... mixjammer:latest
```

## Deploy options
- Render / Heroku: push Dockerfile or use their Docker registries.
- AWS ECS / Fargate: push image to ECR and create service.
- Vercel/Netlify: host frontend only and set API URL to backend host (if preferred).

## Environment variables
- `PORT` (optional)
- `NODE_ENV=production`
- `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET_NAME`

## Notes
- Ensure S3 bucket and CORS are configured correctly for uploads.
- Replace placeholder `BUCKET_NAME` in `mixjammer-backend/server.js` with an env variable for security.
