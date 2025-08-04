import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Music, Sparkles, ArrowRight, Play, Users, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Music className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MashupMaker
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/my-mashups">
              <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                My Mashups
              </Button>
            </Link>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Sign In</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Creation Options */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Create Amazing Song Mashups
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Select continuous sections of lyrics from your favorite songs and create unique mashups with precision
              control or AI assistance.
            </p>
          </div>

          {/* Creation Method Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
            <Card className="bg-white border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-4 bg-blue-100 rounded-full w-fit group-hover:bg-blue-200 transition-colors">
                  <Music className="h-12 w-12 text-blue-600" />
                </div>
                <CardTitle className="text-2xl text-gray-900 mb-2">Manual Creation</CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Select continuous sections of lyrics with precision
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700">Select continuous lyric sections</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700">Interactive modal selection</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700">Real-time progress tracking</span>
                  </div>
                </div>
                <Link href="/create/manual" className="block">
                  <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white">
                    <Music className="mr-2 h-5 w-5" />
                    Start Manual Creation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-white border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300 group">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-4 bg-purple-100 rounded-full w-fit group-hover:bg-purple-200 transition-colors">
                  <Sparkles className="h-12 w-12 text-purple-600" />
                </div>
                <CardTitle className="text-2xl text-gray-900 mb-2">AI-Powered</CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Let AI compose perfect mood-based mashups
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-gray-700">Smart lyric section selection</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-gray-700">AI composition process</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-gray-700">Multiple mashup versions</span>
                  </div>
                </div>
                <Link href="/create/auto" className="block">
                  <Button className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white">
                    <Sparkles className="mr-2 h-5 w-5" />
                    Try AI Creation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16">
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <Music className="h-6 w-6 text-blue-600" />
                <div className="text-3xl font-bold text-gray-900">50K+</div>
              </div>
              <div className="text-gray-600">Songs Available</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <Play className="h-6 w-6 text-purple-600" />
                <div className="text-3xl font-bold text-gray-900">100K+</div>
              </div>
              <div className="text-gray-600">Mashups Created</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <Users className="h-6 w-6 text-green-600" />
                <div className="text-3xl font-bold text-gray-900">25K+</div>
              </div>
              <div className="text-gray-600">Active Creators</div>
            </div>
          </div>

          {/* Recent Mashups Preview */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Trending Mashups</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center">
                        <Play className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <h4 className="font-semibold text-gray-900">Summer Mix {i}</h4>
                        <p className="text-sm text-gray-600">3 songs • Upbeat</p>
                      </div>
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 px-4 bg-white">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Music className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MashupMaker
              </span>
            </div>
            <div className="flex space-x-6 text-gray-600">
              <Link href="/about" className="hover:text-gray-900 transition-colors">
                About
              </Link>
              <Link href="/privacy" className="hover:text-gray-900 transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-gray-900 transition-colors">
                Terms
              </Link>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-200 text-center text-gray-500">
            <p>&copy; 2024 MashupMaker. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
