# Ravi Enterprises (New Kaanch Ghar)

Official web application for **Ravi Enterprises (New Kaanch Ghar)** — architectural glass, plywood, laminates, charcoal louvers, modular kitchens, and interior hardware in Burhar, Shahdol & Anuppur (since 1990).

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Styling & Animation:** Tailwind CSS, Framer Motion, Lucide React
- **Database:** MongoDB with Mongoose
- **Auth & Media:** JWT / `bcryptjs` authentication, QR code generation (`qrcode`), Cloudinary / local upload storage
- **Deployment:** Vercel (`vercel.json`)

## Project Structure

```text
src/
├── app/
│   ├── api/            # REST API routes (auth, store, reviews, media, newsletter, admin, health)
│   ├── collections/    # Curated product collections page
│   ├── contact/        # Showroom contact & inquiry page
│   ├── our-story/      # Heritage & showroom gallery
│   ├── owner/          # Owner dashboard (catalog & media slot management)
│   ├── product/[slug]/ # Dynamic product detail page
│   ├── register/       # Account registration
│   ├── shop/           # Full catalog & filtering
│   ├── sign-in/        # Sign-in page
│   └── styling-guide/  # Interior styling guide
├── components/         # UI, home sections, owner tools, and layout components
├── context/            # Client store state (StoreContext)
├── data/               # Default catalog & carousel rail data
├── lib/                # Database connection, auth, JWT, image & upload helpers
└── models/             # Mongoose schemas (User, StoreConfig, MediaSlot, CustomItem, Review, etc.)
scripts/
└── init-db.mjs         # Initializes MongoDB collections and default store config
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create `.env.local` in the project root with the required variables:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Optional: Cloudinary media storage
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### 3. Initialize the database

```bash
npm run db:init
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run Next.js ESLint checks |
| `npm run db:init` | Initialize MongoDB collections using `.env.local` |
