# React CRUD Assignment (JSON Server + Responsive UI)

This project is built for the product management assignment and includes:

- Product listing page with search, category filter, sort, pagination
- Product card actions for edit and delete
- Admin dashboard with add, edit, and delete functionality
- JSON Server integration (`db.json`) for all CRUD operations
- Responsive layout for mobile, tablet, and desktop

## Tech Stack

- React (Hooks)
- Vite
- JSON Server
- CSS

## API Endpoints

JSON Server runs on `http://localhost:3001`.

- `GET /products`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`

## Setup and Run

1. Install dependencies:
   - `npm install`
2. Start JSON Server:
   - `npm run server`
3. In another terminal, start React app:
   - `npm run dev`
4. Open the app URL shown in terminal (usually `http://localhost:5173`)

## Project Structure

- `src/App.jsx` - Main app state and page logic
- `src/components/` - Reusable UI components
- `src/services/productApi.js` - JSON Server API calls
- `db.json` - Product database
