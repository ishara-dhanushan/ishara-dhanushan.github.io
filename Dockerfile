FROM node:24-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

RUN npm run format:check

RUN npm run lint

ARG NEXT_PUBLIC_MEDIUM_FEED_API_URL="https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@isharadh2002"
ENV NEXT_PUBLIC_MEDIUM_FEED_API_URL=$NEXT_PUBLIC_MEDIUM_FEED_API_URL

RUN npm run build

RUN npm prune --omit=dev

FROM node:24-alpine AS runner

WORKDIR /app

COPY --from=builder /app /app

EXPOSE 3000

CMD ["npm", "run", "start"]