# syntax=docker/dockerfile:1

# mandjoudama.com (Next.js standalone server), same model as the Bereet landing on the VPS:
#   docker build -t mandjoudama \
#     --build-arg NEXT_PUBLIC_SUPABASE_URL=... --build-arg NEXT_PUBLIC_SUPABASE_ANON_KEY=... .
#   docker run --rm -p 3000:3000 --env-file <runtime env file> mandjoudama

FROM node:24-bookworm-slim AS node-base
WORKDIR /app

FROM node-base AS build
# NEXT_PUBLIC_ values are written into the JavaScript by `next build`, so they are build arguments. The
# server-only secrets (service-role key, now-playing token, Keystatic) are read at runtime instead.
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ARG NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG
ENV CI=true \
  pnpm_config_store_dir=/pnpm/store \
  NEXT_TELEMETRY_DISABLED=1
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN corepack enable pnpm && corepack prepare pnpm@10.17.1 --activate
RUN --mount=type=cache,id=mandjoudama-pnpm-store,target=/pnpm/store \
  pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM node-base AS runtime
ENV NODE_ENV=production \
  NEXT_TELEMETRY_DISABLED=1 \
  HOSTNAME=0.0.0.0 \
  PORT=3000
# The server writes its optimised images under .next/cache, so .next belongs to the user that runs it.
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static .next/static
COPY --from=build /app/public public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
