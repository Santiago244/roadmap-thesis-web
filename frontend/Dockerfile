FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=development
ENV PORT=3000
ENV NEXT_PUBLIC_API_BASE_URL=http://backend:8000

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0", "--port", "3000"]
