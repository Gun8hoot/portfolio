# === Import bun image ===
FROM oven/bun:1.4-slim

# The oven/bun images ship a built-in `bun` user with uid/gid 1000.
# === COPY EVERY FRONTEND FILE ===
RUN mkdir -p /srv/app && chown bun:bun /srv/app
WORKDIR /srv/app

# === INSTALL DEPENDENCIES ===
COPY package.json .
RUN bun i

# === Copy the app (.dockerignore keeps .env / node_modules out) ===
COPY . .

RUN chown -R bun:bun /srv/app
USER bun

# === MARK PORT 3000 AS EXPOSED (bun serve() default; nginx proxies to portfolio:3000) ===
EXPOSE 3000

# === RUN THE WEB SERVER ===
CMD ["bun", "run", "start"]
