FROM node:24-alpine

WORKDIR /app

COPY App/package.json App/package-lock.json ./
RUN npm ci --omit=dev

COPY App/ ./

ENV NODE_ENV=production
EXPOSE 3000

CMD ["npm", "start"]
