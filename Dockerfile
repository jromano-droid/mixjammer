# Multi-stage Dockerfile: build React frontend and run Node backend

# Stage 1: build frontend
FROM node:18-alpine AS build
WORKDIR /app
COPY mixjammer-frontend/package*.json mixjammer-frontend/
RUN cd mixjammer-frontend && npm install --legacy-peer-deps
COPY mixjammer-frontend/ mixjammer-frontend/
RUN cd mixjammer-frontend && npm run build

# Stage 2: install backend deps and copy build
FROM node:18-alpine
WORKDIR /app
# Install backend dependencies
COPY mixjammer-backend/package*.json mixjammer-backend/
RUN cd mixjammer-backend && npm install --production --legacy-peer-deps
# Copy backend source
COPY mixjammer-backend/ mixjammer-backend/
# Copy frontend build from previous stage to /app/mixjammer-frontend/build
COPY --from=build /app/mixjammer-frontend/build /app/mixjammer-frontend/build

WORKDIR /app/mixjammer-backend
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "server.js"]
