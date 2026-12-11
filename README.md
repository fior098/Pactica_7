# Автотесты OWASP Juice Shop — каталог и карточка товара

ПР7 (часть 2). Команда 1, тема: **каталог и карточка товара**.
Стек: **Playwright + Node.js + TypeScript**, организация кода — **Page Object Model**.

## Состав команды

| № | Участник | GitHub | Зона ответственности | Ветка |
|---|----------|--------|----------------------|-------|
| 1 | Омаров Фазил | @fior098 | Настройка проекта и тестового окружения | `feature/project-setup` |
| 2 | Мюзиев Андрей | _@ник_ | Page Object Model | `feature/page-objects` |
| 3 | Осипов Владислав | _@ник_ | Автотест JS-TC-01 | `feature/test-js-tc-01` |
| 4 | Сабия Александр | _@ник_ | Автотест JS-TC-02 | `feature/test-js-tc-02` |
| 5 | Нгуен Тхи Тхю Зыонг | _@ник_ | Прогоны, отчётность, ручные JS-TC-03/04 | `feature/test-reporting` |

Состав команды: Омаров Фазил, Мюзиев Андрей, Осипов Владислав, Сабия Александр, Нгуен Тхи Тхю Зыонг.
Проверяющий: [@valeriazeng](https://github.com/valeriazeng) (должен иметь доступ к репозиторию).

## Требования

- **Node.js 20+** (проверка: `node --version`), npm (`npm --version`)
- Git
- Запущенный локальный **Juice Shop v20.5.0** на `http://localhost:3000`

## Запуск Juice Shop

Выберите один из вариантов (или используйте инструкцию из папки ПР7).

**Docker (проще всего):**
```bash
docker run --rm -p 3000:3000 bkimminich/juice-shop:v20.5.0
```

**Из исходников:**
```bash
git clone https://github.com/juice-shop/juice-shop.git --depth 1 --branch v20.5.0
cd juice-shop
npm install
npm start
```

Откройте <http://localhost:3000> — должен показаться каталог **All Products**.
Версию можно проверить: <http://localhost:3000/rest/admin/application-version>.

## Установка проекта

```bash
git clone <ссылка-на-репозиторий>
cd juice-shop-tests
npm ci                       # установка зависимостей по package-lock.json (или npm install)
npx playwright install chromium
# Linux, если не хватает системных библиотек:
# npx playwright install --with-deps chromium
```

Необязательно: если Juice Shop запущен не на порту 3000, задайте переменную перед запуском: `BASE_URL=http://адрес:порт npm test`.

## Проверка окружения

```bash
npm run check:env   # проверка TypeScript
npm test            # запуск всех тестов (сначала global-setup проверит, что Juice Shop доступен)
npm run report      # открыть HTML-отчёт
```

Ожидаемый результат на чистом стенде: `3 passed` (smoke-тесты окружения `SETUP-01…03`).

## Команды запуска

| Что сделать | Команда |
|---|---|
| Все тесты | `npm test` |
| Один файл | `npx playwright test tests/setup.smoke.spec.ts` |
| По названию | `npx playwright test -g "SETUP-01"` |
| С окном браузера | `npm run test:headed` |
| Интерактивный режим | `npm run test:ui` |
| Отладка | `npm run test:debug` |
| Генератор локаторов | `npm run codegen` |
| HTML-отчёт | `npm run report` |

## Структура проекта

```
juice-shop-tests/
├── playwright.config.ts        # конфигурация (baseURL, репортеры, trace/screenshot)
├── global-setup.ts             # проверка доступности Juice Shop перед прогоном
├── tsconfig.json
├── package.json
├── .env.example                # BASE_URL и таймаут проверки доступности
├── src/
│   ├── config/env.ts           # настройки окружения, имена cookie
│   ├── helpers/overlays.ts     # закрытие приветственного окна и cookie-баннера
│   └── pages/                  # Page Object-классы (участник 2)
├── tests/
│   ├── fixtures/base.ts        # fixture начального состояния (catalogPage)
│   └── setup.smoke.spec.ts     # проверка окружения SETUP-01…03
└── scripts/                    # скрипты прогонов и отчётов (участник 5)
```

## Как работает подготовка начального состояния

Fixture `catalogPage` (файл `tests/fixtures/base.ts`) перед **каждым** тестом:

1. Playwright создаёт новый browser context (чистая сессия, без токена, корзины и закрытых окон).
2. До первой навигации в context ставятся cookie `welcomebanner_status=dismiss` и
   `cookieconsent_status=dismiss`, поэтому приветственное окно и cookie-баннер обычно не появляются.
3. После `page.goto('/')` выполняется страховочное закрытие: если баннеры всё же показались,
   клик по кнопкам **Close Welcome Banner** и **dismiss cookie message** (ошибки игнорируются, если баннера нет).
4. Тест ждёт, пока отрисуется каталог **All Products** и хотя бы одна карточка.

Как использовать в тесте:

```ts
import { test, expect } from '../fixtures/base';

test('JS-TC-XX: ...', async ({ catalogPage }) => {
  // каталог уже открыт, баннеры закрыты
});
```

## Подготовка тестовых данных

Специальные данные не нужны: используются стандартные товары Juice Shop
(в том числе `Apple Juice (1000ml)` и `Apple Pomace`). Авторизация, корзина и оплата не используются,
данные магазина тесты **не изменяют**, поэтому ручная очистка между прогонами не требуется.
Перед запуском достаточно, чтобы Juice Shop работал в исходном состоянии (при сомнениях — перезапустить его).

## Правила работы с Git

- Одна ветка на участника (см. таблицу), в `main` — только через Pull Request.
- Коммиты осмысленные, на русском или английском, формат: `feat: добавить fixture catalogPage`.
- Личный вклад проверяется по коммитам, поэтому каждый коммитит **со своего** аккаунта.
- Перед PR: `git pull --rebase origin main`, `npm run check:env`, `npm test`.

## Разделы, которые дополняют другие участники

- Границы тестирования и подготовка данных (подробно) — участник 2.
- Основные риски функциональности — участник 3.
- Обоснование выбора кейсов для автоматизации — участник 4.
- Команды двух прогонов, результаты и отчёт — участник 5.

<!-- РАЗДЕЛЫ НИЖЕ ЗАПОЛНЯЮТСЯ УЧАСТНИКАМИ 2–5 В СВОИХ ВЕТКАХ -->

## Границы проверки

_Заполняет участник 2._

## Основные риски

_Заполняет участник 3._

## Почему выбраны эти кейсы для автоматизации

_Заполняет участник 4._

## Результаты двух полных прогонов

_Заполняет участник 5._
