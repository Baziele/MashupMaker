declare module "genius-lyrics-api" {
    export interface GeniusOptions {
        apiKey: string;
        title?: string;
        artist?: string;
        optimizeQuery?: boolean;
    }

    export interface GeniusSearchResult {
        id?: string;
        title: string;
        artist: string;
        url: string;
        albumArt?: string;
        album?: string;
    }

    export function searchSong(
        query: string,
        options: GeniusOptions
    ): Promise<GeniusSearchResult[]>;
    export function getLyrics(
        url: string,
        options: GeniusOptions
    ): Promise<string | null>;
}
