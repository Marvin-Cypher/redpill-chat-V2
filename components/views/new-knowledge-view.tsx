"use client"

import React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  Upload,
  Globe,
  Zap,
  ArrowRight,
  Check,
  FileText,
  ChevronLeft,
} from "lucide-react"

interface NewKnowledgeViewProps {
  onBack?: () => void
  onCreate?: (workspaceId: string) => void
}

// Real app integrations with SVG logos
const integrations = [
  { 
    id: "notion", 
    name: "Notion", 
    connected: false,
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png"
  },
  { 
    id: "zoom", 
    name: "Zoom", 
    connected: false,
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Zoom_Logo_2022.svg/2560px-Zoom_Logo_2022.svg.png"
  },
  { 
    id: "posthog", 
    name: "PostHog", 
    connected: false,
    logo: "https://posthog.com/brand/posthog-icon.png"
  },
  { 
    id: "github", 
    name: "GitHub", 
    connected: true,
    logo: "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
  },
  { 
    id: "obsidian", 
    name: "Obsidian", 
    connected: false,
    logo: "https://obsidian.md/images/obsidian-logo-gradient.svg"
  },
  { 
    id: "slack", 
    name: "Slack", 
    connected: false,
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Slack_icon_2019.svg/2048px-Slack_icon_2019.svg.png"
  },
]

const existingFiles = [
  { id: "1", name: "CMC Media Kit Q1 2026", type: "PPTX", size: "14.31 MB", thumbnail: true, selected: false },
  { id: "2", name: "DOCUMENTATION_PROPOSAL", type: "MD", size: "10.21 KB", selected: true },
  { id: "3", name: "MODEL_STATUS", type: "MD", size: "4.89 KB", selected: true },
  { id: "4", name: "README", type: "MD", size: "1.3 KB", selected: true },
  { id: "5", name: "TEST_MODELS_README", type: "MD", size: "6.28 KB", selected: true },
  { id: "6", name: "VERIFICATION_UPDATES_NEEDED", type: "MD", size: "6.61 KB", selected: false },
]

