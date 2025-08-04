"use server";

import { SearchResult, Song } from "./searchAction";
import { getLyrics, searchSong } from "genius-lyrics-api";

interface GeniusSearchResult {
    title: string;
    artist: string;
    id?: string;
    url: string;
    albumArt?: string;
    album?: string;
}

const options = {
    apiKey: process.env.GENIUS_ACCESS_TOKEN || "",
    optimizeQuery: true,
};

export async function searchGenius(query: string): Promise<SearchResult> {
    if (!process.env.GENIUS_ACCESS_TOKEN) {
        return {
            success: false,
            error: "Genius API token is not configured",
            data: null,
        };
    }

    try {
        // Search for songs using the library
        const searchResults: GeniusSearchResult[] = await searchSong(
            query,
            options
        );

        if (!searchResults || searchResults.length === 0) {
            return {
                success: true,
                error: null,
                data: [],
            };
        }

        // Process each song and fetch its lyrics
        const songs = await Promise.all(
            searchResults.map(async (result: GeniusSearchResult) => {
                try {
                    // Fetch lyrics using the library
                    const lyricsText = await getLyrics(result.url, options);

                    if (!lyricsText) {
                        console.error(
                            `No lyrics found for song ${result.title}`
                        );
                        return null;
                    }

                    // Split lyrics into lines and clean them up
                    const lyrics = lyricsText
                        .split("\n")
                        .map((line: string) => line.trim())
                        .filter((line: string) => line.length > 0);

                    const song: Song = {
                        id:
                            result.id?.toString() ||
                            Math.random().toString(36).substr(2, 9),
                        title: result.title,
                        artist: result.artist,
                        album: result.album || "Unknown Album",
                        genre: "Music", // Genius API doesn't provide genre information
                        cover: result.albumArt || "/placeholder.svg",
                        lyrics: lyrics,
                    };

                    return song;
                } catch (error) {
                    console.error(
                        `Failed to fetch lyrics for song ${result.title}:`,
                        error
                    );
                    return null;
                }
            })
        );

        // Filter out any null results from failed lyrics fetches
        const validSongs = songs.filter(
            (song: Song | null): song is Song => song !== null
        );

        return {
            success: true,
            error: null,
            data: validSongs,
        };
    } catch (error) {
        console.error("Genius API Error:", error);
        return {
            success: false,
            error:
                error instanceof Error
                    ? error.message
                    : "Failed to fetch from Genius API",
            data: null,
        };
    }
}
