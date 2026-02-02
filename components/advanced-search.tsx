"use client"

import { useState, useRef, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Search, X, TrendingUp } from "lucide-react"

interface SearchSuggestion {
  id: string
  title: string
  type: "equipment" | "provider" | "category"
  icon: string
}

interface AdvancedSearchProps {
  onSearch: (query: string) => void
  onSuggestionSelect?: (suggestion: SearchSuggestion) => void
}

const SUGGESTIONS: SearchSuggestion[] = [
  { id: "1", title: "Tractor", type: "equipment", icon: "🚜" },
  { id: "2", title: "Harvester", type: "equipment", icon: "🌾" },
  { id: "3", title: "Irrigation Pump", type: "equipment", icon: "💧" },
  { id: "4", title: "Green Fields Farm", type: "provider", icon: "🏢" },
  { id: "5", title: "Harvest Pro", type: "provider", icon: "🏢" },
  { id: "6", title: "Tractors", type: "category", icon: "📦" },
  { id: "7", title: "Harvesters", type: "category", icon: "📦" },
  { id: "8", title: "Pumps", type: "category", icon: "📦" },
]

export function AdvancedSearch({ onSearch, onSuggestionSelect }: AdvancedSearchProps) {
  const [query, setQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [filteredSuggestions, setFilteredSuggestions] = useState<SearchSuggestion[]>([])
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (query.trim()) {
      const filtered = SUGGESTIONS.filter(
        (s) =>
          s.title.toLowerCase().includes(query.toLowerCase()) || s.type.toLowerCase().includes(query.toLowerCase()),
      )
      setFilteredSuggestions(filtered)
      setShowSuggestions(true)
    } else {
      setFilteredSuggestions([])
      setShowSuggestions(false)
    }
  }, [query])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSearch = (searchQuery: string) => {
    onSearch(searchQuery)
    setShowSuggestions(false)
  }

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.title)
    onSuggestionSelect?.(suggestion)
    handleSearch(suggestion.title)
  }

  return (
    <div ref={searchRef} className="relative w-full">
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search equipment, providers, or categories..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              handleSearch(query)
            }
          }}
          className="pl-10 pr-10 h-11"
        />
        {query && (
          <button onClick={() => setQuery("")} className="absolute right-3 top-3 p-1 hover:bg-muted rounded">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <Card className="absolute top-full left-0 right-0 mt-2 border-border z-50 max-h-96 overflow-y-auto">
          {filteredSuggestions.length > 0 ? (
            <div className="p-2">
              {/* Group by type */}
              {["equipment", "provider", "category"].map((type) => {
                const grouped = filteredSuggestions.filter((s) => s.type === type)
                if (grouped.length === 0) return null

                return (
                  <div key={type}>
                    <p className="text-xs font-semibold text-muted-foreground uppercase px-3 py-2">
                      {type === "equipment" ? "Equipment" : type === "provider" ? "Providers" : "Categories"}
                    </p>
                    {grouped.map((suggestion) => (
                      <button
                        key={suggestion.id}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="w-full text-left px-3 py-2 hover:bg-muted rounded transition-colors flex items-center gap-3"
                      >
                        <span className="text-lg">{suggestion.icon}</span>
                        <div>
                          <p className="text-sm font-medium text-foreground">{suggestion.title}</p>
                          <p className="text-xs text-muted-foreground capitalize">{suggestion.type}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="p-4 text-center">
              <p className="text-sm text-muted-foreground">No results found for "{query}"</p>
            </div>
          )}
        </Card>
      )}

      {/* Trending Searches */}
      {!query && !showSuggestions && (
        <Card className="absolute top-full left-0 right-0 mt-2 border-border z-50 p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs font-semibold text-muted-foreground uppercase">Trending</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Tractors", "Harvesters", "Pumps", "Green Fields Farm"].map((trend) => (
              <button
                key={trend}
                onClick={() => handleSearch(trend)}
                className="px-3 py-1 bg-muted hover:bg-muted/80 rounded-full text-sm text-foreground transition-colors"
              >
                {trend}
              </button>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
