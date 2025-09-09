# 🎵 SoundFlow

A modern, **TypeScript-first music web app** powered by the Spotify Web API.  
With SoundFlow, you can search for music, play previews, and build personalized playlists — all while syncing with **Spotify** and storing user data securely in **Supabase**.

---

## ✨ Features

- 🔍 **Search** tracks, artists, albums, and playlists via Spotify  
- ▶️ **Play 30s previews** with a sleek mini-player  
- 🎶 **Create & manage playlists** (synced with Spotify + mirrored in Supabase)  
- ❤️ **Save / Unsave tracks** using Supabase  
- 👤 **User profile** with Spotify + Supabase metadata  
- 🌙 **Dark mode** & fully responsive UI  
- 🔐 **Secure authentication** with OAuth 2.0 + PKCE  
- 🛡️ **Type-safe** with full TypeScript support  

---

## 🧱 Tech Stack

**Frontend:** [Next.js](https://nextjs.org/) (TypeScript, Tailwind CSS)  
**Backend:** Node.js + Express  
**Database:** [Supabase](https://supabase.com/) (Postgres)  
**Auth:** Spotify OAuth 2.0 (PKCE flow)  
**Deployment:**  
- Vercel → Frontend  
- Render / Heroku → Backend  
- Supabase Cloud → Database  

---

## 🚀 Getting Started

### Prerequisites
- [Spotify Developer Account](https://developer.spotify.com/dashboard/)  
- [Supabase Project](https://supabase.com/)  
- Node.js v18+ and npm/yarn  

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/soundflow.git
cd soundflow

# Install dependencies
npm install
