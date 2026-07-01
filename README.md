# Roblox Admin Panel Hub

![App Preview](https://imgix.cosmicjs.com/d14bf090-75a3-11f1-a44c-d7f5892df684-autopilot-photo-1633158829585-23ba8f7c8caf-1782948187665.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A sleek, modern admin panel hub for managing your Roblox game. Manage players, game passes, and admin commands all in one beautiful dashboard powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🎮 **Player Management** — View player profiles, ranks, coins, ban status, and join dates
- 🛍️ **Game Pass Catalog** — Browse all game passes with pricing, types, and descriptions
- ⚡ **Admin Command Reference** — Searchable command library organized by category and required rank
- 📊 **Dashboard Overview** — Quick stats and highlights on the homepage
- 🎨 **Modern Responsive UI** — Gaming-themed dark design that works on any device
- 🔒 **Server-side data fetching** — Secure Cosmic integration with strict TypeScript

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a45a117bc97f04ea218701c&clone_repository=6a45a1f5bc97f04ea218704e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "make a rolbox admian pannel hub for me and seend me the script whne ur done"

### Code Generation Prompt

> make a rolbox admian pannel hub for me and seend me the script whne ur done

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- Node.js 18+ or [Bun](https://bun.sh)
- A Cosmic account with a bucket containing `players`, `game-passes`, and `admin-commands` object types

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd roblox-admin-hub

# Install dependencies
bun install

# Set up environment variables
# Create a .env.local file with your Cosmic credentials

# Run the development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all players with depth for connected objects
const { objects: players } = await cosmic.objects
  .find({ type: 'players' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single game pass by slug
const { object: pass } = await cosmic.objects
  .findOne({ type: 'game-passes', slug: 'vip-pass' })
  .depth(1)
```

## Cosmic CMS Integration

This app reads three object types from your Cosmic bucket:

- **players** — username, roblox_user_id, avatar, rank, banned, ban_reason, coins, join_date
- **game-passes** — name, description, icon, price_robux, pass_type, active
- **admin-commands** — command_name, syntax, description, required_rank, category

All data is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs). Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Add the same environment variables
4. Deploy

<!-- README_END -->