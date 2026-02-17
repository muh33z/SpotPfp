import { NextResponse } from 'next/server'

export async function POST(request) {
    try {
        const { trackUrl } = await request.json()

        // Validate the Spotify URL
        if (!trackUrl) {
            return NextResponse.json(
                { error: 'Track URL is required' },
                { status: 400 }
            )
        }

        // Extract track ID from Spotify URL
        const trackId = extractTrackId(trackUrl)
        if (!trackId) {
            return NextResponse.json(
                { error: 'Invalid Spotify track URL' },
                { status: 400 }
            )
        }

        // Get Spotify access token
        const accessToken = await getSpotifyAccessToken()
        if (!accessToken) {
            return NextResponse.json(
                { error: 'Failed to authenticate with Spotify' },
                { status: 500 }
            )
        }

        // Fetch track data from Spotify
        const trackData = await fetchTrackData(trackId, accessToken)
        if (!trackData) {
            return NextResponse.json(
                { error: 'Track not found' },
                { status: 404 }
            )
        }

        // Extract album art and metadata
        const albumArt = trackData.album.images[0]?.url // Highest resolution
        const albumArtMedium = trackData.album.images[1]?.url
        const albumArtSmall = trackData.album.images[2]?.url

        return NextResponse.json({
            success: true,
            data: {
                trackName: trackData.name,
                artistName: trackData.artists.map(artist => artist.name).join(', '),
                albumName: trackData.album.name,
                albumArt: {
                    large: albumArt,
                    medium: albumArtMedium,
                    small: albumArtSmall,
                },
                releaseDate: trackData.album.release_date,
            }
        })

    } catch (error) {
        console.error('Spotify API Error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

// Extract track ID from various Spotify URL formats
function extractTrackId(url) {
    try {
        // Handle different URL formats:
        // https://open.spotify.com/track/XXXXX
        // https://open.spotify.com/track/XXXXX?si=...
        // spotify:track:XXXXX
        
        const patterns = [
            /spotify\.com\/track\/([a-zA-Z0-9]+)/,
            /spotify:track:([a-zA-Z0-9]+)/
        ]

        for (const pattern of patterns) {
            const match = url.match(pattern)
            if (match) {
                return match[1]
            }
        }

        return null
    } catch (error) {
        return null
    }
}

// Get Spotify access token using Client Credentials flow
async function getSpotifyAccessToken() {
    try {
        const clientId = process.env.SPOTIFY_CLIENT_ID
        const clientSecret = process.env.SPOTIFY_CLIENT_SECRET

        if (!clientId || !clientSecret) {
            console.error('Missing Spotify credentials')
            return null
        }

        const response = await fetch('https://accounts.spotify.com/api/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': 'Basic ' + Buffer.from(clientId + ':' + clientSecret).toString('base64')
            },
            body: 'grant_type=client_credentials'
        })

        if (!response.ok) {
            console.error('Failed to get access token:', response.statusText)
            return null
        }

        const data = await response.json()
        return data.access_token

    } catch (error) {
        console.error('Error getting access token:', error)
        return null
    }
}

// Fetch track data from Spotify API
async function fetchTrackData(trackId, accessToken) {
    try {
        const response = await fetch(`https://api.spotify.com/v1/tracks/${trackId}`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        })

        if (!response.ok) {
            console.error('Failed to fetch track data:', response.statusText)
            return null
        }

        return await response.json()

    } catch (error) {
        console.error('Error fetching track data:', error)
        return null
    }
}
