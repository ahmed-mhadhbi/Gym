FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .
RUN npm run prisma:generate && npm run build

EXPOSE 5000

CMD ["node", "dist/server.js"]
