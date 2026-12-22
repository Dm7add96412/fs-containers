FROM node:24 AS build-stage

WORKDIR /usr/src/app

COPY . .

# ENV VITE_BACKEND_URL=http://localhost:8080/api/
# ENV VITE_BACKEND_URL=http://app:80/api/
ENV VITE_BACKEND_URL=/api/

RUN npm ci
RUN npm test

RUN npm run build

FROM nginx:1.29-alpine

COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html

# RUN npm install -g serve
# CMD ["serve", "-n", "dist"]