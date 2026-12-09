# ПЗ 17–19: дослідження та автоматизація Petstore API

## Запуск основного тесту

```sh
npm ci
npx playwright test --config=playwright.api.config.js
npx playwright show-report playwright-report-api
```

Браузери встановлювати не потрібно: тест використовує APIRequestContext.
Основний сценарій виконує POST, GET, PUT, GET, DELETE та контрольний GET з очікуваним 404.
Тест перевіряє назву, ID, photoUrls і статус. При помилці після початку створення виконується очищення.
Окремий проєкт `api` виконує сценарій один раз. Початкові UI-тести залишені у власній конфігурації.

## Експеримент із видимим записом у Swagger

Окремий тимчасовий тест навмисно пропускає DELETE. У звичайний запуск та CI він не входить.
У PowerShell, з папки проєкту:

```powershell
$env:DEMO_PET_ID = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds().ToString()
npx playwright test --config=playwright.demo.config.js
```

Скопіюйте ID з термінала в GET /pet/{petId} у https://petstore.swagger.io/ і натисніть Execute.
Після скриншота виконайте DELETE для цього самого ID і перевірте GET: очікується 404.
Потім видаліть змінну: `Remove-Item Env:DEMO_PET_ID`.
Основний тест завжди зберігає звичайну логіку очищення.

## CI

Файл `.github/workflows/api.yml` запускає Petstore API Tests після push/PR у main та вручну.
Артефакт `petstore-api-results` містить HTML-звіт, results.json і записи HTTP-запитів/відповідей.
Результат саме хмарного запуску необхідно перевірити у GitHub Actions після завантаження змін.

## Зафіксовані спостереження 09.12.2026

- CRUD через Swagger: 200, 200, 200, 200, 200, 404.
- Запис без name прийнято з кодом 200, хоча name є обов'язковим у моделі Pet.
- Swagger зупиняє petId=test на клієнтській валідації. Прямий HTTP GET повертає 404 з NumberFormatException.
- photoUrls=["@@@!!!"] приймається. Схема задає масив string, без format: uri, тому це спостереження, а не доведене порушення контракту.
- Відповідь sold містила 10 об'єктів. Це змінні дані публічного тренажера.
