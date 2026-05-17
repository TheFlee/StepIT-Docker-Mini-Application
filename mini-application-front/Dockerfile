FROM node:22-alpine
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

ENV VITE_API_PROXY_TARGET=http://mini-application-api:8080

EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
