# === Import bun image ===
FROM --platform=amd64 oven/bun:1.4-slim

# === COPY EVERY FRONTEND FILE ===
RUN mkdir -p /var/www/frontend
COPY . /var/www/frontend/
RUN chown -R bun:bun /var/www/frontend

# === CHANGE CURRENT WORKING DIRECTORY AND USER ===
WORKDIR /var/www/frontend
USER bun

# === INSTALL EVERY DEPENDENCY ===
RUN bun i

# === MARK PORT 9000 AS EXPOSED ===
EXPOSE 9000

# === RUN THE WEB SERVER ===
CMD ["bun", "run", "start"]
