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
import {
    Music,
    Search,
    Sparkles,
    Heart,
    Zap,
    Sun,
    Moon,
    Coffee,
    Headphones,
    ArrowRight,
    Play,
    X,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { searchSongs, type Song } from "@/app/actions/searchAction";

// Mood options remain unchanged
const moods = [
    {
        id: "energetic",
        name: "Energetic",
        icon: Zap,
        color: "text-yellow-600",
        bgColor: "bg-yellow-100",
        borderColor: "border-yellow-300",
        description: "High-energy, upbeat vibes",
    },
    {
        id: "romantic",
        name: "Romantic",
        icon: Heart,
        color: "text-pink-600",
        bgColor: "bg-pink-100",
        borderColor: "border-pink-300",
        description: "Love songs and emotional ballads",
    },
    {
        id: "chill",
        name: "Chill",
        icon: Coffee,
        color: "text-blue-600",
        bgColor: "bg-blue-100",
        borderColor: "border-blue-300",
        description: "Relaxed, laid-back atmosphere",
    },
    {
        id: "party",
        name: "Party",
        icon: Headphones,
        color: "text-purple-600",
        bgColor: "bg-purple-100",
        borderColor: "border-purple-300",
        description: "Dance floor ready hits",
    },
    {
        id: "summer",
        name: "Summer",
        icon: Sun,
        color: "text-orange-600",
        bgColor: "bg-orange-100",
        borderColor: "border-orange-300",
        description: "Sunny, feel-good tracks",
    },
    {
        id: "nighttime",
        name: "Nighttime",
        icon: Moon,
        color: "text-indigo-600",
        bgColor: "bg-indigo-100",
        borderColor: "border-indigo-300",
        description: "Late night, moody vibes",
    },
];

export default function AutoCreatePage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState<Song[]>([]);
    const [selectedSongs, setSelectedSongs] = useState<Song[]>([]);
    const [selectedMood, setSelectedMood] = useState<string>("");
    const [mashupTitle, setMashupTitle] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);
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
    };

    const handleGenerate = () => {
        if (mashupTitle.trim() && selectedSongs.length >= 2 && selectedMood) {
            const mashupData = {
                title: mashupTitle,
                type: "auto",
                songs: selectedSongs,
                mood: selectedMood,
            };
            sessionStorage.setItem("currentMashup", JSON.stringify(mashupData));
            router.push("/create/progress");
        }
    };

    const selectedMoodData = moods.find((mood) => mood.id === selectedMood);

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
                        AI-Powered Mashup Creation
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Select songs with smart suggestions, choose a mood, and
                        let AI create the perfect mashup for you.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Song Selection with Autosuggestions */}
                    <div>
                        <Card className="bg-white border-gray-200 shadow-sm mb-6">
                            <CardHeader>
                                <CardTitle className="text-gray-900 flex items-center justify-between">
                                    <div className="flex items-center">
                                        <Search className="mr-2 h-5 w-5" />
                                        Select Songs
                                    </div>
                                    <Badge
                                        variant="outline"
                                        className="border-blue-300 text-blue-700"
                                    >
                                        {selectedSongs.length} selected
                                    </Badge>
                                </CardTitle>
                                <CardDescription className="text-gray-600">
                                    Choose 2-6 songs for your AI-generated
                                    mashup
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="relative" ref={searchRef}>
                                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                    <Input
                                        placeholder="Search songs with smart suggestions..."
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
                                            {searchResults.length > 0 ? (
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

                                {/* Selected Songs Display */}
                                {selectedSongs.length > 0 && (
                                    <div className="space-y-2">
                                        <h4 className="font-semibold text-gray-900 text-sm">
                                            Selected Songs:
                                        </h4>
                                        {selectedSongs.map((song) => (
                                            <div
                                                key={song.id}
                                                className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg"
                                            >
                                                <Image
                                                    src={
                                                        song.cover ||
                                                        "/placeholder.svg"
                                                    }
                                                    alt={`${song.title} cover`}
                                                    width={32}
                                                    height={32}
                                                    className="rounded"
                                                />
                                                <div className="flex-1">
                                                    <h5 className="font-medium text-gray-900 text-sm">
                                                        {song.title}
                                                    </h5>
                                                    <p className="text-xs text-gray-600">
                                                        {song.artist}
                                                    </p>
                                                </div>
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        removeSong(song.id)
                                                    }
                                                    className="text-red-500 hover:text-red-700 hover:bg-red-50 h-6 w-6 p-0"
                                                >
                                                    <X className="h-3 w-3" />
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Mood Selection */}
                    <div>
                        <Card className="bg-white border-gray-200 shadow-sm mb-6">
                            <CardHeader>
                                <CardTitle className="text-gray-900 flex items-center">
                                    <Sparkles className="mr-2 h-5 w-5" />
                                    Choose Mood
                                </CardTitle>
                                <CardDescription className="text-gray-600">
                                    Select the mood that matches your desired
                                    mashup vibe
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-3">
                                    {moods.map((mood) => {
                                        const IconComponent = mood.icon;
                                        const isSelected =
                                            selectedMood === mood.id;

                                        return (
                                            <button
                                                key={mood.id}
                                                onClick={() =>
                                                    setSelectedMood(mood.id)
                                                }
                                                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                                                    isSelected
                                                        ? `${mood.borderColor} ${mood.bgColor} shadow-sm`
                                                        : "border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100"
                                                }`}
                                            >
                                                <div className="flex items-center space-x-3 mb-2">
                                                    <IconComponent
                                                        className={`h-6 w-6 ${
                                                            isSelected
                                                                ? mood.color
                                                                : "text-gray-500"
                                                        }`}
                                                    />
                                                    <span
                                                        className={`font-semibold ${
                                                            isSelected
                                                                ? "text-gray-900"
                                                                : "text-gray-700"
                                                        }`}
                                                    >
                                                        {mood.name}
                                                    </span>
                                                </div>
                                                <p
                                                    className={`text-sm ${
                                                        isSelected
                                                            ? "text-gray-700"
                                                            : "text-gray-500"
                                                    }`}
                                                >
                                                    {mood.description}
                                                </p>
                                            </button>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Generation Section */}
                {selectedSongs.length >= 2 && selectedMood && (
                    <Card className="bg-white border-gray-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-gray-900 flex items-center">
                                <Sparkles className="mr-2 h-5 w-5" />
                                Generate Your AI Mashup
                            </CardTitle>
                            <CardDescription className="text-gray-600">
                                Ready to create your mood-based mashup
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <Input
                                placeholder="Enter mashup title (optional)..."
                                value={mashupTitle}
                                onChange={(e) => setMashupTitle(e.target.value)}
                                className="bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                            />

                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-gray-200">
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-1">
                                        Your Selection
                                    </h4>
                                    <p className="text-gray-600 text-sm">
                                        {selectedSongs.length} songs •{" "}
                                        {selectedMoodData?.name} mood
                                    </p>
                                </div>
                                {selectedMoodData && (
                                    <div
                                        className={`p-3 rounded-full ${selectedMoodData.bgColor}`}
                                    >
                                        <selectedMoodData.icon
                                            className={`h-6 w-6 ${selectedMoodData.color}`}
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="text-center">
                                <Button
                                    onClick={handleGenerate}
                                    disabled={!mashupTitle.trim()}
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg px-8 py-6"
                                >
                                    <Sparkles className="mr-2 h-5 w-5" />
                                    Generate AI Mashup
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Instructions */}
                {selectedSongs.length < 2 && (
                    <Card className="bg-white border-gray-200 shadow-sm">
                        <CardContent className="text-center py-16">
                            <Sparkles className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                Ready to Create?
                            </h3>
                            <p className="text-gray-600 mb-6">
                                Select at least 2 songs and choose a mood to get
                                started with AI-powered mashup creation.
                            </p>
                            <div className="flex justify-center space-x-8 text-sm">
                                <div className="flex items-center">
                                    <div
                                        className={`w-3 h-3 rounded-full mr-2 ${
                                            selectedSongs.length >= 2
                                                ? "bg-green-500"
                                                : "bg-gray-300"
                                        }`}
                                    ></div>
                                    <span
                                        className={
                                            selectedSongs.length >= 2
                                                ? "text-green-700"
                                                : "text-gray-500"
                                        }
                                    >
                                        Select 2+ songs
                                    </span>
                                </div>
                                <div className="flex items-center">
                                    <div
                                        className={`w-3 h-3 rounded-full mr-2 ${
                                            selectedMood
                                                ? "bg-green-500"
                                                : "bg-gray-300"
                                        }`}
                                    ></div>
                                    <span
                                        className={
                                            selectedMood
                                                ? "text-green-700"
                                                : "text-gray-500"
                                        }
                                    >
                                        Choose a mood
                                    </span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
