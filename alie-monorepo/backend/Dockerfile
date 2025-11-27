FROM node:18
WORKDIR /app

# Install backend dependencies
COPY backend/package*.json ./
RUN npm install

# Copy backend source
COPY backend ./

EXPOSE 3000 8080
CMD ["node","server.js"]
