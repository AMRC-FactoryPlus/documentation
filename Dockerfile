FROM node:22-bookworm-slim

WORKDIR /app

COPY package.json yarn.lock /app/
RUN yarn install --frozen-lockfile

COPY . /app
RUN yarn run build

EXPOSE 80
ENTRYPOINT ["yarn", "run", "serve", "--port", "80", "--host", "0.0.0.0"]
