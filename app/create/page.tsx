import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Music, Sparkles, ArrowRight, Palette, Zap } from "lucide-react"
import Link from "next/link"

export default function CreatePage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-800 bg-gray-900/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Music className="h-8 w-8 text-purple-500" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              MashupMaker
            </span>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="text-gray-300 hover:text-white">
              Back to Home
            </Button>
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Choose Your Creation Method
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Select how you'd like to create your mashup. Each method offers a unique experience tailored to your
            creative style.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="bg-gray-800 border-gray-700 hover:border-purple-500 transition-all duration-300 hover:scale-105">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-4 bg-purple-500/20 rounded-full w-fit">
                <Music className="h-12 w-12 text-purple-500" />
              </div>
              <CardTitle className="text-3xl text-white mb-2">Manual Creation</CardTitle>
              <CardDescription className="text-gray-400 text-lg">
                Full creative control over your mashup
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Palette className="h-5 w-5 text-purple-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Custom Selection</h4>
                    <p className="text-gray-400 text-sm">Choose exactly which lyrics and verses to include</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Zap className="h-5 w-5 text-purple-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Precise Control</h4>
                    <p className="text-gray-400 text-sm">Arrange and order your mashup exactly as you envision</p>
                  </div>
                </div>
              </div>
              <Link href="/create/manual" className="block">
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-lg py-6">
                  Start Manual Creation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700 hover:border-pink-500 transition-all duration-300 hover:scale-105">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-4 bg-pink-500/20 rounded-full w-fit">
                <Sparkles className="h-12 w-12 text-pink-500" />
              </div>
              <CardTitle className="text-3xl text-white mb-2">AI-Powered</CardTitle>
              <CardDescription className="text-gray-400 text-lg">
                Let AI create the perfect mood-based mashup
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Sparkles className="h-5 w-5 text-pink-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Mood-Based</h4>
                    <p className="text-gray-400 text-sm">AI selects lyrics that match your chosen mood perfectly</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Zap className="h-5 w-5 text-pink-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Instant Results</h4>
                    <p className="text-gray-400 text-sm">Get amazing mashups in seconds with intelligent curation</p>
                  </div>
                </div>
              </div>
              <Link href="/create/auto" className="block">
                <Button className="w-full bg-pink-600 hover:bg-pink-700 text-lg py-6">
                  Try AI Creation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-400 mb-4">Not sure which method to choose?</p>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Manual creation gives you complete control over every aspect of your mashup, while AI-powered creation uses
            advanced algorithms to create cohesive, mood-based combinations automatically.
          </p>
        </div>
      </div>
    </div>
  )
}
