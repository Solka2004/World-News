"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { useIsMobile } from "@/hooks/use-mobile"

interface CategoriesMenuProps {
  categories: { id: string; label: string }[]
  selectedCategory: string
  onCategoryChange: (id: string) => void
}

export function CategoriesMenu({
  categories,
  selectedCategory,
  onCategoryChange,
}: CategoriesMenuProps) {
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
  }, [selectedCategory, isMobile, categories])

  return (
    <div
      ref={containerRef}
      className="shadow-xl border border-gray-200 md:border-0 md:shadow-none mb-10 whitespace-nowrap fixed bottom-10 left-1/2 -translate-x-1/2 w-5/6 z-30 bg-white p-4 rounded-full md:flex flex-row items-center justify-center md:relative overflow-auto lg:overflow-visible no-visible-scrollbar max-w-full md:w-full md:pb-1"
    >
      {categories.map((category, idx) => {
        const isActive = selectedCategory === category.id
        return (
          <Button
            key={category.id}
            ref={(el) => { tabsRefs.current[idx] = el }}
            variant="outline"
            size="sm"
            onClick={() => onCategoryChange(category.id)}
            className={cn(
              "relative px-4 py-2 rounded-full transition-colors duration-300 text-nowrap",
              isActive
                ? "font-semibold"
                : "hover:bg-secondary/80"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="active-category"
                className="absolute inset-0 bg-[#2563EB] rounded-full z-0"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
            <span className="relative z-10">{category.label}</span>
          </Button>
        )
      })}
    </div>
  )
}