export function NewKnowledgeView({ onBack, onCreate }: NewKnowledgeViewProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set(["2", "3", "4", "5"]))
  const [isDragging, setIsDragging] = useState(false)
  const [connectedApps, setConnectedApps] = useState<Set<string>>(new Set(["github"]))
  const [autoSync, setAutoSync] = useState<Set<string>>(new Set())

  const toggleFile = (id: string) => {
    setSelectedFiles((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const toggleConnect = (id: string) => {
    setConnectedApps((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const toggleAutoSync = (id: string) => {
    setAutoSync((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      console.log("[v0] Files dropped:", files)
    }
  }, [])

  return (
    <div className="flex h-full bg-card">
      {/* Left: Create Form */}
      <div className="flex-1 p-8 overflow-y-auto max-w-3xl">
        {/* Back Button */}
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </button>
        )}
        <h1 className="text-[32px] font-semibold mb-4 text-foreground">Create New Workspace</h1>
        <p className="text-[14px] text-muted-foreground mb-8">A focused brain for a specific project or topic. Add sources from your Library or connect new ones.</p>

        {/* Web Search */}
        <div className="mb-8">
          <div className="relative">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search the web for new sources"
              className="h-12 text-[15px] pr-12 border-border bg-card rounded-xl"
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground"
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2 rounded-full border-border bg-card text-foreground text-[13px] h-8 px-3"
            >
              <Globe className="h-3.5 w-3.5" />
              Web
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2 rounded-full border-border bg-card text-foreground text-[13px] h-8 px-3"
            >
              <Zap className="h-3.5 w-3.5" />
              Fast Research
            </Button>
          </div>
        </div>

        {/* Upload Drop Zone */}
        <div 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`rounded-xl border-2 border-dashed p-8 mb-8 transition-all cursor-pointer ${
            isDragging 
              ? "border-primary bg-primary/10" 
              : "border-border bg-surface hover:border-subtle"
          }`}
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
              isDragging ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground"
            }`}>
              <Upload className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[15px] font-medium text-foreground">
                {isDragging ? "Drop files here" : "or add your files"}
              </div>
              <div className="text-[13px] text-subtle mt-1">
                Drag & drop or click to browse
              </div>
              <div className="text-[11px] text-muted-foreground mt-2 flex items-center justify-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Your data stays private. Use it across chats, tasks, and workspaces.
              </div>
            </div>
          </div>
        </div>

        {/* App Integrations - Single List with Connect Buttons */}
        <div className="space-y-2">
          {integrations.map((integration) => {
            const isConnected = connectedApps.has(integration.id)
            return (
              <div
                key={integration.id}
                className="flex items-center justify-between p-3 rounded-lg border border-border bg-card hover:border-subtle transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center overflow-hidden">
                    <img 
                      src={integration.logo || "/placeholder.svg"} 
                      alt={integration.name}
                      className="w-5 h-5 object-contain"
                      onError={(e) => {
                        e.currentTarget.src = ""
                        e.currentTarget.className = "hidden"
                      }}
                    />
                  </div>
                  <span className="text-[14px] font-medium text-foreground">{integration.name}</span>
                  {isConnected && (
                    <span className="flex items-center gap-1 text-[11px] text-success">
                      <Check className="h-3 w-3" />
                      Connected
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] text-subtle">Auto-sync</span>
                    <Switch 
                      checked={autoSync.has(integration.id)}
                      onCheckedChange={() => toggleAutoSync(integration.id)}
                      className="scale-90"
                    />
                  </div>
                  <Button
                    size="sm"
                    onClick={() => toggleConnect(integration.id)}
                    className={`text-[12px] h-8 px-4 min-w-[80px] ${
                      isConnected 
                        ? "bg-secondary text-foreground hover:bg-secondary/80" 
                        : "bg-primary hover:bg-primary/90 text-primary-foreground"
                    }`}
                  >
                    {isConnected ? "View" : "Connect"}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Indexing Status */}
        <div className="flex items-center justify-between text-[13px] text-muted-foreground p-3 bg-secondary rounded-lg mt-6">
          <span>Indexing - 1/26</span>
          <button className="text-subtle hover:text-muted-foreground">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Create Button */}
        <div className="flex items-center gap-3 mt-8">
          <Button 
            size="lg"
            className="gap-2 text-[14px] px-6"
            onClick={() => onCreate?.("new-workspace-" + Date.now())}
          >
            <Zap className="h-4 w-4" />
            Create Workspace
          </Button>
          {onBack && (
            <Button 
              variant="outline"
              size="lg"
              className="text-[14px] px-6 bg-transparent"
              onClick={onBack}
            >
              Cancel
            </Button>
          )}
        </div>
      </div>

      {/* Right: Existing Files - Drag Zone */}
      <div 
        className="w-[400px] border-l border-border p-6 overflow-y-auto bg-surface"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <h2 className="text-[22px] font-semibold text-foreground mb-2">From Existing Files</h2>
        <p className="text-[13px] text-subtle mb-6">Select files or drag them to the upload zone</p>

        <div className="grid grid-cols-3 gap-3">
          {existingFiles.map((file) => (
            <button
              key={file.id}
              onClick={() => toggleFile(file.id)}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", file.id)
              }}
              className="text-left group"
            >
              <div
                className={`aspect-[4/3] rounded-lg border-2 mb-2 flex items-center justify-center relative transition-all ${
                  selectedFiles.has(file.id)
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-subtle"
                }`}
              >
                {file.thumbnail ? (
                  <div className="w-full h-full rounded-md bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center p-2">
                    <div className="text-primary-foreground text-[8px] font-medium text-center leading-tight">
                      CoinMarketCap<br />Media Kit<br />Q1 2026
                    </div>
                  </div>
                ) : (
                  <FileText className="h-8 w-8 text-subtle" />
                )}
                {selectedFiles.has(file.id) && (
                  <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded bg-primary flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary-foreground" />
                  </div>
                )}
              </div>
              <div className="text-[11px] font-medium text-foreground truncate">{file.name}</div>
              <div className="text-[10px] text-subtle">
                {file.type} · {file.size}
              </div>
            </button>
          ))}
        </div>

        {/* Selected count */}
        <div className="mt-6 pt-4 border-t border-border">
          <div className="text-[13px] text-muted-foreground">
            {selectedFiles.size} files selected
          </div>
        </div>
      </div>
    </div>
  )
}
