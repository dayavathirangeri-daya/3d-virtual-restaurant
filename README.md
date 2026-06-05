# 🍛 Elite Flavors — 3D Virtual Restaurant Website

A premium restaurant website built with React, Vite, TailwindCSS, Framer Motion, and Node.js/Express backend.

---

## 📁 FOLDER STRUCTURE

```
elite-flavors/
├── backend/
│   ├── data/
│   │   ├── reservations.json        ← Stores table bookings
│   │   └── contacts.json            ← Stores contact messages
│   ├── server.js                    ← Express API server
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/                  ← ⚠️ ADD YOUR IMAGES HERE
    │   │   ├── food1.jpeg  → food30.jpeg   (30 food images)
    │   │   ├── dish1.jpeg  → dish3.jpeg    (3 featured dish images)
    │   │   ├── gallery1.jpeg → gallery8.jpeg (8 gallery images)
    │   │   └── chef.jpeg                  (1 chef image)
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Hero.jsx
    │   │   ├── About.jsx
    │   │   ├── Stats.jsx
    │   │   ├── Featured.jsx
    │   │   ├── Chef.jsx
    │   │   ├── Menu.jsx
    │   │   ├── Offers.jsx
    │   │   ├── Gallery.jsx
    │   │   ├── Reservation.jsx
    │   │   ├── Testimonials.jsx
    │   │   ├── Contact.jsx
    │   │   ├── MapSection.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Loader.jsx
    │   │   ├── ScrollProgress.jsx
    │   │   ├── ParticlesBackground.jsx
    │   │   ├── FloatingButton.jsx
    │   │   ├── BackToTop.jsx
    │   │   ├── WhatsApp.jsx
    │   │   ├── ThemeToggle.jsx
    │   │   └── Scene.jsx
    │   ├── pages/
    │   │   └── Admin.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

---

## ⚙️ INSTALLATION STEPS

### Prerequisites
- Node.js v18+ installed → https://nodejs.org
- npm or yarn

---

### STEP 1 — Clone / Download the project

Place the `elite-flavors` folder anywhere on your computer.

---

### STEP 2 — Setup Backend

```bash
cd elite-flavors/backend
npm install
```

Start the backend server:
```bash
npm run dev
```
✅ Backend runs on: **http://localhost:5000**

---

### STEP 3 — Setup Frontend

Open a **new terminal** tab/window:

```bash
cd elite-flavors/frontend
npm install
```

Start the frontend:
```bash
npm run dev
```
✅ Frontend runs on: **http://localhost:5173**

---

### STEP 4 — Add Your Images ⚠️ IMPORTANT

The website uses real food images. Place your images in:
```
frontend/src/assets/
```

Required images:
| File Name | Count | Description |
|-----------|-------|-------------|
| food1.jpeg — food30.jpeg | 30 | Menu items (biryani, fried rice, starters etc) |
| dish1.jpeg — dish3.jpeg | 3 | Featured dishes section |
| gallery1.jpeg — gallery8.jpeg | 8 | Gallery section |
| chef.jpeg | 1 | Chef section photo |

> If you don't have images yet, the website uses emoji placeholders so it still works perfectly!

---

## 🌐 PAGES

| URL | Description |
|-----|-------------|
| `http://localhost:5173/` | Main restaurant website |
| `http://localhost:5173/admin` | Admin dashboard (view/delete bookings) |

---

## 🔧 API ENDPOINTS

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/reservations` | Save a table booking |
| GET | `/api/reservations` | Get all bookings |
| DELETE | `/api/reservations/:id` | Delete a booking |
| POST | `/api/contacts` | Save contact message |
| GET | `/api/contacts` | Get all messages |
| DELETE | `/api/contacts/:id` | Delete a message |

---

## 🎨 FEATURES

- ✅ Animated loader (Elite Flavors pulsing logo)
- ✅ Sticky navbar with mobile hamburger menu
- ✅ Hero section with floating food animations
- ✅ About section with award cards
- ✅ Stats counter (10K+ customers, 50+ dishes etc)
- ✅ Featured dishes section
- ✅ Master Chef section
- ✅ Full menu with 30 items + category filter
- ✅ Special offers with promo codes
- ✅ Gallery with lightbox
- ✅ Table reservation form → saves to backend
- ✅ Customer testimonials (6 reviews)
- ✅ Contact form → saves to backend
- ✅ Google Maps embed (Hyderabad)
- ✅ Footer with social icons
- ✅ Scroll progress bar at top
- ✅ Particles background glow effect
- ✅ Floating 🍽️ button (links to reservation)
- ✅ Back to top button
- ✅ WhatsApp chat button
- ✅ Dark/Light theme toggle
- ✅ Admin dashboard (view + delete bookings & messages)

---

## 🛠️ TECH STACK

**Frontend:**
- React 18 + Vite
- TailwindCSS
- Framer Motion (animations)
- React Router DOM
- Axios
- React Hot Toast

**Backend:**
- Node.js
- Express.js
- File-based storage (JSON files — no database needed!)
