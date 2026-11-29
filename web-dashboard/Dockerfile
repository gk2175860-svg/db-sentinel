FROM node:20-alpine

WORKDIR /app

# Install dependencies (devDependencies are required for the build)
COPY package*.json ./
RUN npm ci

# Copy application code
COPY . .

# Build the production bundle
RUN npm run build

EXPOSE 5173

CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "5173"]
