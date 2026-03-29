# Use Node.js as the base image
FROM node:18-alpine

# Install OpenSSL (needed for Prisma)
RUN apk add --no-cache openssl

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Expose the port the server runs on
EXPOSE 5000

# Command to start the server
CMD ["npm", "start"]
