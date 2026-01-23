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
} from "lucide-react"

interface NewViewProps {
  onCreateWorkspace?: () => void
  onCreateTask?: () => void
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

export function NewAIView({ onCreateWorkspace, onCreateTask }: NewViewProps) {
  const [query, setQuery] = useState("")
  const [showContextDrawer, setShowContextDrawer] = useState(true)
  const [webEnabled, setWebEnabled] = useState(false)
  const [brainSearchEnabled, setBrainSearchEnabled] = useState(true)
  const [pinnedFiles, setPinnedFiles] = useState<Set<string>>(new Set(["1", "2"]))
  
  console.log("[v0] NewAIView rendering, showContextDrawer:", showContextDrawer)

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

        {/* Center Content */}
        <div className="flex-1 overflow-y-auto">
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
                  >
                    <ArrowUp className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Brain Search Mode Hint */}
              <div className="flex items-center justify-center gap-3 mt-3">
                <button
                  onClick={() => setBrainSearchEnabled(!brainSearchEnabled)}
                  className={`flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full transition-colors ${
                    brainSearchEnabled 
                      ? "bg-primary/10 text-primary" 
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${brainSearchEnabled ? "bg-primary" : "bg-muted-foreground"}`} />
                  Searching your Brain
                </button>
                <button
                  onClick={() => setWebEnabled(!webEnabled)}
                  className={`flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full transition-colors ${
                    webEnabled 
                      ? "bg-primary/10 text-primary" 
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Globe className="h-3 w-3" />
                  Web
                </button>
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
        </div>
      </div>

      {/* Context Drawer (Right) */}
      {showContextDrawer && (
        <div className="w-[240px] flex-shrink-0 border-l border-border bg-card flex flex-col">
          <div className="h-11 flex items-center justify-between px-3 border-b border-border">
            <span className="text-[12px] font-semibold text-foreground">Brain</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => setShowContextDrawer(false)}
            >
              <PanelRightClose className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-3 space-y-4">
              {/* Quick Add */}
              <div>
                <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
                  Quick Add
                </h4>
                <div className="flex gap-1.5">
                  <button className="flex-1 flex flex-col items-center gap-1 p-2 rounded-lg border border-border hover:bg-secondary transition-colors">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="text-[9px] text-muted-foreground">Upload</span>
                  </button>
                  <button className="flex-1 flex flex-col items-center gap-1 p-2 rounded-lg border border-border hover:bg-secondary transition-colors">
                    <Link2 className="h-4 w-4 text-muted-foreground" />
                    <span className="text-[9px] text-muted-foreground">Link</span>
                  </button>
                  <button className="flex-1 flex flex-col items-center gap-1 p-2 rounded-lg border border-border hover:bg-secondary transition-colors">
                    <Zap className="h-4 w-4 text-muted-foreground" />
                    <span className="text-[9px] text-muted-foreground">Connect</span>
                  </button>
                </div>
              </div>

              {/* Recent Activity from Sources */}
              <div>
                <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
                  Recent Activity
                </h4>
                <div className="space-y-1 text-[11px]">
                  <div className="flex items-center gap-2 px-1 py-1">
                    <span className="text-sm">🔗</span>
                    <span className="text-muted-foreground">Drive:</span>
                    <span className="text-foreground">+12 docs synced</span>
                    <span className="text-[9px] text-muted-foreground ml-auto">12m</span>
                  </div>
                  <div className="flex items-center gap-2 px-1 py-1">
                    <span className="text-sm">📁</span>
                    <span className="text-muted-foreground">Uploads:</span>
                    <span className="text-foreground">+6 files added</span>
                    <span className="text-[9px] text-muted-foreground ml-auto">1h</span>
                  </div>
                  <div className="flex items-center gap-2 px-1 py-1">
                    <span className="text-sm">🌐</span>
                    <span className="text-muted-foreground">Web:</span>
                    <span className="text-foreground">+3 links saved</span>
                    <span className="text-[9px] text-muted-foreground ml-auto">3h</span>
                  </div>
                </div>
              </div>

              {/* Pinned to Brain */}
              <div>
                <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1 flex items-center gap-1.5">
                  <Star className="h-3 w-3" />
                  Pinned to Brain
                </h4>
                <div className="space-y-0.5">
                  {recentFiles.filter(f => pinnedFiles.has(f.id)).map((file) => (
                    <button
                      key={file.id}
                      draggable
                      onDragStart={(e) => handleFileDragStart(e, file.id, file.name)}
                      className="w-full flex items-center gap-2 p-2 rounded-lg text-[12px] hover:bg-secondary transition-colors text-left group"
                    >
                      <GripVertical className="h-3 w-3 opacity-0 group-hover:opacity-50 cursor-grab flex-shrink-0" />
                      <FileText className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                      <span className="flex-1 truncate text-foreground">{file.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Use in Next Chat */}
              <div>
                <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
                  Use in Next Chat
                </h4>
                <div className="flex flex-wrap gap-1">
                  {recentFiles.slice(0, 3).map((file) => (
                    <button
                      key={file.id}
                      className="inline-flex items-center gap-1 text-[10px] bg-secondary hover:bg-secondary/80 text-foreground px-2 py-1 rounded-full transition-colors"
                    >
                      <FileText className="h-2.5 w-2.5" />
                      {file.name.length > 12 ? file.name.slice(0, 12) + "..." : file.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sources with Details */}
              <div>
                <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1 flex items-center gap-1.5">
                  <Link2 className="h-3 w-3" />
                  Sources
                </h4>
                <div className="space-y-1">
                  {sources.map((source) => (
                    <button
                      key={source.id}
                      className="w-full flex items-start gap-2 p-2 rounded-lg text-[11px] hover:bg-secondary transition-colors text-left"
                    >
                      <span className="text-sm mt-0.5">{source.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className={`font-medium ${source.connected ? "text-foreground" : "text-muted-foreground"}`}>
                            {source.name}
                          </span>
                          {source.connected && (
                            <span className="text-[8px] text-primary bg-primary/10 px-1 py-0.5 rounded">Active</span>
                          )}
                        </div>
                        {source.connected && source.scope && (
                          <div className="text-[9px] text-muted-foreground mt-0.5">
                            {source.scope} · {source.volume} · {source.delta}
                          </div>
                        )}
                        {!source.connected && (
                          <div className="text-[9px] text-muted-foreground mt-0.5">
                            Click to connect
                          </div>
                        )}
                      </div>
                      {!source.connected && (
                        <ChevronRight className="h-3 w-3 text-muted-foreground flex-shrink-0 mt-1" />
                      )}
                    </button>
                  ))}
                </div>
                <button className="w-full text-[11px] text-primary hover:underline mt-2 px-2 text-left">
                  + Add to your brain
                </button>
              </div>
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  )
}
