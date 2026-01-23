"use client"

import React from "react"
import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Plus,
  CheckCircle2,
  MoreVertical,
  Settings,
  Share2,
  PanelRightClose,
  PanelLeftClose,
  ThumbsUp,
  ThumbsDown,
  Bookmark,
  Copy,
  Mic,
  Video,
  Brain,
  FileBarChart,
  Lightbulb,
  HelpCircle,
  BarChart3,
  Presentation,
  Table,
  ArrowRight,
  Play,
  FileText,
  Upload,
  ChevronDown,
  Folder,
  GripVertical,
  ChevronLeft,
  Square,
  ArrowUp,
  Paperclip,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { 
  RunHeader, 
  ToolEventCard, 
  ArtifactCard,
  useAgentRun,
} from "@/components/agent-runtime"

interface KnowledgeSpaceViewProps {
  notebookId: string
  onBack?: () => void
  onSelectFile?: (fileId: string) => void
}

const mockSources = [
  { id: "1", title: "How To Use RedPill API", checked: true },
  { id: "2", title: "Introduction | RedPill", checked: true },
  { id: "3", title: "RedPill - Confidential AI", checked: false },
]

const workspaceFiles = [
  {
    id: "folder-ws-1",
    name: "Documents",
    type: "folder" as const,
    children: [
      { id: "ws-file-1", name: "API Reference", ext: "MD" },
      { id: "ws-file-2", name: "Setup Guide", ext: "PDF" },
    ],
  },
  { id: "ws-file-3", name: "Notes.txt", type: "file" as const, ext: "TXT" },
  { id: "ws-file-4", name: "Summary.md", type: "file" as const, ext: "MD" },
]

const outputItems = [
  { title: "Audio", icon: Mic, color: "bg-orange-500" },
  { title: "Video", icon: Video, color: "bg-emerald-500" },
  { title: "Mind Map", icon: Brain, color: "bg-pink-500" },
  { title: "Report", icon: FileBarChart, color: "bg-amber-500" },
  { title: "Notes", icon: Lightbulb, color: "bg-yellow-500" },
  { title: "Quiz", icon: HelpCircle, color: "bg-green-500" },
  { title: "Chart", icon: BarChart3, color: "bg-violet-500" },
  { title: "Slides", icon: Presentation, color: "bg-primary" },
  { title: "Table", icon: Table, color: "bg-slate-500" },
]

const recentRuns = [
  { title: "Generated summary report", date: "2 hours ago" },
  { title: "Created mind map", date: "Yesterday" },
  { title: "Audio overview generated", date: "2 days ago" },
]

