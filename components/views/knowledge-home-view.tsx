"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Plus,
  Grid3x3,
  List,
  ChevronDown,
  MoreVertical,
  Users,
  Check,
} from "lucide-react"

const notebooks = [
  {
    id: "1",
    title: "RedPill Platform Overview",
    emoji: "💊",
    date: "May 2, 2025",
    sourceCount: 3,
    isShared: true,
    bgColor: "bg-red-50",
  },
  {
    id: "2",
    title: "Phala Network Documentation",
    emoji: "🤖",
    date: "Feb 7, 2025",
    sourceCount: 7,
    isShared: true,
    bgColor: "bg-amber-50",
  },
  {
    id: "3",
    title: "Building Intelligence Infrastructure: The...",
    emoji: "🔧",
    date: "Jan 21, 2026",
    sourceCount: 1,
    isShared: false,
    bgColor: "bg-cyan-50",
  },
  {
    id: "4",
    title: "Untitled notebook",
    emoji: "📒",
    date: "Dec 31, 2025",
    sourceCount: 0,
    isShared: false,
    bgColor: "bg-secondary",
  },
  {
    id: "5",
    title: "Untitled notebook",
    emoji: "📒",
    date: "Dec 31, 2025",
    sourceCount: 0,
    isShared: false,
    bgColor: "bg-secondary",
  },
]

interface KnowledgeHomeViewProps {
  onSelectNotebook: (id: string) => void
  onCreateNew: () => void
}

export function KnowledgeHomeView({ onSelectNotebook, onCreateNew }: KnowledgeHomeViewProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [filter, setFilter] = useState<"all" | "mine">("all")

  return (
    <div className="h-full bg-card overflow-y-auto">
      <div className="max-w-6xl mx-auto px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5">
            <Button
              variant={filter === "all" ? "secondary" : "ghost"}
              size="sm"
              className={`rounded-full h-8 px-4 text-[13px] ${
                filter === "all" 
                  ? "font-medium" 
                  : "text-muted-foreground hover:bg-secondary"
              }`}
              onClick={() => setFilter("all")}
            >
              All
            </Button>
            <Button
              variant={filter === "mine" ? "secondary" : "ghost"}
              size="sm"
              className={`rounded-full h-8 px-4 text-[13px] ${
                filter === "mine" 
                  ? "font-medium" 
                  : "text-muted-foreground hover:bg-secondary"
              }`}
              onClick={() => setFilter("mine")}
            >
              My workspaces
            </Button>
          </div>

          {/* View Controls */}
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-lg border border-border bg-card p-0.5">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground"
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                size="icon"
                className="h-7 w-7"
                onClick={() => setViewMode("grid")}
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="icon"
                className="h-7 w-7"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2 rounded-lg text-[13px] h-8 px-3 bg-transparent"
            >
              Most recent
              <ChevronDown className="h-3 w-3" />
            </Button>

            <Button 
              size="sm" 
              className="gap-2 rounded-lg bg-foreground hover:bg-foreground/90 text-background text-[13px] h-8 px-4"
              onClick={onCreateNew}
            >
              <Plus className="h-4 w-4" />
              Create new
            </Button>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-[18px] font-semibold text-foreground mb-5">Recent Workspaces</h2>

        {/* Notebooks Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Create New Card */}
          <button
            onClick={onCreateNew}
            className="flex h-[180px] flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-card transition-all hover:border-subtle hover:shadow-sm px-4"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-muted">
              <Plus className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="text-center">
              <span className="text-[14px] font-medium text-foreground block">Start a focused workspace</span>
              <span className="text-[11px] text-muted-foreground">Pin sources, keep outputs, run deeper work</span>
            </div>
          </button>

          {/* Notebook Cards */}
          {notebooks.map((notebook) => (
            <button
              key={notebook.id}
              onClick={() => onSelectNotebook(notebook.id)}
              className={`flex h-[180px] flex-col rounded-xl border border-border transition-all hover:shadow-md hover:border-subtle group ${notebook.bgColor}`}
            >
              <div className="flex-1 p-4 flex flex-col">
                <div className="flex items-start justify-between mb-auto">
                  <div className="text-[28px] leading-none">{notebook.emoji}</div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 -mr-1 -mt-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation()
                    }}
                  >
                    <MoreVertical className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
              <div className="px-4 pb-4">
                <h3 className="text-[14px] font-medium leading-snug text-foreground mb-1.5 text-left line-clamp-2">
                  {notebook.title}
                </h3>
                <div className="flex items-center justify-between text-[12px] text-muted-foreground">
                  <span>
                    {notebook.date} · {notebook.sourceCount} {notebook.sourceCount === 1 ? "source" : "sources"}
                  </span>
                  {notebook.isShared && <Users className="h-3.5 w-3.5" />}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
