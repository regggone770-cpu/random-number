# Quay số 1–100

- `server/` — Vercel: `POST /api/spin` (sinh số + ghi lịch sử), `GET /api/report`, trang báo cáo `public/index.html`
- `mobile/` — app Expo (React Native)

## Env
Thêm Upstash Redis từ Vercel Marketplace (Storage), nó tự tạo `KV_REST_API_URL` và `KV_REST_API_TOKEN`.
Không có env này thì lịch sử chỉ nằm trong RAM.

## Deploy
Vercel: import repo, Root Directory = `server`.

## App
Sửa `API_URL` trong `mobile/App.js`, rồi `cd mobile && npm install && npx expo start`.
