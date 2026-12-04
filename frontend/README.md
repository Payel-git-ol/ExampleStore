# ExampleStore — frontend

Vue 3 + Vite 8 + TypeScript.

```bash
npm install
npm run dev      # http://127.0.0.1:5173, /api проксируется на http://127.0.0.1:8000
npm run build    # проверка типов (vue-tsc) + production-сборка
npm run preview
```

Структура `src/`:

- `api/client.ts` — HTTP-клиент (`VITE_API_URL`, по умолчанию относительный `/api`)
- `types/product.ts` — типы, повторяющие `backend/app/schemas.py`
- `components/` — компоненты (пока пусто)
- `App.vue` — заглушка витрины с каталогом

Подробности — в README в корне репозитория.
