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
```

Get your credentials from [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)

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

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Don't forget to add your environment variables in Vercel dashboard.

## License

MIT
