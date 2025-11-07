"use client";

import * as React from "react"
import { useState, useEffect } from "react";
import { NewsCard } from "@/components/news-card";
import { Pagination } from "@/components/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Newspaper } from "lucide-react";
import { useFetchNews, type NewsArticle } from "@/hooks/useFetchNews";
import { categories, type Category } from "@/types/category";
import { NewsDetails } from "@/components/news-details"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { useIsMobile } from "@/hooks/use-mobile"
import { SearchBar } from "./search-bar";

const ARTICLES_PER_PAGE = 24;

export function NewsGrid() {
    const [selectedCategory, setSelectedCategory] = useState<Category>("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([]);
    const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)
    const isMobile = useIsMobile()
    const containerRef = React.useRef<HTMLDivElement | null>(null)
    const tabsRefs = React.useRef<(HTMLButtonElement | null)[]>([])

    React.useEffect(() => {
        if (!isMobile || !containerRef.current) return

        const idx = categories.findIndex((c) => c.id === selectedCategory)
        const tab = tabsRefs.current[idx]
        const container = containerRef.current
        if (!tab) return

        const tabOffset = tab.offsetLeft
        const tabWidth = tab.offsetWidth
        const containerWidth = container.clientWidth

        const tabCenter = tabOffset + tabWidth / 2
        const desiredScrollLeft = tabCenter - containerWidth / 2

        const maxScrollLeft = container.scrollWidth - containerWidth
        const safeScrollLeft = Math.max(0, Math.min(maxScrollLeft, desiredScrollLeft))

        container.scrollTo({ left: safeScrollLeft, behavior: "smooth" })
    }, [selectedCategory, isMobile])

    const { articles, totalResults, loading, error } = useFetchNews({
        category: selectedCategory,
        page: currentPage,
        pageSize: ARTICLES_PER_PAGE,
    });


    useEffect(() => {
        if (!searchQuery.trim()) {

            setFilteredArticles(articles);
        } else {

            const query = searchQuery.toLowerCase();
            setFilteredArticles(
                articles.filter(
                    (a) =>
                        a.title.toLowerCase().includes(query) ||
                        (a.description && a.description.toLowerCase().includes(query))
                )
            );
        }
    }, [articles, searchQuery, currentPage]);

    const totalPages = Math.max(1, Math.ceil((totalResults || 0) / ARTICLES_PER_PAGE));

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (selectedArticle) {
        return <NewsDetails article={selectedArticle} onBack={() => setSelectedArticle(null)} />
    }

    return (
        <div className="min-h-screen bg-[#F9FAFB]">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <Newspaper className="h-8 w-8 text-[#2563EB]" />
                            <h1 className="text-2xl sm:text-3xl font-bold text-[#111827]">World News</h1>
                        </div>
                    </div>
                    <SearchBar value={searchQuery} onChange={setSearchQuery} />
                </div>
            </header>
            <div
                ref={containerRef}
                className="shadow-xl border scroll-hidden border-gray-200 md:border-0 md:shadow-none mb-0 bg-white md:bg-transparent md:mt-5 whitespace-nowrap fixed bottom-20 md:bottom-0 left-1/2 -translate-x-1/2 w-5/6 z-30  p-4 rounded-full md:flex flex-row items-center justify-center md:relative overflow-auto lg:overflow-visible no-visible-scrollbar max-w-full md:w-full md:pb-1"
            >
                {categories.map((category, idx) => {
                    const isActive = selectedCategory === category.id
                    return (
                        <Button
                            key={category.id}
                            ref={(el) => { tabsRefs.current[idx] = el }}
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                setSelectedCategory(category.id);
                                setCurrentPage(1);
                            }}
                            className={cn(
                                "relative mx-2 px-4 py-3 rounded-full transition-colors duration-300 text-nowrap",
                                isActive
                                    ? "font-semibold"
                                    : "hover:bg-secondary/80"
                            )}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="active-category"
                                    className="absolute inset-0 bg-[#afb0b1] rounded-full z-0"
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{category.label}</span>
                        </Button>
                    )
                })}
            </div>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {error && !loading && (
                    <Alert variant="destructive" className="mb-6">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="bg-white rounded-lg shadow-sm p-4">
                                <Skeleton className="h-48 w-full mb-4" />
                                <Skeleton className="h-6 w-3/4 mb-2" />
                                <Skeleton className="h-4 w-full mb-2" />
                                <Skeleton className="h-4 w-5/6" />
                            </div>
                        ))}
                    </div>
                ) : filteredArticles.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">
                            No articles found. Try a different search or category.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredArticles.map((article, index) => (
                                <NewsCard
                                    key={`${article.url}-${index}`}
                                    article={article}
                                    onClick={() => setSelectedArticle(article)}
                                />
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <div className="mt-8">
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={handlePageChange}
                                />
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}
