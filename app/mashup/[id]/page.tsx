"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Music,
  Play,
  Pause,
  Download,
  Share2,
  Heart,
  SkipBack,
  SkipForward,
  Volume2,
  Repeat,
  Shuffle,
} from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"

interface MashupVersion {
  id: string
  title: string
  duration: string
  isMain: boolean
}

export default function MashupPlayerPage() {
  const [mashupData, setMashupData] = useState<any>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(180) // 3 minutes default
  const [volume, setVolume] = useState(75)
  const [currentVersion, setCurrentVersion] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const params = useParams()
  const router = useRouter()

  // Mock versions - in real app, these would come from the generation process
  const versions: MashupVersion[] = [
    { id: "main", title: "Main Version", duration: "3:24", isMain: true },
    { id: "extended", title: "Extended Mix", duration: "4:12", isMain: false },
    { id: "radio", title: "Radio Edit", duration: "2:58", isMain: false },
  ]

  useEffect(() => {
    // Get mashup data from sessionStorage
    const storedData = sessionStorage.getItem("currentMashup")
    if (!storedData) {
      router.push("/")
      return
    }

    const data = JSON.parse(storedData)
    setMashupData(data)
  }, [router])

  useEffect(() => {
    // Simulate audio progress
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false)
            return 0
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, duration])

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number.parseInt(e.target.value)
    setCurrentTime(newTime)
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(Number.parseInt(e.target.value))
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleDownload = () => {
    // In a real app, this would trigger the actual download
    const link = document.createElement("a")
    link.href = "#" // Would be the actual audio file URL
    link.download = `${mashupData?.title || "mashup"}.mp3`
    link.click()
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: mashupData?.title || "My Mashup",
        text: "Check out this amazing mashup I created!",
        url: window.location.href,
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert("Link copied to clipboard!")
    }
  }

  if (!mashupData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Music className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600">Loading mashup...</p>
        </div>
      </div>
    )
  }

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
          <div className="flex items-center space-x-4">
            <Link href="/my-mashups">
              <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                My Mashups
              </Button>
            </Link>
            <Link href="/">
              <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                Create New
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Mashup Header */}
          <Card className="bg-white border-gray-200 shadow-lg mb-8">
            <CardContent className="p-8">
              <div className="flex items-center space-x-6">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-400 rounded-2xl flex items-center justify-center shadow-lg">
                  <Music className="h-16 w-16 text-white" />
                </div>
                <div className="flex-1">
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">{mashupData.title}</h1>
                  <p className="text-gray-600 text-lg mb-4">
                    {mashupData.type === "manual" ? "Manual Creation" : "AI-Powered Creation"} •{" "}
                    {mashupData.songs?.length || 0} songs
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {mashupData.songs?.map((song: any) => (
                      <Badge key={song.id} variant="secondary" className="bg-gray-100 text-gray-700">
                        {song.title}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center space-x-4">
                    <Button
                      onClick={() => setIsLiked(!isLiked)}
                      variant="ghost"
                      size="sm"
                      className={`${isLiked ? "text-red-500" : "text-gray-500"} hover:text-red-500`}
                    >
                      <Heart className={`h-5 w-5 mr-1 ${isLiked ? "fill-current" : ""}`} />
                      {isLiked ? "Liked" : "Like"}
                    </Button>
                    <Button
                      onClick={handleShare}
                      variant="ghost"
                      size="sm"
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <Share2 className="h-5 w-5 mr-1" />
                      Share
                    </Button>
                    <Button
                      onClick={handleDownload}
                      variant="ghost"
                      size="sm"
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <Download className="h-5 w-5 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Player */}
            <div className="lg:col-span-2">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center justify-between">
                    <span>Now Playing</span>
                    <Badge variant="outline" className="border-blue-300 text-blue-700">
                      {versions[currentVersion].title}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max={duration}
                      value={currentTime}
                      onChange={handleSeek}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  {/* Player Controls */}
                  <div className="flex items-center justify-center space-x-6">
                    <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
                      <Shuffle className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
                      <SkipBack className="h-6 w-6" />
                    </Button>
                    <Button
                      onClick={togglePlay}
                      size="lg"
                      className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-16 h-16"
                    >
                      {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
                      <SkipForward className="h-6 w-6" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
                      <Repeat className="h-5 w-5" />
                    </Button>
                  </div>

                  {/* Volume Control */}
                  <div className="flex items-center space-x-3">
                    <Volume2 className="h-5 w-5 text-gray-500" />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <span className="text-sm text-gray-500 w-8">{volume}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Versions & Actions */}
            <div className="space-y-6">
              {/* Available Versions */}
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-gray-900">Available Versions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {versions.map((version, index) => (
                    <button
                      key={version.id}
                      onClick={() => setCurrentVersion(index)}
                      className={`w-full p-3 rounded-lg text-left transition-all duration-200 ${
                        currentVersion === index
                          ? "bg-blue-100 border-2 border-blue-300"
                          : "bg-gray-50 border-2 border-transparent hover:bg-gray-100 hover:border-gray-200"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-gray-900">{version.title}</h4>
                          <p className="text-sm text-gray-600">{version.duration}</p>
                        </div>
                        {version.isMain && <Badge className="bg-blue-100 text-blue-800 text-xs">Main</Badge>}
                      </div>
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-gray-900">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button onClick={handleDownload} className="w-full bg-green-600 hover:bg-green-700 text-white">
                    <Download className="h-4 w-4 mr-2" />
                    Download MP3
                  </Button>
                  <Button onClick={handleShare} variant="outline" className="w-full border-gray-300 bg-transparent">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Mashup
                  </Button>
                  <Link href="/" className="block">
                    <Button variant="outline" className="w-full border-gray-300 bg-transparent">
                      <Music className="h-4 w-4 mr-2" />
                      Create Another
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #2563eb;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #2563eb;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  )
}
