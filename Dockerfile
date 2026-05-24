FROM node:18-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Prisma client generate karo (DB connection nahi chahiye is step mein)
RUN npx prisma generate
# Next.js build karo
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# Public assets
COPY --from=builder /app/public ./public
# Next.js standalone output
COPY --from=builder /app/.next/standalone ./
# Static files (CSS, JS)
COPY --from=builder /app/.next/static ./.next/static
# Prisma generated client — zaroor copy karo warna runtime error aayega
COPY --from=builder /app/src/generated ./src/generated
EXPOSE 3000
CMD ["node", "server.js"]
