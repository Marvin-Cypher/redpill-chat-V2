"use client"

import React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  ArrowUp,
  Paperclip,
  Globe,
  MessageSquare,
  FileText,
  Star,
  ChevronRight,
  Zap,
  PanelRightClose,
  PanelRight,
  Link2,
  GripVertical,
  Square,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { 
  RunHeader, 
  ToolEventCard, 
  ArtifactCard,
  useAgentRun,
  type RunStatus,
} from "@/components/agent-runtime"
import { AgentSidecar } from "@/components/agent-sidecar"
import { ContextScopeSelector, type ContextScope } from "@/components/context-scope-selector"

interface NewViewProps {
  onCreateWorkspace?: () => void
  onCreateTask?: () => void
  onSelectChat?: (chatId: string) => void
  onSelectTask?: (taskId: string) => void
  onSelectFile?: (fileId: string) => void
}

// Mock data
const recentChats = [
  { id: "1", title: "RedPill API integration help", preview: "How do I connect to the...", time: "2h ago" },
  { id: "2", title: "Summarize meeting notes", preview: "Create a summary of the...", time: "Yesterday" },
  { id: "3", title: "Code review request", preview: "Review the authentication...", time: "2 days ago" },
]

const recentTasks = [
  { id: "1", title: "Generated API documentation", status: "completed", time: "3h ago" },
  { id: "2", title: "Created slide deck", status: "completed", time: "Yesterday" },
]

const recentFiles = [
  { id: "1", name: "CMC Media Kit Q1 2026.pptx", starred: true },
  { id: "2", name: "API Reference.md", starred: true },
  { id: "3", name: "DOCUMENTATION_PROPOSAL.md", starred: false },
  { id: "4", name: "Meeting Notes.txt", starred: false },
]

const connectors = [
  { id: "1", name: "Google Drive", connected: true, icon: "🔗", activity: "12 docs synced" },
  { id: "2", name: "Notion", connected: false, icon: "📝", activity: null },
  { id: "3", name: "GitHub", connected: false, icon: "💻", activity: null },
  { id: "4", name: "Uploads", connected: true, icon: "📁", activity: "6 files added" },
  { id: "5", name: "Web", connected: true, icon: "🌐", activity: "3 links saved" },
]

const sources = [
  { id: "1", name: "Google Drive", connected: true, icon: "🔗", scope: "Work folder", freshness: "12m ago", volume: "2,481 items", delta: "+12 today" },
  { id: "2", name: "Notion", connected: false, icon: "📝", scope: null, freshness: null, volume: null, delta: null },
  { id: "3", name: "GitHub", connected: false, icon: "💻", scope: null, freshness: null, volume: null, delta: null },
  { id: "4", name: "Uploads", connected: true, icon: "📁", scope: "Direct uploads", freshness: "1h ago", volume: "156 files", delta: "+6 today" },
  { id: "5", name: "Web", connected: true, icon: "🌐", scope: "Saved links", freshness: "3h ago", volume: "89 links", delta: "+3 today" },
]

