# ExampleStore

Стартовая точка для интернет-магазина: фронтенд на **Vue 3 + Vite + TypeScript**, бэкенд на **Python + FastAPI**.

Каталог товаров, корзина и оплата пока не реализованы — это заготовка, на которой можно начинать,
когда станут известны товары и требования клиента.

```
ExampleStore/
├── frontend/        # Vue 3 + Vite 8 + TypeScript
│   └── src/
│       ├── api/         # HTTP-клиент к бэкенду
│       ├── types/       # общие типы (Product и т.д.)
│       ├── components/  # компоненты (пока пусто)
│       └── App.vue      # заглушка витрины
└── backend/         # Python 3.13 + FastAPI
    └── app/
        ├── main.py          # приложение, CORS, роутеры
        ├── config.py        # настройки из переменных окружения
        ├── schemas.py       # Pydantic-модели
        ├── sample_data.py   # демо-товары (заменить на БД)
        └── routers/
            └── products.py  # /api/products
```

## Требования

- Node.js 20+ (проверено на 24) и npm
- Python 3.11+ (проверено на 3.13)

## Бэкенд

```bash
cd backend
python -m venv .venv
source .venv/Scripts/activate    # Windows (Git Bash); Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt

uvicorn app.main:app --reload --port 8000
```

- Swagger UI: http://127.0.0.1:8000/docs
- Проверка: `GET http://127.0.0.1:8000/api/health`
- Товары: `GET http://127.0.0.1:8000/api/products`

Настройки: скопируйте `backend/.env.example` в `backend/.env` (переменные окружения читаются в `app/config.py`).

## Фронтенд

```bash
cd frontend
npm install
npm run dev
```

Откройте http://127.0.0.1:5173 — Vite проксирует `/api` на `http://127.0.0.1:8000`,
поэтому бэкенд должен быть запущен (иначе на странице будет сообщение об ошибке загрузки).
Если API живёт на другом адресе, задайте `VITE_API_URL` в `frontend/.env` (см. `.env.example`).

Сборка: `npm run build` (vue-tsc + vite build), предпросмотр сборки: `npm run preview`.

## Что дальше (когда появятся требования)

1. Заменить `app/sample_data.py` на настоящую БД (SQLModel/SQLAlchemy + Alembic) и модели товаров.
2. Добавить категории, фильтры, карточку товара (Vue Router), корзину и оформление заказа.
3. Добавить авторизацию и оплату, когда определится провайдер.
