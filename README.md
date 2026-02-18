# SpotPFP - Download Spotify Album Art

Download high-quality Spotify album art for free. Perfect for profile pictures and social media.

## Features

- 🎵 Download album art from any Spotify track
- 🖼️ High-resolution images (640x640+)
- ⚡ Fast and simple to use
- 📱 Fully responsive design
- 🎨 Clean, modern interface

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, create a `.env.local` file with your Spotify API credentials:

```
SPOTIFY_CLIENT_ID=your_client_id_here
SPOTIFY_CLIENT_SECRET=your_client_secret_here
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Get your Spotify credentials from [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)

Get your Google Analytics ID from [Google Analytics](https://analytics.google.com/) (optional, for production analytics)

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Required Images

Before deploying, create the following images and place them in `/public`:
- See [IMAGES-NEEDED.md](IMAGES-NEEDED.md) for detailed requirements

## Tech Stack

- **Framework:** Next.js 16
- **Language:** JavaScript/React
- **Styling:** Custom CSS
- **API:** Spotify Web API
- **Icons:** React Icons

## Analytics

This project includes Google Analytics (GA4) support for tracking site usage and visitor data:

- Analytics only run in production (not during development)
- Set `NEXT_PUBLIC_GA_ID` in your `.env.local` file with your GA4 Measurement ID
- Track page views, user behavior, and site performance
- Get your GA4 Measurement ID from [Google Analytics](https://analytics.google.com/)

To set up:
1. Create a GA4 property at [Google Analytics](https://analytics.google.com/)
2. Copy your Measurement ID (format: G-XXXXXXXXXX)
3. Add it to your `.env.local` file
4. Deploy to production or set `NODE_ENV=production`

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Don't forget to add your environment variables in Vercel dashboard.

## License

MIT
