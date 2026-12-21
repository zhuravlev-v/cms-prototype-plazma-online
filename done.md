
- Сконфигурирован корневой pnpm workspace для приложений `api` и `web`.
- Добавлены корневые команды `dev` и `build` для запуска приложений через workspace.
- `api` инициализирован с помощью nest cli
- `web` инициализирован с помощью `pnpm create nuxt@latest .`
- Корневая команда `pnpm dev` запускает API через `start:dev` на порту 3001 и Web на порту 3000 из `.env`.
- Создана NestJS-структура ресурсов `auth` и `orders` без тестов под запланированные API-эндпоинты.
- Добавлен `helmet` для API: скрыт `X-Powered-By` и включены стандартные security-заголовки.
- Модуль `auth` разложен по слоям `application`, `presentation`, `domain` и `infrastructure`.
- Реализованы защищённые эндпоинты заявок `GET /orders`, `GET /orders/:id` и `GET /orders/:id/invoice` на in-memory fixture заявки №853933.
