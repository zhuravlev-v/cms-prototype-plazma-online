PNPM := corepack pnpm
COMPOSE := docker compose --env-file .env -f compose.yaml

.PHONY: init dev stop

init:
	@test -f .env || cp .env.example .env
	$(PNPM) install --frozen-lockfile
	$(COMPOSE) up -d --wait
	$(PNPM) --filter api db:generate
	$(PNPM) --filter api db:migrate:deploy
	$(PNPM) --filter api db:seed

dev:
	$(COMPOSE) up -d --wait
	$(PNPM) dev

stop:
	$(COMPOSE) down
