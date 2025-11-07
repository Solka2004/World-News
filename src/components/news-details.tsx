"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ArrowLeft, Calendar, ExternalLink } from "lucide-react"
import { type NewsArticle } from "@/hooks/useFetchNews";


interface NewsDetailsProps {
  article: NewsArticle
  onBack: () => void
}

export function NewsDetails({ article, onBack }: NewsDetailsProps) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button variant="ghost" onClick={onBack} className="text-[#2563EB] hover:text-[#1d4ed8] hover:bg-blue-50">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to News
          </Button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="pt-0 bg-white shadow-sm border-gray-200">
          <CardHeader className="p-0">
            <div className="relative h-96 w-full overflow-hidden rounded-t-lg">
              <img
                src={article.urlToImage || "/placeholder.svg?height=800&width=1200"}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{formattedDate}</span>
              </div>
              <span className="font-medium text-[#2563EB]">{article.source.name}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-6 text-balance">{article.title}</h1>

            <p className="text-xl text-gray-700 mb-6 leading-relaxed text-pretty">{article.description}</p>

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 leading-relaxed text-pretty">{article.content}</p>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <Button
                variant="outline"
                className="border-[#2563EB] text-[#2563EB] hover:bg-blue-50 bg-transparent"
                asChild
              >
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  Read Full Article
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
