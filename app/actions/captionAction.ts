import { google } from "googleapis";

export interface CaptionData {
    id: string;
    snippet: {
        videoId: string;
        language: string;
        name: string;
        trackKind: "standard" | "ASR"; // standard = manual, ASR = auto-generated
        isDraft: boolean;
    };
}

export interface ParsedCaption {
    start: number; // start time in seconds
    end: number; // end time in seconds
    text: string; // the caption text
}

export interface CaptionResult {
    success: boolean;
    error: string | null;
    tracks: CaptionData[] | null;
}

export interface CaptionContentResult {
    success: boolean;
    error: string | null;
    captions: ParsedCaption[] | null;
}

// Get available caption tracks for a video
export async function getVideoCaptions(
    videoId: string
): Promise<CaptionResult> {
    if (!videoId || typeof videoId !== "string") {
        return {
            success: false,
            error: "Video ID is required",
            tracks: null,
        };
    }

    const API_KEY = process.env.YOUTUBE_API_KEY;
    if (!API_KEY) {
        return {
            success: false,
            error: "YouTube API key is not configured",
            tracks: null,
        };
    }

    const youtube = google.youtube({
        version: "v3",
        auth: API_KEY,
    });

    try {
        const response = await youtube.captions.list({
            part: ["snippet"],
            videoId: videoId,
        });

        const tracks = response.data.items as CaptionData[];

        return {
            success: true,
            error: null,
            tracks: tracks || [],
        };
    } catch (error) {
        console.error("YouTube Captions API Error:", error);

        return {
            success: false,
            error: "Failed to fetch caption tracks. Video may not have captions available.",
            tracks: null,
        };
    }
}

// Download and parse actual caption content
export async function downloadCaptions(
    captionId: string
): Promise<CaptionContentResult> {
    const API_KEY = process.env.YOUTUBE_API_KEY;
    if (!API_KEY) {
        return {
            success: false,
            error: "YouTube API key is not configured",
            captions: null,
        };
    }

    const youtube = google.youtube({
        version: "v3",
        auth: API_KEY,
    });

    try {
        const response = await youtube.captions.download({
            id: captionId,
            tfmt: "srt", // Request SRT format for easy parsing
        });

        // Parse SRT format
        const srtContent = response.data as string;
        const parsedCaptions = parseSRT(srtContent);

        return {
            success: true,
            error: null,
            captions: parsedCaptions,
        };
    } catch (error) {
        console.error("Caption Download Error:", error);

        return {
            success: false,
            error: "Failed to download caption content.",
            captions: null,
        };
    }
}

// Helper function to parse SRT format
function parseSRT(srtContent: string): ParsedCaption[] {
    const captions: ParsedCaption[] = [];
    const blocks = srtContent.trim().split("\n\n");

    for (const block of blocks) {
        const lines = block.split("\n");
        if (lines.length >= 3) {
            const timeMatch = lines[1].match(
                /(\d{2}):(\d{2}):(\d{2}),(\d{3}) --> (\d{2}):(\d{2}):(\d{2}),(\d{3})/
            );

            if (timeMatch) {
                const startTime = parseTime(
                    timeMatch[1],
                    timeMatch[2],
                    timeMatch[3],
                    timeMatch[4]
                );
                const endTime = parseTime(
                    timeMatch[5],
                    timeMatch[6],
                    timeMatch[7],
                    timeMatch[8]
                );
                const text = lines
                    .slice(2)
                    .join(" ")
                    .replace(/<[^>]*>/g, ""); // Remove HTML tags

                captions.push({
                    start: startTime,
                    end: endTime,
                    text: text.trim(),
                });
            }
        }
    }

    return captions;
}

function parseTime(
    hours: string,
    minutes: string,
    seconds: string,
    milliseconds: string
): number {
    return (
        parseInt(hours) * 3600 +
        parseInt(minutes) * 60 +
        parseInt(seconds) +
        parseInt(milliseconds) / 1000
    );
}
