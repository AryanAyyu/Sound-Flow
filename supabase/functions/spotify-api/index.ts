import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const SPOTIFY_CLIENT_ID = '5e05d810221b47428932aa1fb17c99db'
    const SPOTIFY_CLIENT_SECRET = Deno.env.get('SPOTIFY_CLIENT_SECRET')

    if (!SPOTIFY_CLIENT_SECRET) {
      throw new Error('Spotify client secret not configured')
    }

    const { action, query, limit = 20, offset = 0 } = await req.json()

    // Get access token
    const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Basic ${btoa(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`)}`
      },
      body: `grant_type=client_credentials`
    })

    if (!tokenResponse.ok) {
      throw new Error('Failed to get Spotify access token')
    }

    const tokenData = await tokenResponse.json()
    const accessToken = tokenData.access_token

    let spotifyResponse

    switch (action) {
      case 'search':
        spotifyResponse = await fetch(
          `https://api.spotify.com/v1/search?${new URLSearchParams({
            q: query,
            type: 'track',
            limit: limit.toString(),
            offset: offset.toString(),
            market: 'US'
          })}`,
          {
            headers: {
              'Authorization': `Bearer ${accessToken}`
            }
          }
        )
        break

      case 'featured-playlists':
        spotifyResponse = await fetch(
          `https://api.spotify.com/v1/browse/featured-playlists?limit=6`,
          {
            headers: {
              'Authorization': `Bearer ${accessToken}`
            }
          }
        )
        break

      case 'new-releases':
        spotifyResponse = await fetch(
          `https://api.spotify.com/v1/browse/new-releases?limit=20`,
          {
            headers: {
              'Authorization': `Bearer ${accessToken}`
            }
          }
        )
        break

      case 'playlist-tracks':
        spotifyResponse = await fetch(
          `https://api.spotify.com/v1/playlists/${query}/tracks?limit=20`,
          {
            headers: {
              'Authorization': `Bearer ${accessToken}`
            }
          }
        )
        break

      case 'album-tracks':
        spotifyResponse = await fetch(
          `https://api.spotify.com/v1/albums/${query}/tracks?limit=1`,
          {
            headers: {
              'Authorization': `Bearer ${accessToken}`
            }
          }
        )
        break

      default:
        throw new Error('Invalid action')
    }

    if (!spotifyResponse.ok) {
      throw new Error(`Spotify API error: ${spotifyResponse.statusText}`)
    }

    const data = await spotifyResponse.json()

    return new Response(
      JSON.stringify(data),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      },
    )
  }
})