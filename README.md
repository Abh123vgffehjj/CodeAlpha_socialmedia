# ✦ Nexus — Mini Social Media App

A full-stack social media application built with **Node.js**, **Express**, **MongoDB**, and **Vanilla JavaScript**. Designed as an internship-quality portfolio project demonstrating clean architecture, REST APIs, JWT authentication, image uploads, and responsive UI.

![Nexus Banner](https://via.placeholder.com/900x400/1a1a24/6366f1?text=✦+Nexus+Social+Media+App)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#-folder-structure)
- [Prerequisites](#-prerequisites)
- [Step 1 — Clone or Download](#-step-1--clone-or-download-the-project)
- [Step 2 — MongoDB Atlas Setup](#-step-2--mongodb-atlas-setup)
- [Step 3 — Cloudinary Setup](#-step-3--cloudinary-setup)
- [Step 4 — Backend Setup](#-step-4--backend-setup)
- [Step 5 — Environment Variables](#-step-5--environment-variables)
- [Step 6 — Run the Backend](#-step-6--run-the-backend)
- [Step 7 — Run the Frontend](#-step-7--run-the-frontend)
- [API Endpoints](#-api-endpoints)
- [Screenshots](#-screenshots)
- [Deployment](#-deployment)
- [Common Errors & Fixes](#-common-errors--fixes)
- [Future Improvements](#-future-improvements)
- [License](#-license)

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔐 Authentication | Register, Login, Logout — all secured with JWT |
| 👤 User Profiles | View & edit your profile, change avatar, add a bio |
| 📝 Posts | Create, edit, delete posts — with optional image upload |
| 💬 Comments | Add and delete comments on any post |
| ❤️ Likes | Like and unlike posts — count updates live |
| 👥 Follow System | Follow or unfollow users, see follower/following counts |
| 📰 Feed | Infinite-scroll feed showing latest posts with author info |
| 🔍 Search | Live user search in the navbar — results appear as you type |
| 🛡️ Authorization | Only post/comment owners can edit or delete their content |
| 📱 Responsive | Works on mobile, tablet, and desktop |
| 🔔 Toast Notifications | Friendly success/error messages for every action |
| ⏳ Skeleton Loaders | Cards animate while content loads |
| 🔗 Copy Profile Link | Share any profile with one click |
| 🌙 Dark Theme | Modern dark UI with purple accents |

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | HTML5, CSS3, Vanilla JS | UI, pages, interactions |
| **Backend** | Node.js + Express.js | REST API server |
| **Database** | MongoDB Atlas + Mongoose | Data storage |
| **Auth** | JWT + bcryptjs | Secure login / token auth |
| **Images** | Cloudinary + Multer | Profile & post image hosting |
| **Deployment** | Vercel + Render | Free hosting for both layers |

---

## 📁 Folder Structure

```
nexus/
│
├── backend/                        ← Express API
│   ├── config/
│   │   ├── db.js                   # MongoDB connection
│   │   └── cloudinary.js           # Cloudinary + Multer config
│   │
│   ├── controllers/                # Business logic (one file per resource)
│   │   ├── authController.js       # Register, login
│   │   ├── userController.js       # Profile, search, follow/unfollow
│   │   ├── postController.js       # Create, read, update, delete posts + likes
│   │   └── commentController.js    # Add and delete comments
│   │
│   ├── middleware/
│   │   ├── auth.js                 # Verifies JWT on protected routes
│   │   └── errorHandler.js         # Global error handler (404, validation, etc.)
│   │
│   ├── models/                     # Mongoose schemas
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Comment.js
│   │
│   ├── routes/                     # Express routers
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── posts.js
│   │   └── comments.js
│   │
│   ├── utils/
│   │   └── generateToken.js        # JWT generator helper
│   │
│   ├── uploads/                    # Temp storage (fallback without Cloudinary)
│   ├── server.js                   # App entry point
│   ├── .env.example                # Template — copy this to .env
│   └── package.json
│
└── frontend/                       ← Static HTML/CSS/JS
    ├── css/
    │   └── styles.css              # All styles — dark theme, components
    │
    ├── js/
    │   ├── config.js               # API base URL, Auth helpers, fetch wrapper
    │   ├── ui.js                   # Toast, skeleton loaders, spinners
    │   └── navbar.js               # Navbar injected on every page
    │
    ├── pages/
    │   ├── login.html
    │   ├── register.html
    │   ├── profile.html            # Own profile + other users' profiles
    │   ├── create-post.html
    │   └── post.html               # Single post detail view
    │
    ├── index.html                  # Home / Feed page
    ├── setup.html                  # Interactive setup guide with connection test
    └── vercel.json                 # Vercel routing config
```

---

## ⚙️ Prerequisites

Before you start, make sure you have the following installed and ready.

### 1. Node.js (v18 or higher)

Check if you have it:

```bash
node -v
```

If the command is not found or the version is below 18, download it from [nodejs.org](https://nodejs.org) — choose the **LTS** version. npm comes bundled with Node, so you do not need to install it separately.

### 2. A code editor

[VS Code](https://code.visualstudio.com) is recommended. It is free and has the Live Server extension we will use for the frontend.

### 3. Git (optional but recommended)

Check if you have it:

```bash
git --version
```

Download from [git-scm.com](https://git-scm.com) if needed.

### 4. A MongoDB Atlas account (free)

You will create this in Step 2 below.

### 5. A Cloudinary account (free, optional)

You will create this in Step 3 below. You can skip this for now — image uploads just will not work until you add it.

---

## 📥 Step 1 — Clone or Download the Project

**Option A — Git clone (recommended):**

```bash
git clone https://github.com/YOUR_USERNAME/nexus-social-media.git
cd nexus-social-media
```

**Option B — Download ZIP:**

1. Click the green **Code** button on GitHub → **Download ZIP**
2. Extract the ZIP to a folder on your computer
3. Open that folder in VS Code or your terminal

You should now have a folder with two subfolders inside: `backend/` and `frontend/`.

---

## 🍃 Step 2 — MongoDB Atlas Setup

MongoDB Atlas is a free cloud database. Follow every sub-step carefully.

### 2a — Create a free account

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click **Try Free** and sign up with Google or email
3. When asked what you are building, choose **"Learn MongoDB"** and click **Finish**

### 2b — Create a free cluster

1. On the Atlas dashboard, click **"Build a Database"**
2. Choose **M0 — Free forever** (the first option)
3. Select any **Cloud Provider** (AWS is fine) and any **Region** near you
4. Leave the cluster name as `Cluster0` or rename it — does not matter
5. Click **Create Deployment**

### 2c — Create a database user

A pop-up will appear asking you to create a user:

1. Enter a **Username** — for example `nexusadmin`
2. Enter a **Password** — use something you will remember, or click **Autogenerate** and copy it somewhere safe
3. Click **Create Database User**
4. Click **Choose a connection method** to continue

> ⚠️ **Write down your username and password.** You will need them in Step 5.

### 2d — Allow connections from anywhere

1. In the left sidebar, click **Network Access**
2. Click **Add IP Address**
3. Click **Allow Access from Anywhere** — this fills in `0.0.0.0/0`
4. Click **Confirm**

> This step is required. Without it, your backend cannot connect to the database.

### 2e — Get your connection string

1. In the left sidebar, click **Database**
2. Click **Connect** on your cluster
3. Choose **Drivers**
4. Select **Driver: Node.js** and **Version: 5.5 or later**
5. Copy the connection string — it looks like this:
   ```
   mongodb+srv://nexusadmin:<password>@cluster0.ab1cd.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual password (the one from Step 2c)
7. Add the database name `nexus` before the `?`:
   ```
   mongodb+srv://nexusadmin:yourpassword@cluster0.ab1cd.mongodb.net/nexus?retryWrites=true&w=majority
   ```

Keep this string ready — you will paste it into your `.env` file in Step 5.

---

## ☁️ Step 3 — Cloudinary Setup (for image uploads)

Cloudinary is a free image hosting service. You can skip this step for now and come back to it — the app will still work, it just will not support image uploads.

### 3a — Create a free account

1. Go to [cloudinary.com](https://cloudinary.com)
2. Click **Sign Up For Free**
3. Fill in the form and verify your email

### 3b — Find your credentials

1. After logging in, you land on the **Dashboard**
2. You will see three values in the **Product Environment Credentials** section:
   - **Cloud Name** — looks like `dxyz1abc2`
   - **API Key** — a long number like `123456789012345`
   - **API Secret** — a long string of letters and numbers
3. Keep this page open — you will copy these three values into your `.env` file in Step 5

> ⚠️ Never share your API Secret publicly. Do not commit it to GitHub.

---

## 🔧 Step 4 — Backend Setup

Open a terminal (on Windows: search for **Command Prompt** or **PowerShell**; on Mac: search for **Terminal**).

### 4a — Navigate to the backend folder

```bash
# If you just cloned or extracted the project, navigate into it first
cd nexus-social-media

# Then go into the backend folder
cd backend
```

Confirm you are in the right place:

```bash
# You should see server.js and package.json listed
ls        # Mac/Linux
dir       # Windows
```

### 4b — Install dependencies

```bash
npm install
```

This downloads all the packages the backend needs (Express, Mongoose, JWT, etc.) into a `node_modules` folder. It may take 30–60 seconds. You should see something like:

```
added 312 packages in 45s
```

If you see any errors, the most common fix is to make sure Node.js v18+ is installed (check with `node -v`).

---

## 🔑 Step 5 — Environment Variables

The backend reads secret values from a file called `.env`. This file is never committed to GitHub because it contains passwords and keys.

### 5a — Create the .env file

While inside the `backend/` folder, run:

```bash
# Mac/Linux
cp .env.example .env

# Windows Command Prompt
copy .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

### 5b — Open and fill in the .env file

Open `backend/.env` in your code editor. It will look like this:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=paste_your_mongodb_connection_string_here
JWT_SECRET=any_random_string_make_it_long_like_this_one_abc123xyz
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLIENT_URL=*
```

Fill in each value:

**`PORT`**
The port the server runs on. Leave this as `5000` unless something else is already using that port.

**`NODE_ENV`**
Leave as `development` on your computer. Change to `production` when deploying.

**`MONGO_URI`**
Paste the full connection string you copied in Step 2e. For example:
```
MONGO_URI=mongodb+srv://nexusadmin:yourpassword@cluster0.ab1cd.mongodb.net/nexus?retryWrites=true&w=majority
```

**`JWT_SECRET`**
Type any long random string. It is used to sign authentication tokens and should be kept private. For example:
```
JWT_SECRET=mySuperSecretKey2024_pleaseChangeThis_abc123xyz789
```

**`CLOUDINARY_CLOUD_NAME`**, **`CLOUDINARY_API_KEY`**, **`CLOUDINARY_API_SECRET`**
Copy the three values from your Cloudinary dashboard (Step 3b). If you are skipping Cloudinary for now, leave these blank.

**`CLIENT_URL`**
Leave as `*` during development (allows all origins). After deploying the frontend, change this to your Vercel URL.

### 5c — Final .env should look like this

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://nexusadmin:mypassword123@cluster0.ab1cd.mongodb.net/nexus?retryWrites=true&w=majority
JWT_SECRET=mySuperSecretKey2024_pleaseChangeThis_abc123xyz789
CLOUDINARY_CLOUD_NAME=dxyz1abc2
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz123456
CLIENT_URL=*
```

> ⚠️ Make sure the file is named exactly `.env` — not `.env.txt` or `env`. On Windows, Windows Explorer hides extensions by default. Open the file in VS Code to confirm the name.

---

## 🚀 Step 6 — Run the Backend

Make sure your terminal is inside the `backend/` folder, then run:

```bash
npm run dev
```

**Success looks like this:**

```
╔══════════════════════════════════════╗
║  Nexus API running on port 5000      ║
╚══════════════════════════════════════╝

  Open this in browser to confirm:
  → http://localhost:5000/

✓ MongoDB connected: cluster0.ab1cd.mongodb.net
```

**Verify it is working** — open your browser and go to:
```
http://localhost:5000/
```

You should see:
```json
{ "message": "Nexus API is running ✓", "status": "ok" }
```

> 🔴 **If you see an error instead:** Read the troubleshooting section at the bottom of this file.

> ℹ️ Keep this terminal open while using the app. The server stops if you close it.

---

## 🌐 Step 7 — Run the Frontend

The frontend is plain HTML/CSS/JS — there is no build step or install needed.

### Option A — VS Code Live Server (recommended)

1. Open VS Code
2. Install the **Live Server** extension:
   - Click the Extensions icon (square icon in the left sidebar)
   - Search for `Live Server` by Ritwick Dey
   - Click **Install**
3. In VS Code, open the `frontend` folder (**File → Open Folder → select the frontend folder**)
4. Right-click on `index.html` in the file explorer panel
5. Click **"Open with Live Server"**
6. Your browser opens automatically at `http://127.0.0.1:5500`

### Option B — Open the file directly

1. Open your file manager (Windows Explorer / Finder)
2. Navigate to the `frontend` folder
3. Double-click `index.html`
4. It opens in your default browser with a `file://` URL

> ⚠️ Firefox sometimes blocks `fetch()` calls to localhost from `file://` pages. Use **Chrome** or **Edge** if you use this option.

### Option C — npx serve (command line)

Open a **second terminal** (keep the backend terminal from Step 6 open), then:

```bash
cd frontend
npx serve .
```

This starts a local server, usually at `http://localhost:3000`. Open that URL in your browser.

### 7a — Verify the API URL

Open `frontend/js/config.js` and confirm the first line is:

```js
const API_BASE_URL = 'http://localhost:5000';
```

This must match the `PORT` you set in your `.env`. If you changed the port, update this line to match.

### 7b — Test using the Setup Page

Open `frontend/setup.html` in your browser. It has a **"Test connection now"** button that tries to reach the backend and tells you exactly what is wrong if it fails.

### 7c — Register your first account

1. Go to `frontend/pages/register.html`
2. Fill in a username, email, and password
3. Click **Create Account**
4. You will be redirected to the feed

---

## 📡 API Endpoints

All endpoints that require auth need a `Bearer <token>` header, which the frontend sends automatically after login.

### Authentication

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | `{ username, email, password }` | Create new account |
| `POST` | `/api/auth/login` | `{ email, password }` | Login, returns JWT |

### Users

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| `GET` | `/api/users/profile` | ✅ | Get your own profile |
| `PUT` | `/api/users/profile` | ✅ | Update username, bio, or profile image |
| `GET` | `/api/users/search?q=name` | ✅ | Search users by username |
| `GET` | `/api/users/:id` | ✅ | Get any user's public profile |
| `POST` | `/api/users/:id/follow` | ✅ | Follow or unfollow a user (toggles) |

### Posts

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| `POST` | `/api/posts` | ✅ | Create a post (supports image upload) |
| `GET` | `/api/posts?page=1&limit=10` | ✅ | Get paginated feed |
| `GET` | `/api/posts/:id` | ✅ | Get a single post with comments |
| `PUT` | `/api/posts/:id` | ✅ | Edit your own post |
| `DELETE` | `/api/posts/:id` | ✅ | Delete your own post |
| `POST` | `/api/posts/:id/like` | ✅ | Like or unlike a post (toggles) |
| `GET` | `/api/posts/user/:userId` | ✅ | Get all posts by a specific user |

### Comments

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| `POST` | `/api/comments/:postId` | ✅ | Add a comment to a post |
| `DELETE` | `/api/comments/:commentId` | ✅ | Delete your own comment |

---

## 📸 Screenshots

> Replace these placeholders with real screenshots after running the app.

| Page | Preview |
|------|---------|
| **Feed** | ![Feed](https://via.placeholder.com/600x350/1a1a24/6366f1?text=Feed+Page) |
| **Profile** | ![Profile](https://via.placeholder.com/600x350/1a1a24/6366f1?text=Profile+Page) |
| **Create Post** | ![Create](https://via.placeholder.com/600x350/1a1a24/6366f1?text=Create+Post) |
| **Post Detail** | ![Post](https://via.placeholder.com/600x350/1a1a24/6366f1?text=Post+Detail) |
| **Login** | ![Login](https://via.placeholder.com/600x350/1a1a24/6366f1?text=Login+Page) |

---

## 🌍 Deployment

### Deploy the Backend on Render

**Render** is a free cloud platform for Node.js APIs. The free tier is enough for this project.

#### Step 1 — Push your code to GitHub

If you have not already done this:

```bash
# Inside the nexus-social-media folder
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nexus-social-media.git
git push -u origin main
```

#### Step 2 — Create a Render account and new service

1. Go to [render.com](https://render.com) and click **Get Started for Free**
2. Sign up with GitHub (easiest option)
3. On the dashboard, click **New +** → **Web Service**
4. Click **Connect account** to link your GitHub, then select your `nexus-social-media` repo
5. Click **Connect**

#### Step 3 — Configure the service

Fill in these fields:

| Field | Value |
|---|---|
| **Name** | `nexus-api` (or anything you like) |
| **Root Directory** | `backend` |
| **Environment** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | Free |

#### Step 4 — Add environment variables

Scroll down to **Environment Variables** and add each one:

| Key | Value |
|---|---|
| `PORT` | `5000` |
| `NODE_ENV` | `production` |
| `MONGO_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Your secret key |
| `CLOUDINARY_CLOUD_NAME` | From Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | From Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | From Cloudinary dashboard |
| `CLIENT_URL` | Leave blank for now — fill in after deploying the frontend |

#### Step 5 — Deploy

1. Click **Create Web Service**
2. Render will build and start the server — this takes 2–4 minutes
3. Watch the logs at the bottom of the page for `Server running on port 5000`
4. Once done, copy your Render URL — it looks like `https://nexus-api.onrender.com`
5. Open that URL in your browser — you should see `{"message":"Nexus API is running ✓"}`

---

### Deploy the Frontend on Vercel

**Vercel** is a free platform for static sites and frontends.

#### Step 1 — Update the API URL

Before deploying, open `frontend/js/config.js` and change the first line to your Render URL:

```js
const API_BASE_URL = 'https://nexus-api.onrender.com'; // ← your Render URL here
```

Commit and push this change:

```bash
git add frontend/js/config.js
git commit -m "Update API URL to Render deployment"
git push
```

#### Step 2 — Create a Vercel account and import the project

1. Go to [vercel.com](https://vercel.com) and click **Sign Up**
2. Sign up with GitHub (easiest option)
3. Click **Add New Project**
4. Find your `nexus-social-media` repo and click **Import**

#### Step 3 — Configure the project

On the configuration screen:

| Field | Value |
|---|---|
| **Framework Preset** | Other |
| **Root Directory** | `frontend` |
| **Build Command** | *(leave empty)* |
| **Output Directory** | *(leave empty)* |
| **Install Command** | *(leave empty)* |

#### Step 4 — Deploy

1. Click **Deploy**
2. Vercel builds and deploys in about 30 seconds
3. Click **Visit** to open your live site
4. Copy your Vercel URL — it looks like `https://nexus-app.vercel.app`

#### Step 5 — Connect frontend and backend

1. Go back to your **Render** dashboard
2. Open your `nexus-api` service → **Environment** tab
3. Add or update `CLIENT_URL` to your Vercel URL:
   ```
   CLIENT_URL=https://nexus-app.vercel.app
   ```
4. Render will automatically redeploy with the new variable

Your app is now fully live. Register an account and start posting!

> ⚠️ **Note about Render's free tier:** Free services sleep after 15 minutes of inactivity. The first request after sleep can take 30–60 seconds. This is normal on the free plan.

---

## ❓ Common Errors & Fixes

### `Cannot connect to MongoDB` / `MongoServerSelectionError`

**Cause:** The backend cannot reach your database.

**Fixes:**
- Open MongoDB Atlas → **Network Access** → confirm `0.0.0.0/0` is in the list
- Check your `MONGO_URI` for typos — the password must not contain `@` or `#` characters (special characters in passwords must be URL-encoded)
- Make sure you replaced `<password>` in the connection string with your actual password
- Try pasting the URI into [urlcheck.io](https://mxtoolbox.com) to see if it resolves

---

### `JWT malformed` or `Not authorized, token invalid`

**Cause:** The JWT token in localStorage is corrupted or from an old server restart.

**Fixes:**
- Open browser DevTools (F12) → **Application** tab → **Local Storage** → delete all `sm_token` and `sm_user` entries
- Refresh the page and log in again
- Make sure `JWT_SECRET` is set and not empty in your `.env`
- Do not change `JWT_SECRET` after users have registered — all tokens will be invalidated

---

### `Cannot reach the server` / `Failed to fetch`

**Cause:** The frontend cannot connect to the backend.

**Fixes, in order:**
1. Confirm the backend is running — your terminal should show `Server running on port 5000`
2. Open `http://localhost:5000/` in your browser — you should see a JSON response
3. Confirm `API_BASE_URL` in `frontend/js/config.js` matches the port in your `.env`
4. If the port is already in use, change `PORT=5001` in `.env` and update `config.js` to match
5. On Windows, allow Node.js through the Windows Firewall if prompted
6. Use Chrome or Edge instead of Firefox when opening `file://` pages

---

### `CORS error` in browser console

**Cause:** The browser is blocking requests because of a cross-origin mismatch.

**Fixes:**
- In your `.env`, set `CLIENT_URL=*` during development
- After deploying, set `CLIENT_URL` to your exact Vercel URL including `https://`
- Make sure you restarted the server after changing `.env`

---

### `Cloudinary upload failed` / Image not uploading

**Cause:** Missing or wrong Cloudinary credentials.

**Fixes:**
- Double-check `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `.env`
- Log in to Cloudinary and confirm the values on your dashboard
- Make sure you are not accidentally including spaces after the `=` sign in `.env`
- If left blank, the app uses local disk storage — images will not persist after server restart

---

### `Module not found` / `Cannot find module`

**Cause:** Dependencies were not installed.

**Fix:**
```bash
cd backend
npm install
```

---

### `Port 5000 already in use`

**Cause:** Another process is using port 5000 (common on Macs where AirPlay uses 5000).

**Fix:**
1. Open `backend/.env` and change `PORT=5000` to `PORT=5001`
2. Open `frontend/js/config.js` and change `API_BASE_URL` to `http://localhost:5001`
3. Restart the backend

---

### `ENOENT: no such file or directory — uploads/`

**Cause:** The uploads folder does not exist.

**Fix:**
```bash
mkdir backend/uploads
```

---

### Render server taking 60 seconds to respond

**Cause:** Render's free tier spins down inactive services after 15 minutes.

**Fix:** This is expected on the free plan. The first request after inactivity wakes the server — subsequent requests are fast. Upgrade to a paid Render plan to avoid this, or use a cron service to ping the server every 10 minutes.

---

## 🔮 Future Improvements

These features could be added to take the project further:

- [ ] Real-time notifications using **Socket.io**
- [ ] Direct messages between users
- [ ] Hashtags and an Explore / Trending page
- [ ] Email verification on registration
- [ ] Password reset via email link
- [ ] Bookmarks — save posts to read later
- [ ] Stories that expire after 24 hours
- [ ] Dark / light theme toggle
- [ ] Progressive Web App (PWA) for mobile install
- [ ] Rate limiting on API endpoints
- [ ] Unit and integration tests with Jest
- [ ] Admin dashboard to manage users and content

---

## 📄 License

This project is licensed under the [MIT License](LICENSE) — free to use, modify, and distribute.

---

## 🙌 Acknowledgements

- [Express.js](https://expressjs.com) — fast, minimalist web framework
- [Mongoose](https://mongoosejs.com) — elegant MongoDB object modelling
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) — free cloud database
- [Cloudinary](https://cloudinary.com) — image hosting and transformation
- [Render](https://render.com) — free backend hosting
- [Vercel](https://vercel.com) — free frontend hosting
- [ui-avatars.com](https://ui-avatars.com) — generated avatars as fallback

---

> Built with ❤️ as an internship portfolio project. Feel free to fork, improve, and make it your own!
