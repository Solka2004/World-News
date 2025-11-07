"use client"

import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative max-w-2xl">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
      <Input
        type="text"
        placeholder="Search news by keywords..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 bg-gray-50 border-gray-300 focus:border-[#2563EB] focus:ring-[#2563EB]"
      />
    </div>
  )
}