export function KnowledgeSpaceView({ notebookId, onBack, onSelectFile }: KnowledgeSpaceViewProps) {
  const [showLeftPanel, setShowLeftPanel] = useState(true)
  const [showOutputs, setShowOutputs] = useState(true)
  const [leftPanelTab, setLeftPanelTab] = useState<"sources" | "files">("sources")
  const [message, setMessage] = useState("")
  const [isDraggingSource, setIsDraggingSource] = useState(false)
  const [isDraggingChat, setIsDraggingChat] = useState(false)
  const [isDraggingRun, setIsDraggingRun] = useState(false)
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(["folder-ws-1"]))
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null)
  const { toast } = useToast()
  
  // Agent run state
  const { status, events, artifacts, simulateRun, stopRun } = useAgentRun()
  
  const handleSubmit = () => {
    if (!message.trim()) return
    setSubmittedQuery(message)
    setMessage("")
    simulateRun(message)
  }
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }
  
  const isRunning = status !== "idle"

  const handleSourceDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDraggingSource(true)
  }, [])

  const handleSourceDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDraggingSource(false)
  }, [])

  const handleSourceDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDraggingSource(false)
    const data = e.dataTransfer.getData("text/plain")
    if (data) {
      const fileData = JSON.parse(data)
      toast({
        title: "Added to Sources",
        description: `${fileData.fileName} linked as source`,
      })
    }
  }, [toast])

  const handleChatDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDraggingChat(true)
  }, [])

  const handleChatDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDraggingChat(false)
  }, [])

  const handleChatDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDraggingChat(false)
    const data = e.dataTransfer.getData("text/plain")
    if (data) {
      const fileData = JSON.parse(data)
      toast({
        title: "Attached to Chat",
        description: `${fileData.fileName} attached`,
      })
    }
  }, [toast])

  const handleRunDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDraggingRun(true)
  }, [])

  const handleRunDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDraggingRun(false)
  }, [])

  const handleRunDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDraggingRun(false)
    const data = e.dataTransfer.getData("text/plain")
    if (data) {
      const fileData = JSON.parse(data)
      toast({
        title: "Added to Outputs",
        description: `${fileData.fileName} added to outputs`,
      })
    }
  }, [toast])

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev)
      if (next.has(folderId)) next.delete(folderId)
      else next.add(folderId)
      return next
    })
  }

  const handleFileDragStart = (e: React.DragEvent, fileId: string, fileName: string) => {
    e.dataTransfer.setData("text/plain", JSON.stringify({ fileId, fileName }))
    e.dataTransfer.effectAllowed = "copy"
  }

  return (
    <div className="flex h-full bg-background">
      {/* Left Panel - Sources/Files Tabs */}
      {showLeftPanel && (
        <div 
          className="w-[220px] lg:w-[260px] flex-shrink-0 border-r border-border bg-card flex flex-col"
          onDragOver={leftPanelTab === "sources" ? handleSourceDragOver : undefined}
          onDragLeave={leftPanelTab === "sources" ? handleSourceDragLeave : undefined}
          onDrop={leftPanelTab === "sources" ? handleSourceDrop : undefined}
        >
          {/* Header with Tabs */}
          <div className="flex items-center justify-between h-11 px-2 border-b border-border">
            <Tabs value={leftPanelTab} onValueChange={(v) => setLeftPanelTab(v as "sources" | "files")} className="flex-1">
              <TabsList className="h-8 p-0.5 bg-secondary">
                <TabsTrigger value="sources" className="text-[11px] h-7 px-3 data-[state=active]:bg-card">
                  Sources
                </TabsTrigger>
                <TabsTrigger value="files" className="text-[11px] h-7 px-3 data-[state=active]:bg-card">
                  Workspace Files
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <Button variant="ghost" size="icon" className="h-7 w-7 ml-1" onClick={() => setShowLeftPanel(false)}>
              <PanelLeftClose className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>

          {leftPanelTab === "sources" ? (
            <>
              {/* Drop Zone for Sources */}
              <div className={`p-2.5 border-b border-border transition-colors ${isDraggingSource ? "bg-primary/10" : ""}`}>
                <div className={`border-2 border-dashed rounded-lg p-3 text-center transition-colors ${
                  isDraggingSource ? "border-primary bg-primary/5" : "border-border"
                }`}>
                  <Upload className={`h-4 w-4 mx-auto mb-1 ${isDraggingSource ? "text-primary" : "text-muted-foreground"}`} />
                  <p className={`text-[11px] ${isDraggingSource ? "text-primary font-medium" : "text-muted-foreground"}`}>
                    {isDraggingSource ? "Drop to add source" : "Drop files here"}
                  </p>
                </div>
              </div>

              {/* Add Source Button */}
              <div className="p-2.5">
                <Button variant="outline" size="sm" className="w-full gap-1.5 text-[11px] h-8 rounded-lg bg-transparent">
                  <Plus className="h-3 w-3" />
                  Add source
                  <ChevronDown className="h-3 w-3 ml-auto" />
                </Button>
              </div>

              {/* Sources List with Checkboxes */}
              <div className="px-3 py-2 border-b border-border flex items-center justify-between">
                <button className="text-[11px] text-muted-foreground hover:text-foreground">Select all</button>
                <span className="text-[10px] text-muted-foreground">
                  {mockSources.filter(s => s.checked).length} of {mockSources.length} selected
                </span>
              </div>

              <ScrollArea className="flex-1">
                {mockSources.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mx-auto mb-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <p className="text-[12px] font-medium text-foreground mb-1">No sources yet</p>
                    <p className="text-[11px] text-muted-foreground">Drop files here or click + Add</p>
                  </div>
                ) : (
                  <div className="px-2 py-1.5 space-y-0.5">
                    {mockSources.map((source) => (
                      <button
                        key={source.id}
                        className="flex w-full items-center gap-2 rounded-lg p-2 text-left hover:bg-secondary transition-colors"
                      >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 ${
                          source.checked ? "bg-primary border-primary" : "border-border"
                        }`}>
                          {source.checked && <CheckCircle2 className="h-3 w-3 text-primary-foreground" />}
                        </div>
                        <FileText className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                        <span className="flex-1 truncate text-[12px] text-foreground">{source.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </>
          ) : (
            <>
              {/* Files Tab - Workspace scoped file tree */}
              <div className="p-2.5 border-b border-border">
                <Button variant="outline" size="sm" className="w-full gap-1.5 text-[11px] h-8 rounded-lg bg-transparent">
                  <Plus className="h-3 w-3" />
                  Add file
                </Button>
              </div>

              <ScrollArea className="flex-1">
                <div className="px-2 py-1.5 space-y-0.5">
                  {workspaceFiles.map((item) => (
                    <div key={item.id}>
                      {item.type === "folder" ? (
                        <>
                          <button
                            onClick={() => toggleFolder(item.id)}
                            className="w-full flex items-center gap-2 py-1.5 px-2 rounded-lg text-[12px] hover:bg-secondary transition-colors"
                          >
                            <Folder className="h-3.5 w-3.5 text-amber-500" />
                            <span className="flex-1 truncate text-foreground">{item.name}</span>
                            <ChevronDown className={`h-3 w-3 text-muted-foreground transition-transform ${
                              expandedFolders.has(item.id) ? "" : "-rotate-90"
                            }`} />
                          </button>
                          {expandedFolders.has(item.id) && item.children && (
                            <div className="ml-4 space-y-0.5">
                              {item.children.map((file) => (
                                <button
                                  key={file.id}
                                  draggable
                                  onDragStart={(e) => handleFileDragStart(e, file.id, file.name)}
                                  className="w-full flex items-center gap-2 py-1.5 px-2 rounded-lg text-[12px] text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors group"
                                >
                                  <GripVertical className="h-3 w-3 opacity-0 group-hover:opacity-50 cursor-grab" />
                                  <FileText className="h-3.5 w-3.5 text-slate-400" />
                                  <span className="flex-1 truncate">{file.name}</span>
                                  <span className="text-[9px] bg-secondary px-1 py-0.5 rounded">{file.ext}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <button
                          draggable
                          onDragStart={(e) => handleFileDragStart(e, item.id, item.name)}
                          className="w-full flex items-center gap-2 py-1.5 px-2 rounded-lg text-[12px] text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors group"
                        >
                          <GripVertical className="h-3 w-3 opacity-0 group-hover:opacity-50 cursor-grab" />
                          <FileText className="h-3.5 w-3.5 text-slate-400" />
                          <span className="flex-1 truncate">{item.name}</span>
                          <span className="text-[9px] bg-secondary px-1 py-0.5 rounded">{item.ext}</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </>
          )}
        </div>
      )}

      {/* Chat Panel */}
      <div 
        className={`flex-1 flex flex-col min-w-0 bg-card transition-colors ${isDraggingChat ? "bg-primary/5" : ""}`}
        onDragOver={handleChatDragOver}
        onDragLeave={handleChatDragLeave}
        onDrop={handleChatDrop}
      >
        <div className="flex items-center justify-between h-11 px-4 border-b border-border">
          <div className="flex items-center gap-2">
            {onBack && (
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onBack}>
                <ChevronLeft className="h-4 w-4 text-muted-foreground" />
              </Button>
            )}
            {!showLeftPanel && (
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setShowLeftPanel(true)}>
                <PanelLeftClose className="h-4 w-4 text-muted-foreground" />
              </Button>
            )}
            <h2 className="text-[13px] font-semibold text-foreground">Chat</h2>
          </div>
          <div className="flex items-center gap-1">
            {isRunning && (
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 h-7 text-[11px] bg-transparent"
                onClick={stopRun}
              >
                <Square className="h-3 w-3" />
                Stop
              </Button>
            )}
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Share2 className="h-4 w-4 text-muted-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Settings className="h-4 w-4 text-muted-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <MoreVertical className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </div>

        {/* Run Header */}
        <RunHeader status={status} onStop={stopRun} />

        {isDraggingChat && (
          <div className="p-4 bg-primary/10 border-b border-primary/20 text-center">
            <p className="text-[12px] text-primary font-medium">Drop to attach to chat</p>
          </div>
        )}

        <ScrollArea className="flex-1">
          {isRunning || artifacts.length > 0 ? (
            /* Running / Completed State - Show Timeline */
            <div className="p-5 max-w-2xl mx-auto space-y-4">
              {/* User Message */}
              {submittedQuery && (
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <span className="text-[11px] font-medium text-foreground">You</span>
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-[13px] text-foreground">{submittedQuery}</p>
                  </div>
                </div>
              )}
              
              {/* Assistant Response with Tool Events */}
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 48 48" fill="none">
                    <ellipse cx="16" cy="20" rx="3" ry="4" className="fill-primary" />
                    <ellipse cx="32" cy="20" rx="3" ry="4" className="fill-primary" />
                    <path d="M18 28 Q24 33 30 28" className="stroke-primary" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="flex-1 pt-1 space-y-3">
                  {/* Status Text */}
                  {status === "planning" && (
                    <p className="text-[13px] text-muted-foreground italic">Planning approach...</p>
                  )}
                  {status === "running" && events.length === 0 && (
                    <p className="text-[13px] text-muted-foreground italic">Starting...</p>
                  )}
                  
                  {/* Tool Events */}
                  {events.length > 0 && (
                    <div className="space-y-2">
                      {events.map((event) => (
                        <ToolEventCard key={event.id} event={event} />
                      ))}
                    </div>
                  )}
                  
                  {/* Response Text (when completed) */}
                  {status === "completed" && (
                    <div className="space-y-3">
                      <p className="text-[13px] text-foreground leading-relaxed">
                        Based on your workspace sources, I've analyzed the relevant documents and compiled the information you requested.
                      </p>
                    </div>
                  )}
                  
                  {/* Artifacts */}
                  {artifacts.length > 0 && (
                    <div className="space-y-2 pt-2">
                      {artifacts.map((artifact) => (
                        <ArtifactCard 
                          key={artifact.id} 
                          artifact={artifact}
                          onOpen={() => onSelectFile?.(artifact.id)}
                          onPin={() => toast({ title: "Pinned", description: `${artifact.title} pinned` })}
                          onShare={() => toast({ title: "Share", description: "Share dialog would open" })}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Idle State - Show existing content */
            <div className="p-5 max-w-2xl mx-auto space-y-4">
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                intelligent gateway for a vast network of AI resources.
              </p>

              <div>
                <h3 className="text-[14px] font-semibold text-foreground mb-2">Unified Model Access</h3>
                <p className="text-[13px] leading-relaxed text-foreground">
                  RedPill simplifies the complexity of using multiple AI providers by <strong>amalgamating over 200 models</strong>—including those from DeepSeek, Anthropic, OpenAI, Meta, and Mistral—into a <strong>single, seamless API</strong>{" "}
                  <span className="inline-flex items-center gap-1 text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded font-medium">
                    <FileText className="h-2.5 w-2.5" /> source.pdf
                  </span>
                </p>
              </div>

              <ul className="space-y-2.5 text-[13px]">
                <li className="flex gap-2">
                  <span className="text-muted-foreground mt-0.5">·</span>
                  <div className="text-foreground leading-relaxed">
                    <strong>AI Node Contributions:</strong> The platform functions by allowing AI Nodes to contribute their own LLM service resources{" "}
                    <span className="inline-flex items-center gap-1 text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded font-medium">
                      <FileText className="h-2.5 w-2.5" /> intro.md
                    </span>
                  </div>
                </li>
                <li className="flex gap-2">
                  <span className="text-muted-foreground mt-0.5">·</span>
                  <div className="text-foreground leading-relaxed">
                    <strong>OpenAI Compatibility:</strong> To make implementation effortless for developers, RedPill uses an <strong>OpenAI-compatible API structure</strong>{" "}
                    <span className="inline-flex items-center gap-1 text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded font-medium">
                      <FileText className="h-2.5 w-2.5" /> api-ref.md
                    </span>
                  </div>
                </li>
              </ul>

              <div className="flex items-center gap-1 pt-3">
                <Button variant="ghost" size="sm" className="gap-1.5 h-7 text-[11px] text-muted-foreground hover:text-foreground">
                  <Bookmark className="h-3 w-3" />
                  Save
                </Button>
                <Button variant="ghost" size="sm" className="gap-1.5 h-7 text-[11px] text-muted-foreground hover:text-foreground">
                  <Plus className="h-3 w-3" />
                  Add to Outputs
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
                  <Copy className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
                  <ThumbsUp className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
                  <ThumbsDown className="h-3 w-3" />
                </Button>
              </div>

              <div className="text-center text-[11px] text-muted-foreground pt-1">
                Today · 3:27 PM
              </div>
            </div>
          )}
        </ScrollArea>

        <div className="border-t border-border p-3">
          <div className="max-w-2xl mx-auto">
            {/* Context Summary Bar */}
            <div className="flex items-center gap-2 mb-2">
              <button className="flex items-center gap-1 text-[10px] bg-primary/10 text-primary px-2 py-1 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Brain search: ON
              </button>
              <span className="text-[11px] text-muted-foreground">Using:</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {mockSources.filter(s => s.checked).map((source) => (
                  <span 
                    key={source.id}
                    className="inline-flex items-center gap-1 text-[10px] bg-secondary text-foreground px-2 py-0.5 rounded-full"
                  >
                    <FileText className="h-2.5 w-2.5" />
                    {source.title.length > 15 ? source.title.slice(0, 15) + "..." : source.title}
                    <button className="ml-0.5 hover:text-muted-foreground">x</button>
                  </span>
                ))}
                <button 
                  onClick={() => setShowLeftPanel(true)}
                  className="text-[10px] text-primary hover:underline"
                >
                  + Add
                </button>
              </div>
            </div>
            <div className="relative">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Start typing..."
                className="pr-20 h-9 rounded-lg text-[13px]"
                onKeyDown={handleKeyDown}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Paperclip className="h-3.5 w-3.5 text-muted-foreground" />
                </Button>
                <Button 
                  size="icon" 
                  className="h-7 w-7 rounded-full bg-foreground hover:bg-foreground/80" 
                  onClick={handleSubmit}
                  disabled={!message.trim()}
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Outputs Panel */}
      {showOutputs && (
        <div className="w-[180px] lg:w-[220px] flex-shrink-0 border-l border-border bg-card flex flex-col overflow-hidden">
          <div className="flex items-center justify-between h-11 px-3 border-b border-border">
            <h2 className="text-[13px] font-semibold text-foreground">Actions & Outputs</h2>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setShowOutputs(false)}>
              <PanelRightClose className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-2.5">
              {/* Actions Grid */}
              <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">Actions</h4>
              <div className="grid grid-cols-3 gap-1.5 mb-4">
                {outputItems.map((item) => (
                  <button
                    key={item.title}
                    className="flex flex-col items-center gap-1 rounded-lg p-2 text-center transition-all hover:bg-secondary border border-border"
                  >
                    <div className={`w-6 h-6 rounded-md ${item.color} flex items-center justify-center`}>
                      <item.icon className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-[9px] font-medium leading-tight text-muted-foreground line-clamp-1">{item.title}</span>
                  </button>
                ))}
              </div>

              {/* Saved Outputs */}
              <div>
                <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">Saved Outputs</h4>
                {recentRuns.length === 0 ? (
                  <div className="text-center py-4">
                    <p className="text-[11px] text-muted-foreground">Run an action to create outputs</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {recentRuns.map((run, i) => (
                      <button
                        key={i}
                        className="flex w-full items-start gap-2 rounded-lg p-2 text-left transition-all hover:bg-secondary"
                      >
                        <Play className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-[11px] font-medium leading-tight text-foreground truncate">{run.title}</div>
                          <div className="text-[9px] text-muted-foreground mt-0.5">{run.date}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </ScrollArea>

          <div className="p-2.5 border-t border-border">
            <Button 
              size="sm" 
              className="w-full gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground text-[11px] h-8 rounded-lg"
            >
              <Plus className="h-3.5 w-3.5" />
              Add note
            </Button>
          </div>
        </div>
      )}

      {!showOutputs && (
        <Button
          variant="ghost"
          size="icon"
          className="fixed right-3 top-16 h-7 w-7 bg-card border border-border shadow-sm"
          onClick={() => setShowOutputs(true)}
        >
          <PanelRightClose className="h-4 w-4 text-muted-foreground" />
        </Button>
      )}
    </div>
  )
}
