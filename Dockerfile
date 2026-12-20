# gnstechs.com — Next.js (Family247 web ile aynı model, port 3000)
FROM node:22-alpine

WORKDIR /app

RUN addgroup -S app && adduser -S app -G app

COPY package.json ./
RUN npm install

COPY . .
RUN npm run build && chown -R app:app /app

USER app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
ENV NEXT_TELEMETRY_DISABLED=1

EXPOSE 3000

CMD ["npm", "start"]
