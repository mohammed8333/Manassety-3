# ==============================================================================
# Phase 1: Build Container
# ==============================================================================
FROM node:18-alpine AS builder

WORKDIR /usr/src/app

# Copy dependency files
COPY package*.json ./
COPY prisma ./prisma/

# Install all packages including devDependencies
RUN npm ci

# Copy the rest of the application files
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Compile NestJS typescript codebase
RUN npm run build

# Remove development packages to minimize final image footprint
RUN npm prune --production

# ==============================================================================
# Phase 2: Production Execution Environment
# ==============================================================================
FROM node:18-alpine AS runner

WORKDIR /usr/src/app

# Copy packages and compiled scripts from builder
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/prisma ./prisma

# Expose microservice access port
EXPOSE 3000

# Set environment
ENV NODE_ENV=production

# Execute NestJS core server
CMD ["node", "dist/src/main"]
