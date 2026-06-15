<div align="center">

# FoodFeed 🍔

### Discover, Share, and Crave: The Ultimate Short-Form Video Platform for Food Lovers

FoodFeed is a TikTok-style social platform dedicated exclusively to culinary discovery. It connects food enthusiasts with local restaurants, chefs, and creators through engaging, bite-sized video content.

Badges:

* [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
* [![Stars](https://img.shields.io/github/stars/vishal-thakare26/food?style=social)](https://github.com/vishal-thakare26/food)
* [![Forks](https://img.shields.io/github/forks/vishal-thakare26/food?style=social)](https://github.com/vishal-thakare26/food)
* [![React](https://img.shields.io/badge/React-19.2.6-blue.svg)](https://reactjs.org/)
* [![Node.js](https://img.shields.io/badge/Node.js-Backend-green.svg)](https://nodejs.org/)

</div>

## 📸 Preview

![App Screenshot Placeholder](https://via.placeholder.com/800x400?text=FoodFeed+App+Screenshot)
*Demo GIF Placeholder - showing the scrolling video feed*

## 🚀 Quick Start

Get the app running locally in under 30 seconds!

```bash
# 1. Clone the repository
git clone https://github.com/vishal-thakare26/food.git
cd food

# 2. Start the backend (requires MongoDB)
cd backend
npm install
npm run start # Starts on port 3000

# 3. Start the frontend
cd ../frontend
npm install
npm run dev # Starts on port 5173
```

## ✨ Features

| Feature | Description |
| --------- | ----------- |
| **Immersive Video Feed** | Infinite scroll, TikTok-style video feed exclusively for food content. |
| **Dual User Roles** | Separate accounts for standard Users (viewers) and Food Partners (creators). |
| **Engage & Interact** | Like and save your favorite food videos to build a personal collection. |
| **Creator Dashboard** | Food Partners have dedicated profiles to upload and manage video content. |
| **Cloud Media Storage** | Fast and reliable video streaming powered by ImageKit integration. |
| **Secure Authentication** | JWT-based authentication with secure cookie management. |

## 🤔 Why This Project?

* **The Problem:** Generic social media platforms are cluttered. Finding good food recommendations often requires sifting through irrelevant content or reading long, text-heavy reviews.
* **Existing Limitations:** Yelp or Google Maps lack the visual, visceral appeal of seeing the food in motion. TikTok/Instagram are too broad.
* **The Solution:** FoodFeed creates a hyper-focused, visually-driven environment where food is the only star.
* **Benefits to Users:** Users discover their next meal instantly. Food Partners (restaurants/creators) get targeted visibility to a hungry audience.

## 🏗 Architecture

FoodFeed utilizes a modern MERN stack architecture with a clear separation of concerns:

```mermaid
graph TD
    Client[React Frontend] -->|REST API via Axios| Server[Express Backend Node.js]
    Server -->|Mongoose ODM| DB[(MongoDB)]
    Server -->|Upload Media| ImageKit[ImageKit CDN]
    ImageKit -->|Serve Video| Client
```
* **Client:** A React SPA built with Vite handles the UI, routing, and video playback state.
* **Server:** An Express.js RESTful API handles authentication, business logic, and database operations.
* **Database:** MongoDB stores user profiles, video metadata, likes, and saved items.
* **Storage:** ImageKit handles video processing, storage, and fast CDN delivery to the client.

## 🛠 Tech Stack

* **Frontend:** React 19, Vite, React Router DOM, Axios, standard CSS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose
* **Authentication:** JSON Web Tokens (JWT), bcryptjs, Cookie Parser
* **Deployment:** (Currently configured for local development)
* **APIs & Media:** ImageKit API (via `imagekit` SDK), Multer (for form-data handling)

## 📂 Project Structure

```text
food/
├── backend/                  # Express server & API
│   ├── src/
│   │   ├── controllers/      # Route logic (auth, food, etc.)
│   │   ├── db/               # MongoDB connection setup
│   │   ├── middlewares/      # Auth & file upload middlewares
│   │   ├── models/           # Mongoose schemas (User, Food, etc.)
│   │   ├── routes/           # Express routes definitions
│   │   ├── services/         # Business logic & external APIs
│   │   └── app.js            # Express app configuration
│   ├── .env                  # Environment variables
│   └── server.js             # Server entry point
└── frontend/                 # React client
    ├── public/               # Static assets
    └── src/
        ├── assets/           # Images, icons
        ├── components/       # Reusable UI components (ReelFeed, BottomNav)
        ├── pages/            # View components (Home, Saved, Auth, Profile)
        ├── routes/           # React Router configuration
        ├── styles/           # Global and component-specific CSS
        ├── App.jsx           # Root component
        └── main.jsx          # React DOM render entry
```

## ⚙ Installation

1. Ensure you have **Node.js** (v18+) and **MongoDB** installed and running on your system.
2. Clone the repository: `git clone https://github.com/vishal-thakare26/food.git`
3. Install backend dependencies: `cd food/backend && npm install`
4. Install frontend dependencies: `cd ../frontend && npm install`

## 🔑 Environment Variables

Create a `.env` file in the `backend/` directory with the following keys:

| Variable | Description | Example |
| -------- | ----------- | ------- |
| `JWT_SECRET` | Secret key for signing JSON Web Tokens | `your_super_secret_key` |
| `MONGODB_URI` | Connection string for MongoDB | `mongodb://localhost:27017/food` |
| `IMAGEKIT_PUBLIC_KEY`| Public key from your ImageKit dashboard | `public_...` |
| `IMAGEKIT_PRIVATE_KEY`| Private key from your ImageKit dashboard | `private_...` |
| `IMAGEKIT_URL_ENDPOINT`| ImageKit endpoint URL | `https://ik.imagekit.io/your_id` |

## ▶ Running the Project

**Development Mode:**
* Terminal 1 (Backend): `cd backend && node server.js` (Server runs on `http://localhost:3000`)
* Terminal 2 (Frontend): `cd frontend && npm run dev` (Client runs on `http://localhost:5173`)

**Production Build:**
* Build Frontend: `cd frontend && npm run build` (Outputs to `frontend/dist/`)

## 📖 Usage Guide

1. **Sign Up:** Choose to register as a standard User (viewer) or a Food Partner (creator).
2. **Explore:** Navigate to the Home feed to swipe through food videos.
3. **Engage:** Double-tap or click the heart icon to like a video. Click the bookmark icon to save it for later.
4. **Create (Partners Only):** Go to your Profile to upload new food videos, adding a name and description.
5. **Review:** Visit your "Saved" tab to view all your bookmarked recipes and restaurants.

## 🔌 API Reference

### Auth
* `POST /api/auth/register` - Register a new user
* `POST /api/auth/login` - Authenticate a user and set JWT cookie

### Food
* `GET /api/food` - Fetch the food video feed
* `POST /api/food/like` - Toggle like on a food video
* `POST /api/food/save` - Toggle save/bookmark on a food video

### Food Partner
* `POST /api/food-partner/create` - Upload a new food video (Multipart form-data)
* `GET /api/food-partner/:id` - Get a partner's profile and their uploaded videos

## 🗄 Database Design

* **User (`user.model.js`):** Standard viewer accounts.
* **FoodPartner (`foodpartner.model.js`):** Creator accounts with privileges to post.
* **Food (`food.model.js`):** Represents a video post. Contains `name`, `video` (URL), `description`, `likeCount`, `savesCount`, and a reference to the `FoodPartner` who created it.
* **Likes / Saves:** Relational models linking `User` IDs to `Food` IDs to track user engagement.

## 🚀 Deployment

1. **Database:** Host MongoDB on MongoDB Atlas. Update `MONGODB_URI` in production.
2. **Backend:** Deploy the Express server to platforms like Render, Heroku, or Railway. Ensure CORS is updated to match the production frontend URL.
3. **Frontend:** Deploy the React Vite build to Vercel, Netlify, or GitHub Pages. Update API base URLs to point to the production backend.

## 📈 Future Improvements

* Implement infinite scrolling/pagination on the backend to handle large video feeds.
* Add a robust recommendation algorithm based on user likes and saves.
* Include geolocation features to show videos from restaurants near the user.
* Add comment sections for videos.
* Implement a robust search functionality (by restaurant, cuisine, or dish).

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👨💻 Author

**Vishal Thakare**
* GitHub: [@vishal-thakare26](https://github.com/vishal-thakare26)
* *Add your LinkedIn/Portfolio links here*
