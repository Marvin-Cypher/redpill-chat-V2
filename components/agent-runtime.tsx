"use client"

import React, { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Square,
  Loader2,
  CheckCircle2,
  Globe,
  FileText,
  Search,
  Database,
  Code,
  ExternalLink,
  Bookmark,
  Copy,
  ThumbsUp,
  ThumbsDown,
  ChevronRight,
  Zap,
  Brain,
  FolderOpen,
  Link2,
  Terminal,
  Eye,
  Download,
  Share2,
} from "lucide-react"

// Types
export type RunStatus = "idle" | "planning" | "running" | "waiting" | "completed" | "error"

export interface ToolEvent {
  id: string
  type: "search" | "file" | "browser" | "database" | "code" | "connector"
  title: string
  description?: string
  status: "running" | "completed" | "error"
  timestamp: Date
  details?: string
}

export interface ArtifactOutput {
  id: string
  title: string
  type: "report" | "summary" | "table" | "chart" | "slides" | "code"
  savedTo?: string
  sourcesUsed?: string[]
  timestamp: Date
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  toolEvents?: ToolEvent[]
  artifacts?: ArtifactOutput[]
}

// Run Header Component
interface RunHeaderProps {
  status: RunStatus
  onStop?: () => void
  capabilities?: string[]
}

