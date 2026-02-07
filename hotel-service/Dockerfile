FROM node:18-alpine

# 👇 ADD THIS LINE
RUN apk add --no-cache curl

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install --production

COPY src ./src

EXPOSE 3000

CMD ["npm", "start"]