export function NewAIView({ onCreateWorkspace, onCreateTask, onSelectChat, onSelectTask, onSelectFile }: NewViewProps) {
  const [query, setQuery] = useState("")
  const [showContextDrawer, setShowContextDrawer] = useState(true)
  const [webEnabled, setWebEnabled] = useState(false)
  const [brainSearchEnabled, setBrainSearchEnabled] = useState(true)
  const [pinnedFiles, setPinnedFiles] = useState<Set<string>>(new Set(["1", "2"]))
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null)
  const [contextScope, setContextScope] = useState<ContextScope>({
    workspace: false,
    library: true,
    web: false,
    connectors: {
      notion: false,
      drive: true,
      github: false,
      slack: false,
    },
  })
  const { toast } = useToast()
  
  // Agent run state
  const { status, events, artifacts, activeToolType, browserUrl, simulateRun, stopRun } = useAgentRun()
  
  const handleSubmit = () => {
    if (!query.trim()) return
    const q = query + (webEnabled ? " (with web)" : "")
    setSubmittedQuery(query)
    setQuery("")
    simulateRun(q)
  }
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }
  
  const isRunning = status !== "idle"

  const handleFileDragStart = (e: React.DragEvent, fileId: string, fileName: string) => {
    e.dataTransfer.setData("text/plain", JSON.stringify({ fileId, fileName }))
    e.dataTransfer.effectAllowed = "copy"
  }

  return (
    <div className="h-full flex bg-background">
      {/* Main Chat Home Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="h-11 flex items-center justify-between px-4 border-b border-border bg-card">
          <h1 className="text-[13px] font-semibold text-foreground">Chat</h1>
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
            {!showContextDrawer && (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => setShowContextDrawer(true)}
              >
                <PanelRight className="h-4 w-4 text-muted-foreground" />
              </Button>
            )}
          </div>
        </div>
        
        {/* Run Header */}
        <RunHeader status={status} onStop={stopRun} />

        {/* Center Content */}
        <div className="flex-1 overflow-y-auto">
          {isRunning || artifacts.length > 0 ? (
            /* Running / Completed State - Show Timeline */
            <div className="max-w-2xl mx-auto p-6 space-y-4">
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
                        Based on your documents and sources, I've compiled the information you requested. Here's what I found:
                      </p>
                      <p className="text-[13px] text-foreground leading-relaxed">
                        The analysis covers the key points from your indexed files, with relevant excerpts and cross-references included in the report below.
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
                          onOpen={() => {
                            // Open artifact as a file
                            onSelectFile?.(artifact.id)
                          }}
                          onPin={() => toast({ title: "Pinned", description: `${artifact.title} pinned to Brain` })}
                          onShare={() => toast({ title: "Share", description: "Share dialog would open" })}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Bottom Composer (when completed) */}
              {status === "completed" && (
                <div className="max-w-2xl mx-auto px-6 pb-6">
                  <div className="rounded-xl border border-border bg-card shadow-sm">
                    <div className="flex items-center gap-2 px-3 py-2">
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Follow up..."
                        className="flex-1 bg-transparent text-[13px] placeholder:text-muted-foreground focus:outline-none"
                      />
                      <Button variant="ghost" size="sm" className="h-7 px-2 text-muted-foreground">
                        <Paperclip className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        className="rounded-full h-7 w-7 bg-foreground hover:bg-foreground/80"
                        disabled={!query.trim()}
                        onClick={handleSubmit}
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Idle State - Show Welcome */
            <div className="flex flex-col items-center pt-16 pb-8 px-6">
              {/* Logo */}
              <div className="mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
                    <ellipse cx="16" cy="20" rx="3" ry="4" className="fill-primary" />
                    <ellipse cx="32" cy="20" rx="3" ry="4" className="fill-primary" />
                    <path d="M18 28 Q24 33 30 28" className="stroke-primary" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-[22px] font-semibold text-foreground mb-2">Private, your second brain</h2>
              <p className="text-[13px] text-muted-foreground mb-2 text-center max-w-md">
                Private by design. Built for your sensitive work.
              </p>
              <p className="text-[12px] text-muted-foreground/70 mb-8 text-center max-w-md">
                Keep your work + AI work in one place. Connect your tools. Ask anything.
              </p>

              {/* Main Composer */}
              <div className="w-full max-w-xl">
                <div className="rounded-xl border border-border bg-card shadow-sm">
                  <div className="p-3">
                    <textarea
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Ask, plan, search your brain..."
                      className="w-full resize-none border-none bg-transparent text-[14px] placeholder:text-muted-foreground focus:outline-none min-h-[80px]"
                      rows={3}
                    />
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 border-t border-border">
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-foreground h-8 px-2.5">
                        <Paperclip className="h-4 w-4" />
                        <span className="text-[12px]">Attach</span>
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className={`gap-1.5 h-8 px-2.5 ${webEnabled ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
                        onClick={() => setWebEnabled(!webEnabled)}
                      >
                        <Globe className="h-4 w-4" />
                        <span className="text-[12px]">Web</span>
                      </Button>
                    </div>
                    <Button
                      size="icon"
                      className="rounded-full h-8 w-8 bg-foreground hover:bg-foreground/80"
                      disabled={!query.trim()}
                      onClick={handleSubmit}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Context Scope Selector */}
                <div className="flex items-center justify-center mt-3">
                  <ContextScopeSelector
                    scope={contextScope}
                    onChange={setContextScope}
                    compact
                  />
                </div>

                {/* Quick Actions */}
                <div className="flex items-center justify-center gap-3 mt-5">
                  <button
                    onClick={onCreateWorkspace}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-[12px]"
                  >
                    <Zap className="h-3.5 w-3.5 text-primary" />
                    <div className="text-left">
                      <span className="text-foreground block">Start a focused workspace</span>
                      <span className="text-[10px] text-muted-foreground">Pin sources, keep outputs, run deeper work</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="w-full max-w-xl mt-12">
                {/* Recent Chats */}
                <div className="mb-6">
                  <h3 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
                    Recent conversations
                  </h3>
                  <div className="space-y-1">
                    {recentChats.map((chat) => (
                      <button
                        key={chat.id}
                        onClick={() => onSelectChat?.(chat.id)}
                        className="w-full flex items-start gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
                      >
                        <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-[13px] font-medium text-foreground truncate">{chat.title}</div>
                          <div className="text-[11px] text-muted-foreground truncate">{chat.preview}</div>
                        </div>
                        <span className="text-[10px] text-muted-foreground flex-shrink-0">{chat.time}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Tasks */}
                <div>
                  <h3 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
                    Recent tasks
                  </h3>
                  <div className="space-y-1">
                    {recentTasks.map((task) => (
                      <button
                        key={task.id}
                        onClick={() => onSelectTask?.(task.id)}
                        className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left"
                      >
                        <Zap className="h-4 w-4 text-primary flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-[13px] font-medium text-foreground truncate">{task.title}</div>
                        </div>
                        <span className="text-[10px] text-muted-foreground flex-shrink-0">{task.time}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Agent Sidecar (Right) */}
      {showContextDrawer && (
        <AgentSidecar
          mode={isRunning ? "running" : artifacts.length > 0 ? "completed" : "idle"}
          onClose={() => setShowContextDrawer(false)}
          activeToolType={activeToolType}
          browserUrl={browserUrl}
          contextItems={
            isRunning || artifacts.length > 0 ? [
              { id: "1", name: "API Reference.md", type: "file", status: "active" },
              { id: "2", name: "Google Drive (Work)", type: "connector", status: "idle" },
              { id: "3", name: "docs.example.com", type: "web", status: activeToolType === "browser" ? "active" : "idle" },
            ] : []
          }
          artifacts={artifacts}
          onArtifactAction={(id, action) => {
            if (action === "open") {
              // Open the artifact as a file
              onSelectFile?.(id)
            } else if (action === "pin") {
              toast({ title: "Pinned", description: "Artifact pinned to Brain" })
            } else {
              toast({ title: "Share", description: "Share dialog would open" })
            }
          }}
          onContextItemClick={(itemId, itemType) => {
            if (itemType === "file") {
              onSelectFile?.(itemId)
            } else if (itemType === "web") {
              toast({ title: "Opening", description: "Would open web page" })
            } else {
              toast({ title: "Opening", description: "Would open connector" })
            }
          }}
          recentFiles={recentFiles}
          pinnedFiles={pinnedFiles}
          onFileSelect={onSelectFile}
          onFileDragStart={handleFileDragStart}
          onTogglePin={(fileId) => {
            setPinnedFiles(prev => {
              const newSet = new Set(prev)
              if (newSet.has(fileId)) {
                newSet.delete(fileId)
              } else {
                newSet.add(fileId)
              }
              return newSet
            })
          }}
        />
      )}
    </div>
  )
}
