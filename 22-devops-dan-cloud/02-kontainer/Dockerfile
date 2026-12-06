FROM node:24-bookworm-slim AS tested
WORKDIR /app
COPY layanan/ layanan/
COPY test/ test/
RUN node --test test/uji.test.mjs

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ENV HOST=0.0.0.0 PORT=8080
COPY --from=tested /app/layanan ./layanan
USER node
EXPOSE 8080
CMD ["node", "layanan/server.mjs"]
