# Perai Village Community App

A full-stack community noticeboard for Perai Village, The Gambia.

## Project structure

```
perai-village/
├── frontend/               ← All HTML, CSS, JS (hosted on Netlify)
│   ├── index.html          ← Homepage
│   ├── css/
│   │   └── style.css       ← All shared styles
│   ├── js/
│   │   └── api.js          ← API helper + shared utilities
│   └── pages/
│       ├── noticeboard.html
│       ├── events.html
│       └── post.html
├── backend/                ← Node.js + Express API (hosted on Render)
│   ├── server.js           ← Main server entry point
│   ├── routes/
│   │   ├── posts.js        ← /api/posts routes
│   │   └── events.js       ← /api/events routes
│   ├── .env.example        ← Copy this to .env and fill in values
│   └── package.json
├── netlify.toml            ← Netlify deployment config
└── .gitignore
```

---

## Run locally (development)

### Step 1 — Set up the database (MongoDB Atlas, free)

1. Go to https://www.mongodb.com/cloud/atlas and create a free account
2. Create a free cluster (choose the free M0 tier)
3. Click "Connect" → "Drivers" → copy the connection string
4. It will look like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/`

### Step 2 — Set up the backend

```bash
cd backend
cp .env.example .env
```

Open `.env` and paste in your MongoDB connection string:

```
MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/perai-village?retryWrites=true&w=majority
PORT=5000
FRONTEND_URL=http://127.0.0.1:5500
```

Then install and run:

```bash
npm install
npm run dev
```

The API will be running at http://localhost:5000

### Step 3 — Run the frontend

Open `frontend/index.html` in your browser, OR use VS Code's Live Server extension (right-click index.html → "Open with Live Server").

Make sure `frontend/js/api.js` has:
```js
const API_BASE = 'http://localhost:5000/api';
```

---

## Deploy to the internet (free)

### Step 1 — Push to GitHub

1. Create a free account at https://github.com
2. Create a new repository called `perai-village`
3. Run these commands in your project folder:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/perai-village.git
git push -u origin main
```

### Step 2 — Deploy the backend on Render (free)

1. Go to https://render.com and sign up (use your GitHub account)
2. Click "New +" → "Web Service"
3. Connect your GitHub repo
4. Fill in:
   - **Name**: `perai-village-api`
   - **Root directory**: `backend`
   - **Build command**: `npm install`
   - **Start command**: `npm start`
5. Add environment variables:
   - `MONGODB_URI` → your MongoDB connection string
   - `FRONTEND_URL` → your Netlify URL (you'll get this in the next step — come back and add it)
6. Click "Create Web Service"
7. Wait 2-3 minutes. You'll get a URL like: `https://perai-village-api.onrender.com`

### Step 3 — Update the frontend API URL

Open `frontend/js/api.js` and change:

```js
// Before (local):
const API_BASE = 'http://localhost:5000/api';

// After (live):
const API_BASE = 'https://perai-village-api.onrender.com/api';
```

Commit and push this change:
```bash
git add .
git commit -m "Update API URL to production"
git push
```

### Step 4 — Deploy the frontend on Netlify (free)

1. Go to https://www.netlify.com and sign up (use your GitHub account)
2. Click "Add new site" → "Import an existing project"
3. Choose GitHub → select your `perai-village` repo
4. Netlify will detect `netlify.toml` automatically — just click "Deploy"
5. You'll get a URL like: `https://perai-village.netlify.app`

### Step 5 — Update CORS on Render

Go back to Render → your service → Environment → update:
```
FRONTEND_URL=https://perai-village.netlify.app
```

Render will redeploy automatically.

---

## Your app is now live! 🎉

- **Frontend**: https://perai-village.netlify.app
- **Backend API**: https://perai-village-api.onrender.com/api/posts

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/posts | Get all posts |
| POST | /api/posts | Create a new post |
| PUT | /api/posts/:id/like | Like a post |
| POST | /api/posts/:id/comments | Add a comment |
| DELETE | /api/posts/:id | Delete a post |
| GET | /api/events | Get upcoming events |
| POST | /api/events | Create a new event |
| DELETE | /api/events/:id | Delete an event |
