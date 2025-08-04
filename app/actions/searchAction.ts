"use server";

import { searchGenius } from "./geniusAction";

// Generic song interfaces that are platform-agnostic
export interface Song {
    id: string;
    title: string;
    artist: string;
    album: string;
    genre: string;
    cover: string;
    lyrics: string[];
}

export interface SearchResult {
    success: boolean;
    error: string | null;
    data: Song[] | null;
}

export async function searchSongs(query: string): Promise<SearchResult> {
    // Delegate to Genius implementation
    return searchGenius(query);
}