export function RunHeader({ status, onStop, capabilities = ["Files", "Web", "Connectors", "Browser"] }: RunHeaderProps) {
  const statusConfig = {
    idle: { label: "Ready", color: "bg-muted text-muted-foreground", icon: null },
    planning: { label: "Planning", color: "bg-amber-500/10 text-amber-600", icon: Loader2 },
    running: { label: "Running", color: "bg-primary/10 text-primary", icon: Loader2 },
    waiting: { label: "Waiting for approval", color: "bg-orange-500/10 text-orange-600", icon: null },
    completed: { label: "Completed", color: "bg-emerald-500/10 text-emerald-600", icon: CheckCircle2 },
    error: { label: "Error", color: "bg-destructive/10 text-destructive", icon: null },
  }

  const config = statusConfig[status]
  const StatusIcon = config.icon

  if (status === "idle") return null

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-card border-b border-border">
      <div className="flex items-center gap-3">
        {/* Status Pill */}
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${config.color}`}>
          {StatusIcon && <StatusIcon className={`h-3 w-3 ${status === "planning" || status === "running" ? "animate-spin" : ""}`} />}
          {status === "running" && <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-primary" /></span>}
          {config.label}
        </div>

        {/* Capability Chips */}
        <div className="flex items-center gap-1">
          {capabilities.map((cap) => (
            <span key={cap} className="text-[9px] text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">
              {cap}
            </span>
          ))}
        </div>
      </div>

      {/* Stop Button */}
      {(status === "planning" || status === "running") && onStop && (
        <Button variant="outline" size="sm" className="gap-1.5 h-7 text-[11px] bg-transparent" onClick={onStop}>
          <Square className="h-3 w-3" />
          Stop
        </Button>
      )}
    </div>
  )
}

// Tool Event Card Component
interface ToolEventCardProps {
  event: ToolEvent
}

export function ToolEventCard({ event }: ToolEventCardProps) {
  const iconMap = {
    search: Search,
    file: FileText,
    browser: Globe,
    database: Database,
    code: Code,
    connector: Link2,
  }

  const Icon = iconMap[event.type]

  return (
    <div className="flex items-start gap-2.5 py-2 px-3 rounded-lg bg-secondary/50 border border-border/50">
      <div className={`mt-0.5 p-1 rounded ${event.status === "running" ? "bg-primary/10" : "bg-muted"}`}>
        {event.status === "running" ? (
          <Loader2 className="h-3 w-3 text-primary animate-spin" />
        ) : event.status === "completed" ? (
          <Icon className="h-3 w-3 text-muted-foreground" />
        ) : (
          <Icon className="h-3 w-3 text-destructive" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-medium text-foreground">{event.title}</span>
          {event.status === "completed" && <CheckCircle2 className="h-3 w-3 text-emerald-500" />}
        </div>
        {event.description && (
          <p className="text-[10px] text-muted-foreground mt-0.5 truncate">{event.description}</p>
        )}
        {event.details && event.status === "completed" && (
          <p className="text-[10px] text-muted-foreground/70 mt-0.5 italic">{event.details}</p>
        )}
      </div>
    </div>
  )
}

// Artifact Card Component
interface ArtifactCardProps {
  artifact: ArtifactOutput
  onOpen?: () => void
  onPin?: () => void
  onShare?: () => void
}

export function ArtifactCard({ artifact, onOpen, onPin, onShare }: ArtifactCardProps) {
  const typeConfig = {
    report: { icon: FileText, color: "bg-amber-500" },
    summary: { icon: FileText, color: "bg-primary" },
    table: { icon: Database, color: "bg-slate-500" },
    chart: { icon: Zap, color: "bg-violet-500" },
    slides: { icon: Eye, color: "bg-emerald-500" },
    code: { icon: Code, color: "bg-orange-500" },
  }

  const config = typeConfig[artifact.type]
  const Icon = config.icon

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="flex items-start gap-3 p-3">
        <div className={`p-2 rounded-lg ${config.color}`}>
          <Icon className="h-4 w-4 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-[13px] font-medium text-foreground">{artifact.title}</h4>
          {artifact.savedTo && (
            <p className="text-[10px] text-muted-foreground mt-0.5 flex items-center gap-1">
              <FolderOpen className="h-2.5 w-2.5" />
              Saved to: {artifact.savedTo}
            </p>
          )}
          {artifact.sourcesUsed && artifact.sourcesUsed.length > 0 && (
            <div className="flex items-center gap-1 mt-1.5 flex-wrap">
              <span className="text-[9px] text-muted-foreground">Sources:</span>
              {artifact.sourcesUsed.slice(0, 2).map((source, i) => (
                <span key={i} className="text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded">
                  {source}
                </span>
              ))}
              {artifact.sourcesUsed.length > 2 && (
                <span className="text-[9px] text-muted-foreground">+{artifact.sourcesUsed.length - 2}</span>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1 px-3 py-2 border-t border-border bg-secondary/30">
        <Button variant="ghost" size="sm" className="h-6 text-[10px] gap-1" onClick={onOpen}>
          <ExternalLink className="h-2.5 w-2.5" />
          Open
        </Button>
        <Button variant="ghost" size="sm" className="h-6 text-[10px] gap-1" onClick={onPin}>
          <Bookmark className="h-2.5 w-2.5" />
          Pin
        </Button>
        <Button variant="ghost" size="sm" className="h-6 text-[10px] gap-1" onClick={onShare}>
          <Share2 className="h-2.5 w-2.5" />
          Share
        </Button>
      </div>
    </div>
  )
}

// Tool Dock Component (Right Panel)
interface ToolDockProps {
  activeToolType?: "browser" | "files" | "terminal" | "preview" | null
  content?: React.ReactNode
}

export function ToolDock({ activeToolType, content }: ToolDockProps) {
  const toolConfig = {
    browser: { icon: Globe, label: "Browser" },
    files: { icon: FolderOpen, label: "Files" },
    terminal: { icon: Terminal, label: "Terminal" },
    preview: { icon: Eye, label: "Preview" },
  }

  if (!activeToolType) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-3">
          <Brain className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="text-[12px] font-medium text-foreground mb-1">Agent Desktop</p>
        <p className="text-[11px] text-muted-foreground max-w-[180px]">
          Watch what the agent is doing: browse web, read files, and save outputs.
        </p>
        <div className="flex items-center gap-2 mt-4">
          {Object.entries(toolConfig).map(([key, { icon: Icon, label }]) => (
            <div key={key} className="flex flex-col items-center gap-1 p-2 rounded-lg bg-secondary/50">
              <Icon className="h-4 w-4 text-muted-foreground" />
              <span className="text-[9px] text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const config = toolConfig[activeToolType]

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border">
        <config.icon className="h-4 w-4 text-muted-foreground" />
        <span className="text-[12px] font-medium text-foreground">{config.label}</span>
      </div>
      <div className="flex-1 overflow-auto">
        {content}
      </div>
    </div>
  )
}

// Browser Preview Component
export function BrowserPreview({ url, title }: { url?: string; title?: string }) {
  return (
    <div className="h-full flex flex-col bg-background">
      {/* Browser Chrome */}
      <div className="flex items-center gap-2 px-3 py-2 bg-secondary border-b border-border">
        <div className="flex items-center gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
        </div>
        <div className="flex-1 bg-background rounded px-2 py-1 text-[10px] text-muted-foreground truncate">
          {url || "about:blank"}
        </div>
      </div>
      {/* Browser Content */}
      <div className="flex-1 flex items-center justify-center bg-white">
        {url ? (
          <div className="text-center p-4">
            <Globe className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-[12px] font-medium text-foreground">{title || "Loading..."}</p>
            <p className="text-[10px] text-muted-foreground">{url}</p>
          </div>
        ) : (
          <p className="text-[11px] text-muted-foreground">No page loaded</p>
        )}
      </div>
    </div>
  )
}

// Simulated Run Hook
export function useAgentRun() {
  const [status, setStatus] = useState<RunStatus>("idle")
  const [events, setEvents] = useState<ToolEvent[]>([])
  const [artifacts, setArtifacts] = useState<ArtifactOutput[]>([])
  const [activeToolType, setActiveToolType] = useState<"browser" | "files" | "terminal" | "preview" | null>(null)
  const [browserUrl, setBrowserUrl] = useState<string | undefined>()

  const simulateRun = useCallback((query: string) => {
    // Reset state
    setEvents([])
    setArtifacts([])
    setStatus("planning")
    setActiveToolType(null)
    setBrowserUrl(undefined)

    // Simulate planning phase
    setTimeout(() => {
      setStatus("running")
      
      // Add search event
      const searchEvent: ToolEvent = {
        id: "1",
        type: "search",
        title: "Searching your Brain",
        description: "Querying indexed documents...",
        status: "running",
        timestamp: new Date(),
      }
      setEvents([searchEvent])
      setActiveToolType("files")

      // Complete search, add file read
      setTimeout(() => {
        setEvents(prev => [
          { ...prev[0], status: "completed", details: "Found 12 relevant documents" },
          {
            id: "2",
            type: "file",
            title: "Reading: API Reference.md",
            description: "Extracting relevant sections...",
            status: "running",
            timestamp: new Date(),
          }
        ])

        // Complete file read, maybe add browser
        setTimeout(() => {
          setEvents(prev => [
            prev[0],
            { ...prev[1], status: "completed", details: "Extracted 3 sections" },
          ])

          // Check if web search needed
          if (query.toLowerCase().includes("web") || query.toLowerCase().includes("latest")) {
            setActiveToolType("browser")
            setBrowserUrl("https://docs.example.com")
            setEvents(prev => [
              ...prev,
              {
                id: "3",
                type: "browser",
                title: "Browsing: docs.example.com",
                description: "Fetching latest documentation...",
                status: "running",
                timestamp: new Date(),
              }
            ])

            setTimeout(() => {
              setEvents(prev => [
                ...prev.slice(0, -1),
                { ...prev[prev.length - 1], status: "completed", details: "Page content extracted" }
              ])
              
              // Generate artifact
              setTimeout(() => {
                setArtifacts([{
                  id: "1",
                  title: "Summary Report",
                  type: "summary",
                  savedTo: "Library → Reports",
                  sourcesUsed: ["API Reference.md", "docs.example.com"],
                  timestamp: new Date(),
                }])
                setStatus("completed")
                setActiveToolType("preview")
              }, 1000)
            }, 1500)
          } else {
            // Generate artifact without web
            setTimeout(() => {
              setArtifacts([{
                id: "1",
                title: "Summary Report",
                type: "summary",
                savedTo: "Library → Reports",
                sourcesUsed: ["API Reference.md", "Introduction.pdf"],
                timestamp: new Date(),
              }])
              setStatus("completed")
              setActiveToolType("preview")
            }, 1000)
          }
        }, 1500)
      }, 1500)
    }, 1000)
  }, [])

  const stopRun = useCallback(() => {
    setStatus("idle")
    setEvents([])
    setActiveToolType(null)
  }, [])

  return {
    status,
    events,
    artifacts,
    activeToolType,
    browserUrl,
    simulateRun,
    stopRun,
  }
}
