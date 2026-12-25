# WorkMesh

WorkMesh backend starter.

## Backend

```powershell
cd backend
npm install
npm run dev
```

The API listens on `http://localhost:5000` by default. The `GET /` endpoint returns the API welcome status. Configure the port and Redis connection in `backend/.env`.

### Structure

```text
backend/
├── src/
│   ├── config/
│   ├── queues/
│   ├── workers/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   └── server.js
├── .env
├── .gitignore
└── package.json
```