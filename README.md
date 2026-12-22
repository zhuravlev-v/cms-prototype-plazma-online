# Кабинет покупателя

## Локальный запуск

Из директории `cms-prototype`:

```bash
pnpm install
cp .env.example .env
docker compose up -d --wait
pnpm dev
```

Если `.env` уже существует, добавьте в него `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` и `DATABASE_URL` по образцу `.env.example`. Параметры подключения в `DATABASE_URL` должны совпадать с настройками контейнера. Для локального API БД доступна через `localhost:5432`; API и Web запускаются на портах 3001 и 3000.

Остановить БД, сохранив данные в Docker volume:

```bash
docker compose down
```
