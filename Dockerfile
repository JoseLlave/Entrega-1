FROM node:18-alpine
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 8080
ENV MONGO_URL=mongodb://host.docker.internal:27017/entrega1
CMD ["npm", "start"]