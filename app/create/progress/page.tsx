"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Music, Download, FileText, Sparkles, CheckCircle, Loader2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface ProgressStage {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  duration: number
}

const manualStages: ProgressStage[] = [
  {
    id: "retrieving",
    title: "Retrieving Songs",
    description: "Fetching audio files and metadata",
    icon: Download,
    duration: 2000,
  },
  {
    id: "processing",
    title: "Processing Lyrics",
    description: "Analyzing selected lyric sections",
    icon: FileText,
    duration: 3000,
  },
  {
    id: "generating",
    title: "Generating Mashup",
    description: "Creating your custom mashup",
    icon: Music,
    duration: 4000,
  },
]

const aiStages: ProgressStage[] = [
  {
    id: "retrieving",
    title: "Retrieving Songs",
    description: "Fetching audio files and metadata",
    icon: Download,
    duration: 2000,
  },
  {
    id: "processing",
    title: "Processing Lyrics",
    description: "Analyzing song content and mood",
    icon: FileText,
    duration: 2500,
  },
  {
    id: "composing",
    title: "AI Composing",
    description: "AI is creating the perfect blend",
    icon: Sparkles,
    duration: 3500,
  },
  {
    id: "generating",
    title: "Generating Mashup",
    description: "Finalizing your AI-powered mashup",
    icon: Music,
    duration: 3000,
  },
]

export default function ProgressPage() {
  const [currentStage, setCurrentStage] = useState(0)
  const [mashupData, setMashupData] = useState<any>(null)
  const [stages, setStages] = useState<ProgressStage[]>([])
  const router = useRouter()

  useEffect(() => {
    // Get mashup data from sessionStorage
    const storedData = sessionStorage.getItem("currentMashup")
    if (!storedData) {
      router.push("/")
      return
    }

    const data = JSON.parse(storedData)
    setMashupData(data)
    setStages(data.type === "manual" ? manualStages : aiStages)
  }, [router])

  useEffect(() => {
    if (stages.length === 0) return

    const processStages = async () => {
      for (let i = 0; i < stages.length; i++) {
        setCurrentStage(i)
        await new Promise((resolve) => setTimeout(resolve, stages[i].duration))
      }

      // All stages complete, navigate to player
      const mashupId = Date.now().toString()
      sessionStorage.setItem("completedMashupId", mashupId)
      router.push(`/mashup/${mashupId}`)
    }

    processStages()
  }, [stages, router])

  if (!mashupData || stages.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading...</p>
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
        </div>
      </nav>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Creating Your Mashup
            </h1>
            <p className="text-xl text-gray-600">"{mashupData.title}"</p>
            <p className="text-gray-500 mt-2">
              {mashupData.type === "manual" ? "Manual Creation" : "AI-Powered Creation"} •{" "}
              {mashupData.songs?.length || 0} songs
            </p>
          </div>

          <Card className="bg-white border-gray-200 shadow-lg">
            <CardHeader>
              <CardTitle className="text-gray-900 text-center">Generation Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              {stages.map((stage, index) => {
                const isActive = index === currentStage
                const isCompleted = index < currentStage
                const IconComponent = stage.icon

                return (
                  <div key={stage.id} className="flex items-center space-x-4">
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                        isCompleted
                          ? "bg-green-100 text-green-600"
                          : isActive
                            ? "bg-blue-100 text-blue-600"
                            : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-6 w-6" />
                      ) : isActive ? (
                        <IconComponent className="h-6 w-6 animate-pulse" />
                      ) : (
                        <IconComponent className="h-6 w-6" />
                      )}
                    </div>

                    <div className="flex-1">
                      <h3
                        className={`font-semibold transition-colors duration-300 ${
                          isCompleted ? "text-green-700" : isActive ? "text-blue-700" : "text-gray-500"
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <p
                        className={`text-sm transition-colors duration-300 ${
                          isCompleted ? "text-green-600" : isActive ? "text-blue-600" : "text-gray-400"
                        }`}
                      >
                        {stage.description}
                      </p>
                    </div>

                    {isActive && (
                      <div className="flex-shrink-0">
                        <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                      </div>
                    )}
                  </div>
                )
              })}

              {/* Progress Bar */}
              <div className="mt-8">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progress</span>
                  <span>{Math.round(((currentStage + 1) / stages.length) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${((currentStage + 1) / stages.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Song Preview */}
          <Card className="mt-8 bg-white border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-gray-900 text-lg">Songs in Your Mashup</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mashupData.songs?.map((song: any, index: number) => (
                  <div key={song.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center">
                      <Music className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm">{song.title}</h4>
                      <p className="text-xs text-gray-600">{song.artist}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
