import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Music, Play, Download, Share2, Plus, TrendingUp } from "lucide-react"
import Link from "next/link"

// Mock data for user's mashups
const userMashups = [
  {
    id: "1",
    title: "Summer Night Mix",
    createdAt: "2024-01-15",
    type: "manual",
    songs: ["Summer Vibes", "Midnight Dreams"],
    duration: "3:24",
    plays: 156,
    likes: 23,
  },
  {
    id: "2",
    title: "Electric Dreams",
    createdAt: "2024-01-10",
    type: "auto",
    mood: "Energetic",
    songs: ["Electric Energy", "Urban Nights"],
    duration: "4:12",
    plays: 89,
    likes: 12,
  },
  {
    id: "3",
    title: "Chill Acoustic Blend",
    createdAt: "2024-01-05",
    type: "auto",
    mood: "Chill",
    songs: ["Acoustic Soul", "Ocean Waves"],
    duration: "2:58",
    plays: 234,
    likes: 45,
  },
]

export default function MyMashupsPage() {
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
            <Link href="/">
              <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                Home
              </Button>
            </Link>
            <Link href="/create">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Create New
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            My Mashups
          </h1>
          <p className="text-gray-600 text-lg">Your created mashups and their performance</p>
        </div>

        {userMashups.length === 0 ? (
          <Card className="bg-white border-gray-200 shadow-sm">
            <CardContent className="text-center py-16">
              <Music className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No mashups yet</h3>
              <p className="text-gray-600 mb-6">Create your first mashup to get started!</p>
              <Link href="/">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Mashup
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userMashups.map((mashup) => (
              <Card key={mashup.id} className="bg-white border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center">
                      <Music className="h-6 w-6 text-white" />
                    </div>
                    <Badge
                      variant="secondary"
                      className={`${
                        mashup.type === "manual" ? "bg-blue-100 text-blue-800" : "bg-purple-100 text-purple-800"
                      }`}
                    >
                      {mashup.type === "manual" ? "Manual" : "AI-Powered"}
                    </Badge>
                  </div>
                  <CardTitle className="text-gray-900">{mashup.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {mashup.songs.join(" • ")} • {mashup.duration}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Play className="h-4 w-4" />
                        <span>{mashup.plays}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="h-4 w-4" />
                        <span>{mashup.likes}</span>
                      </div>
                    </div>
                    <span>{new Date(mashup.createdAt).toLocaleDateString()}</span>
                  </div>

                  <div className="flex space-x-2">
                    <Link href={`/mashup/${mashup.id}`} className="flex-1">
                      <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                        <Play className="h-4 w-4 mr-1" />
                        Play
                      </Button>
                    </Link>
                    <Button size="sm" variant="outline" className="border-gray-300 bg-transparent">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="border-gray-300 bg-transparent">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
