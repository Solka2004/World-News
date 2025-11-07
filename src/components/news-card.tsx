"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Calendar } from "lucide-react"

export interface NewsArticle {
  source: {
    id: string | null
    name: string
  }
  author: string | null
  title: string
  description: string | null
  url: string
  urlToImage: string | null
  publishedAt: string
  content: string | null
}

interface NewsCardProps {
  article: NewsArticle
  onClick: () => void
}

export function NewsCard({ article, onClick }: NewsCardProps) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <Card
      className="bg-white flex flex-col justify-between shadow-sm pt-0 hover:shadow-md transition-shadow cursor-pointer group overflow-hidden border-gray-200"
      onClick={onClick}
    >
      <CardHeader className="p-0">
        <div className="relative h-48 w-full overflow-hidden">
          <img
            src={article.urlToImage || "/default-news.png"}
            alt={article.title}
            onError={(e) => {
                e.currentTarget.src = "https://placehold.co/600x400?text=No+Image";
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <h3 className="text-lg font-semibold text-[#111827] mb-2 line-clamp-2 group-hover:text-[#2563EB] transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-3">{article.description}</p>
      </CardContent>
      <CardFooter className="px-4 pb-4 pt-0 flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          <span>{formattedDate}</span>
        </div>
        <span className="font-medium text-[#2563EB]">{article.source.name}</span>
      </CardFooter>
    </Card>
  )
}
