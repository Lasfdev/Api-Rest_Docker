FROM alpine:latest

# Instala o Node.js e o NPM no Alpine
RUN apk add --no-cache nodejs npm

WORKDIR /app

COPY package.json .
RUN npm install

COPY . .

EXPOSE 3000

CMD ["node", "index.js"]