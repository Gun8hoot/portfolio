# === Import bun image ===
FROM oven/bun:1.4-slim

# === COPY EVERY FRONTEND FILE ===
RUN mkdir -p /srv/app
WORKDIR /srv/app

# === INSTALL EVERY DEPENDENCY ===
COPY package.json .
RUN bun i

COPY . .

# === MARK PORT 9000 AS EXPOSED ===
EXPOSE 9000

# === RUN THE WEB SERVER ===
CMD ["bun", "run", "start"]
