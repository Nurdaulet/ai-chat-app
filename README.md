# AI Chat App

Full-stack ChatGPT web app with React, Vite, Tailwind CSS, Express, and the OpenAI SDK.

## Project Structure

- `client/src/components` - reusable UI components
- `client/src/hooks` - chat and speech-recognition state logic
- `client/src/lib` - frontend API client
- `server/src/config` - environment and OpenAI client setup
- `server/src/controllers` - request handlers
- `server/src/services` - OpenAI integration logic
- `server/src/routes` - API route definitions
- `server/src/middleware` - async and error handling

## Setup

Install dependencies in each app:

```bash
cd server
npm install

cd ../client
npm install
```

Create `server/.env` from `server/.env.example` and add a real OpenAI API key:

```env
OPENAI_API_KEY=sk-your-real-key
OPENAI_MODEL=gpt-5.2
PORT=5050
```

## Run Locally

Start the backend:

```bash
cd server
npm start
```

Start the frontend:

```bash
cd client
npm run dev
```

Open `http://localhost:5173`.

## Verification

```bash
cd server
npm test

cd ../client
npm run lint
npm run build
```
