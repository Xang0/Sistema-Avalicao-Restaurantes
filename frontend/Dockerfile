# Imagem do frontend Angular — servidor de desenvolvimento na porta 4200
FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

EXPOSE 4200

# ng serve --host 0.0.0.0 (definido em package.json scripts.start)
CMD ["npm", "start"]
