"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Music, Search, Play, ArrowRight, X, Edit3 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { LyricsSelectionModal } from "@/components/lyrics-selection-modal";
import { useRouter } from "next/navigation";
import { searchSongs, type Song } from "@/app/actions/searchAction";

interface SelectedSection {
    songId: string;
    startIndex: number;
    endIndex: number;
    lyrics: string[];
}

export default function ManualCreatePage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState<Song[]>([]);
    const [selectedSongs, setSelectedSongs] = useState<Song[]>([]);
    const [selectedSections, setSelectedSections] = useState<SelectedSection[]>(
        []
    );
    const [mashupTitle, setMashupTitle] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [modalSong, setModalSong] = useState<Song | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);
    const searchTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
    const router = useRouter();

    useEffect(() => {
        const handleSearch = async () => {
            if (!searchTerm.trim()) {
                setSearchResults([]);
                setIsSearching(false);
                return;
            }

            setIsSearching(true);
            try {
                const result = await searchSongs(searchTerm);
                if (result.success && result.data) {
                    setSearchResults(result.data);
                } else {
                    console.error(result.error);
                    setSearchResults([]);
                }
            } catch (error) {
                console.error(error);
                setSearchResults([]);
            }
            setIsSearching(false);
        };

        if (searchTimeoutRef.current) {
            clearTimeout(searchTimeoutRef.current);
        }

        searchTimeoutRef.current = setTimeout(handleSearch, 1000);

        return () => {
            if (searchTimeoutRef.current) {
                clearTimeout(searchTimeoutRef.current);
            }
        };
    }, [searchTerm]);

    const addSong = (song: Song) => {
        if (!selectedSongs.find((s) => s.id === song.id)) {
            setSelectedSongs([...selectedSongs, song]);
            setSearchTerm("");
            setShowSuggestions(false);
        }
    };

    const removeSong = (songId: string) => {
        setSelectedSongs(selectedSongs.filter((s) => s.id !== songId));
        setSelectedSections(
            selectedSections.filter((section) => section.songId !== songId)
        );
    };

    const openLyricsModal = (song: Song) => {
        setModalSong(song);
    };

    const handleLyricsSelection = (
        songId: string,
        startIndex: number,
        endIndex: number,
        lyrics: string[]
    ) => {
        const existingIndex = selectedSections.findIndex(
            (section) => section.songId === songId
        );
        const newSection: SelectedSection = {
            songId,
            startIndex,
            endIndex,
            lyrics,
        };

        if (existingIndex >= 0) {
            const updatedSections = [...selectedSections];
            updatedSections[existingIndex] = newSection;
            setSelectedSections(updatedSections);
        } else {
            setSelectedSections([...selectedSections, newSection]);
        }
        setModalSong(null);
    };

    const getTotalSelectedLyrics = () => {
        return selectedSections.reduce(
            (total, section) => total + section.lyrics.length,
            0
        );
    };

    const handleGenerate = () => {
        if (mashupTitle.trim() && selectedSections.length > 0) {
            const mashupData = {
                title: mashupTitle,
                type: "manual",
                songs: selectedSongs.filter((song) =>
                    selectedSections.some(
                        (section) => section.songId === song.id
                    )
                ),
                sections: selectedSections,
            };
            sessionStorage.setItem("currentMashup", JSON.stringify(mashupData));
            router.push("/create/progress");
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                searchRef.current &&
                !searchRef.current.contains(event.target as Node)
            ) {
                setShowSuggestions(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
            {/* Navigation */}
            <nav className="border-b border-gray-200 bg-white/80 backdrop-blur">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-2">
                        <Music className="h-8 w-8 text-blue-600" />
                        <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            MashupMaker
                        </span>
                    </Link>
                    <Link href="/">
                        <Button
                            variant="ghost"
                            className="text-gray-600 hover:text-gray-900"
                        >
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </nav>

            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Manual Mashup Creation
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Search for songs and select continuous sections of
                        lyrics to create your perfect mashup.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Song Search with Autosuggestions */}
                    <div className="lg:col-span-1">
                        <Card className="bg-white border-gray-200 shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-gray-900 flex items-center">
                                    <Search className="mr-2 h-5 w-5" />
                                    Search Songs
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="relative" ref={searchRef}>
                                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                    <Input
                                        placeholder="Search by title, artist, album..."
                                        value={searchTerm}
                                        onChange={(e) => {
                                            setSearchTerm(e.target.value);
                                            setShowSuggestions(
                                                e.target.value.length > 0
                                            );
                                        }}
                                        onFocus={() =>
                                            searchTerm.length > 0 &&
                                            setShowSuggestions(true)
                                        }
                                        className="pl-10 bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                                    />

                                    {/* Autosuggestion Dropdown */}
                                    {showSuggestions && searchTerm && (
                                        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-80 overflow-y-auto">
                                            {isSearching ? (
                                                <div className="p-4 text-center text-gray-500">
                                                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-2"></div>
                                                    Searching...
                                                </div>
                                            ) : searchResults.length > 0 ? (
                                                searchResults.map((song) => (
                                                    <button
                                                        key={song.id}
                                                        onClick={() =>
                                                            addSong(song)
                                                        }
                                                        disabled={selectedSongs.some(
                                                            (s) =>
                                                                s.id === song.id
                                                        )}
                                                        className="w-full p-3 flex items-center space-x-3 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed border-b border-gray-100 last:border-b-0"
                                                    >
                                                        <Image
                                                            src={
                                                                song.cover ||
                                                                "/placeholder.svg"
                                                            }
                                                            alt={`${song.title} cover`}
                                                            width={48}
                                                            height={48}
                                                            className="rounded-lg"
                                                        />
                                                        <div className="flex-1 text-left">
                                                            <h4 className="font-semibold text-gray-900">
                                                                {song.title}
                                                            </h4>
                                                            <p className="text-sm text-gray-600">
                                                                {song.artist} •{" "}
                                                                {song.album}
                                                            </p>
                                                            <Badge
                                                                variant="secondary"
                                                                className="mt-1 bg-gray-100 text-gray-700 text-xs"
                                                            >
                                                                {song.genre}
                                                            </Badge>
                                                        </div>
                                                        <Play className="h-4 w-4 text-gray-400" />
                                                    </button>
                                                ))
                                            ) : (
                                                <div className="p-4 text-center text-gray-500">
                                                    No songs found matching "
                                                    {searchTerm}"
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Selected Songs Summary */}
                                <div className="bg-blue-50 p-3 rounded-lg">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-700">
                                            Selected Songs
                                        </span>
                                        <Badge
                                            variant="outline"
                                            className="border-blue-300 text-blue-700"
                                        >
                                            {selectedSongs.length}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center justify-between text-sm mt-1">
                                        <span className="text-gray-700">
                                            Selected Lyrics
                                        </span>
                                        <Badge
                                            variant="outline"
                                            className="border-purple-300 text-purple-700"
                                        >
                                            {getTotalSelectedLyrics()}
                                        </Badge>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Selected Songs & Lyrics Sections */}
                    <div className="lg:col-span-2">
                        <Card className="bg-white border-gray-200 shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-gray-900 flex items-center justify-between">
                                    <span>Lyrics Section Selection</span>
                                    <Badge
                                        variant="outline"
                                        className="border-blue-300 text-blue-700"
                                    >
                                        {selectedSongs.length} songs
                                    </Badge>
                                </CardTitle>
                                <CardDescription className="text-gray-600">
                                    Click "Select Lyrics" to choose continuous
                                    sections from each song
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {selectedSongs.length === 0 ? (
                                    <div className="text-center py-16 text-gray-500">
                                        <Music className="h-16 w-16 mx-auto mb-4 opacity-30" />
                                        <h3 className="text-lg font-semibold mb-2">
                                            No songs selected yet
                                        </h3>
                                        <p>
                                            Search and add songs above to start
                                            selecting lyric sections for your
                                            mashup.
                                        </p>
                                    </div>
                                ) : (
                                    selectedSongs.map((song) => {
                                        const selectedSection =
                                            selectedSections.find(
                                                (section) =>
                                                    section.songId === song.id
                                            );
                                        return (
                                            <div
                                                key={song.id}
                                                className="border border-gray-200 rounded-lg overflow-hidden"
                                            >
                                                {/* Song Header */}
                                                <div className="bg-gray-50 p-4 flex items-center justify-between">
                                                    <div className="flex items-center space-x-3">
                                                        <Image
                                                            src={
                                                                song.cover ||
                                                                "/placeholder.svg"
                                                            }
                                                            alt={`${song.title} cover`}
                                                            width={48}
                                                            height={48}
                                                            className="rounded-lg"
                                                        />
                                                        <div>
                                                            <h4 className="font-semibold text-gray-900 text-lg">
                                                                {song.title}
                                                            </h4>
                                                            <p className="text-gray-600">
                                                                {song.artist} •{" "}
                                                                {song.album}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center space-x-2">
                                                        {selectedSection && (
                                                            <Badge className="bg-green-100 text-green-800">
                                                                {
                                                                    selectedSection
                                                                        .lyrics
                                                                        .length
                                                                }{" "}
                                                                lines selected
                                                            </Badge>
                                                        )}
                                                        <Button
                                                            size="sm"
                                                            onClick={() =>
                                                                openLyricsModal(
                                                                    song
                                                                )
                                                            }
                                                            className="bg-blue-600 hover:bg-blue-700 text-white"
                                                        >
                                                            <Edit3 className="h-4 w-4 mr-1" />
                                                            Select Lyrics
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            onClick={() =>
                                                                removeSong(
                                                                    song.id
                                                                )
                                                            }
                                                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                                        >
                                                            <X className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </div>

                                                {/* Selected Section Preview */}
                                                {selectedSection && (
                                                    <div className="p-4 bg-blue-50">
                                                        <h5 className="font-semibold text-gray-900 mb-2">
                                                            Selected Section:
                                                        </h5>
                                                        <div className="space-y-1">
                                                            {selectedSection.lyrics.map(
                                                                (
                                                                    lyric,
                                                                    index
                                                                ) => (
                                                                    <p
                                                                        key={
                                                                            index
                                                                        }
                                                                        className="text-gray-700 text-sm"
                                                                    >
                                                                        {lyric}
                                                                    </p>
                                                                )
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Mashup Creation */}
                {getTotalSelectedLyrics() > 0 && (
                    <Card className="mt-8 bg-white border-gray-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-gray-900">
                                Create Your Mashup
                            </CardTitle>
                            <CardDescription className="text-gray-600">
                                Give your mashup a title and start the
                                generation process
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <Input
                                placeholder="Enter mashup title..."
                                value={mashupTitle}
                                onChange={(e) => setMashupTitle(e.target.value)}
                                className="bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                            />

                            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">
                                            Ready to Generate
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            {getTotalSelectedLyrics()} lyrics
                                            from {selectedSections.length}{" "}
                                            sections selected
                                        </p>
                                    </div>
                                    <Button
                                        onClick={handleGenerate}
                                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                                        disabled={!mashupTitle.trim()}
                                    >
                                        <Play className="mr-2 h-4 w-4" />
                                        Generate Mashup
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* Lyrics Selection Modal */}
            {modalSong && (
                <LyricsSelectionModal
                    song={modalSong}
                    onClose={() => setModalSong(null)}
                    onSelect={handleLyricsSelection}
                    existingSelection={selectedSections.find(
                        (section) => section.songId === modalSong.id
                    )}
                />
            )}
        </div>
    );
}
