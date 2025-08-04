"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X } from "lucide-react";
import Image from "next/image";
import { Song } from "@/app/actions/searchAction";

interface SelectedSection {
    songId: string;
    startIndex: number;
    endIndex: number;
    lyrics: string[];
}

interface LyricsSelectionModalProps {
    song: Song;
    onClose: () => void;
    onSelect: (
        songId: string,
        startIndex: number,
        endIndex: number,
        lyrics: string[]
    ) => void;
    existingSelection?: SelectedSection;
}

export function LyricsSelectionModal({
    song,
    onClose,
    onSelect,
    existingSelection,
}: LyricsSelectionModalProps) {
    const [startIndex, setStartIndex] = useState<number | null>(
        existingSelection?.startIndex ?? null
    );
    const [endIndex, setEndIndex] = useState<number | null>(
        existingSelection?.endIndex ?? null
    );
    const [isSelecting, setIsSelecting] = useState(false);

    const handleLyricClick = (index: number) => {
        if (!isSelecting && startIndex === null) {
            // Start selection
            setStartIndex(index);
            setIsSelecting(true);
        } else if (isSelecting && startIndex !== null) {
            // End selection
            if (index >= startIndex) {
                setEndIndex(index);
                setIsSelecting(false);
            } else {
                // If clicked before start, make it the new start
                setStartIndex(index);
                setEndIndex(null);
            }
        } else {
            // Reset selection
            setStartIndex(index);
            setEndIndex(null);
            setIsSelecting(true);
        }
    };

    const handleConfirm = () => {
        if (startIndex !== null && endIndex !== null) {
            const selectedLyrics = song.lyrics.slice(startIndex, endIndex + 1);
            onSelect(song.id, startIndex, endIndex, selectedLyrics);
        }
    };

    const handleClear = () => {
        setStartIndex(null);
        setEndIndex(null);
        setIsSelecting(false);
    };

    const isLyricSelected = (index: number) => {
        if (startIndex === null || endIndex === null) {
            return startIndex === index;
        }
        return index >= startIndex && index <= endIndex;
    };

    const isLyricInRange = (index: number) => {
        if (startIndex === null) return false;
        if (endIndex === null && isSelecting) {
            return index >= startIndex;
        }
        return (
            startIndex !== null &&
            endIndex !== null &&
            index >= startIndex &&
            index <= endIndex
        );
    };

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleEscape);
        return () => document.removeEventListener("keydown", handleEscape);
    }, [onClose]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="bg-white max-w-2xl w-full max-h-[80vh] overflow-hidden">
                <CardHeader className="border-b border-gray-200">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <Image
                                src={song.cover || "/placeholder.svg"}
                                alt={`${song.title} cover`}
                                width={48}
                                height={48}
                                className="rounded-lg"
                            />
                            <div>
                                <CardTitle className="text-gray-900">
                                    {song.title}
                                </CardTitle>
                                <p className="text-gray-600">
                                    {song.artist} • {song.album}
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700"
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </div>
                </CardHeader>

                <CardContent className="p-0">
                    <div className="p-4 bg-blue-50 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-semibold text-gray-900">
                                    Select Continuous Lyrics
                                </h4>
                                <p className="text-sm text-gray-600">
                                    {startIndex !== null && endIndex !== null
                                        ? `Selected: Lines ${
                                              startIndex + 1
                                          } to ${endIndex + 1} (${
                                              endIndex - startIndex + 1
                                          } lines)`
                                        : startIndex !== null
                                        ? `Start: Line ${
                                              startIndex + 1
                                          } (click another line to finish selection)`
                                        : "Click on a line to start selecting"}
                                </p>
                            </div>
                            <div className="flex space-x-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleClear}
                                >
                                    Clear
                                </Button>
                                <Button
                                    size="sm"
                                    onClick={handleConfirm}
                                    disabled={
                                        startIndex === null || endIndex === null
                                    }
                                    className="bg-blue-600 hover:bg-blue-700 text-white"
                                >
                                    Confirm Selection
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="max-h-96 overflow-y-auto p-4">
                        <div className="space-y-2">
                            {song.lyrics.map((lyric, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleLyricClick(index)}
                                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 border-2 ${
                                        isLyricSelected(index)
                                            ? "bg-blue-100 border-blue-300 text-blue-900"
                                            : isLyricInRange(index)
                                            ? "bg-blue-50 border-blue-200 text-blue-800"
                                            : "bg-gray-50 border-transparent text-gray-700 hover:bg-gray-100 hover:border-gray-200"
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">
                                            {lyric}
                                        </span>
                                        <span className="text-xs text-gray-500 ml-2">
                                            Line {index + 1}
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
