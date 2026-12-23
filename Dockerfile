# Initial builder stage
FROM node:20-slim AS builder

WORKDIR /app

# Copy only package files first to leverage Docker's layer cache
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml* ./

# Install dependencies (using pnpm if lockfile exists, else npm)
RUN if [ -f pnpm-lock.yaml ]; then \
        corepack enable && pnpm install --frozen-lockfile; \
    else \
        npm install; \
    fi

# Copy everything else and build the project
COPY . .
RUN npm run build

# Prepare final runtime stage
FROM node:20-slim AS runner

WORKDIR /app

# Switch to production environment
ENV NODE_ENV=production

# Copy only the necessary files for the runtime
COPY --from=builder /app/package.json ./
COPY --from=builder /app/build ./build

# Install only production dependencies
RUN npm install --omit=dev

# Expose port and start
EXPOSE 3000
CMD ["node", "build"]
