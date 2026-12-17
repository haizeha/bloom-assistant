# Bloom Assistant

**Arrangement suggestions from what's actually in stock.**

Bloom Assistant is a web app for small, independent flower shops. Staff log their inventory, and when a customer asks something like *"What can I get for a birthday under $40?"*, the app suggests arrangements built only from flowers the shop has on hand. It uses the oldest stock first so fewer flowers wilt and go to waste.

- **Live site:** [https://bloom-assistant.vercel.app]

---

## Who it's for

Owners and staff of small flower shops without large inventory systems. Staff can use it at the counter to answer customer questions quickly and to see which flowers need to be sold soon.

## Features

**Accounts**
- Email and password sign-up and login (Firebase Authentication)
- Each shop only sees its own data

**Inventory**
- Add flowers with name, color, number of stems, price per stem, and date received
- Photos are added automatically from the Wikipedia API
- Update quantities with +/− or remove a flower
- A **"sell soon"** badge appears after a flower has been in stock for 5 days

**Recommendations**
- Choose an occasion, and matching colors are selected automatically (for example, sympathy selects white and purple)
- Set a budget ($20–$100) and pick colors
- Get up to 3 arrangements made only from in-stock flowers, using older stock first
- Save favorite arrangements, which stay saved after logging out
- **Restock ideas:** if a selected color is running low, the app suggests flowers to order

## Tech stack

| Tool | Purpose |
|---|---|
| [React](https://react.dev) + [Vite](https://vite.dev) | UI and build tool |
| [React Router](https://reactrouter.com) | Page navigation and protected routes |
| [Firebase Authentication](https://firebase.google.com/docs/auth) | Login and sign-up |
| [Cloud Firestore](https://firebase.google.com/docs/firestore) | Stores inventory and saved arrangements, with real-time updates |
| [Wikipedia REST API](https://en.wikipedia.org/api/rest_v1/) | Flower photos (no API key needed) |
| [Vercel](https://vercel.com) | Deployment |

## Project structure

```
src/
  pages/
    Login.jsx            # Log in / sign up form
    Inventory.jsx        # Inventory list + Firestore add/update/delete
    Recommend.jsx        # Recommendation form, results, restock ideas, saved list
  components/
    FlowerForm.jsx       # Form for adding a new flower
    FlowerCard.jsx       # One flower with photo, price, age, and quantity controls
    ArrangementCard.jsx  # One suggested or saved arrangement
  App.jsx                # Auth state, navigation, and routes
  firebase.js            # Firebase setup
  recommend.js           # Recommendation and restock logic
  perenual.js            # Fetches flower photos (now uses the Wikipedia API)
  utils.js               # Date helpers and color list
```

## Data model (Firestore)

```
users/{uid}/flowers/{id}
  name, color, quantity, pricePerStem, arrivedAt, imageUrl

users/{uid}/arrangements/{id}
  name, items, total, occasion, budget, createdAt
```

Security rules allow each user to read and write only their own `users/{uid}` data.

## Run locally

```bash
git clone https://github.com/your-username/bloom-assistant.git
cd bloom-assistant
npm install
npm run dev
```

Then open `http://localhost:5173`. No extra API keys are needed.

## Changes from the original proposal

- **Perenual → Wikipedia API:** Perenual's free tier often returned wrong or missing images, so I switched to Wikipedia for more accurate photos.
- **One Recommend page:** The form, results, and saved arrangements are on one screen, which keeps the counter workflow simple.
- **Restock ideas:** Added to help shops decide what to buy next, not just what to sell.
- **Full-bleed card photos:** Flower photos now fill the left side of each inventory card, based on feedback from my professor.

## Future ideas

- Connect to the Square Inventory API so stock updates automatically
- A freshness dashboard that charts how long flowers have been in stock

## AI use

See [AI_STATEMENT.md].

---

*Built by Haize Ha for HCDE 438, University of Washington.*