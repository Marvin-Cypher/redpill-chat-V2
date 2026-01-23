"use client"

import React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  ChevronDown,
  MoreHorizontal,
  Copy,
  Share2,
  FileText,
  Check,
  ThumbsUp,
  ThumbsDown,
  ArrowRight,
  Star,
  Paperclip,
  FileIcon,
  SkipBack,
  SkipForward,
  Terminal,
  RefreshCw,
  Square,
  ArrowUp,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { 
  RunHeader, 
  ToolEventCard, 
  ArtifactCard,
  useAgentRun,
} from "@/components/agent-runtime"
import { AgentSidecar } from "@/components/agent-sidecar"
import { ContextScopeSelector, type ContextScope } from "@/components/context-scope-selector"

interface TasksViewProps {
  taskId?: string | null
  onSelectTask?: (id: string) => void
  onSelectFile?: (fileId: string) => void
}

const tasks = [
  {
    id: "1",
    title: "Found Phala contract files",
    agent: "Manus 1.6",
    date: "Wednesday",
    status: "completed",
  },
  {
    id: "2",
    title: "Research competitor analysis",
    agent: "Manus 1.6",
    date: "Tuesday",
    status: "completed",
  },
]

const primaryContracts = [
  {
    title: "W3F Grants IT Development Agreement - Hashforests.pdf",
    description: "This is the main development agreement with the Web3 Foundation for Phala grants",
  },
  {
    title: "HashForest - Internal Operating Agreement (210315-2_clean)(BFL).docx",
    description: "The latest version of the internal operating agreement dated March 15, 2021",
  },
  {
    title: "First Amendment to the IT Development Agreement_Hashforest_1_pLibra.docx",
    description: "Amendment for the pLibra project",
  },
  {
    title: "First Amendment to the IT Development Agreement_Hashforest_2_Web3Analytics.docx",
    description: "Amendment for the Web3Analytics project",
  },
]

const attachments = [
  { name: "W3F Grants IT Development Agr...", type: "PDF", size: "412.87 KB", icon: "pdf" },
  { name: "HashForest - Internal Operating ...", type: "Document", size: "48.15 KB", icon: "doc" },
  { name: "Copy of First Amendment to the ...", type: "Document", size: "10.83 KB", icon: "doc" },
  { name: "Copy of First Amendment to the ...", type: "Document", size: "386.34 KB", icon: "doc" },
  { name: "Phala Contract (Hashforest) File...", type: "Markdown", size: "2.56 KB", icon: "md" },
]

const followUps = [
  'Compare the terms of the "First Amendment to the IT Development Agreement_Hashforest_1_pLibra.docx" and the "First Amendment to the IT Development Agreement_Hashforest_2_Web3Analytics.docx" to highlight the scope of work for each project.',
  "Extract and list all the other Phala/Hashforest related files mentioned in the summary document, including business plans, ESOP documents, and revenue files.",
]

export function TasksView({ taskId, onSelectTask, onSelectFile }: TasksViewProps) {
  const [message, setMessage] = useState("")
  const [showSidecar, setShowSidecar] = useState(true)
  const [contextScope, setContextScope] = useState<ContextScope>({
    workspace: false,
    library: true,
    web: false,
    connectors: { notion: false, drive: true, github: false, slack: false },
  })
  const { toast } = useToast()
  const { status, events, artifacts, activeToolType, browserUrl, simulateRun, stopRun } = useAgentRun() // Declare the useAgentRun hook
  const isRunning = status !== "idle"
  
  const handleSubmit = () => {
    if (!message.trim()) return
    simulateRun(message)
    setMessage("")
  }
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  if (!taskId) {
    return (
      <div className="h-full bg-card p-6">
        <h1 className="text-[20px] font-semibold text-foreground mb-5">History</h1>
        <div className="space-y-2">
          {tasks.map((task) => (
            <button
              key={task.id}
              onClick={() => onSelectTask?.(task.id)}
              className="w-full flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:bg-secondary transition-colors text-left"
            >
              <div className="flex-1">
                <div className="text-[14px] font-medium text-foreground">{task.title}</div>
                <div className="text-[12px] text-muted-foreground">{task.agent} · {task.date}</div>
              </div>
              <span className="text-[11px] text-primary bg-primary/10 px-2.5 py-1 rounded-full flex items-center gap-1.5 font-medium">
                <Check className="h-3 w-3" />
                Completed
              </span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  // Task Detail View - Unified Agent Experience
  return (
    <div className="flex h-full bg-card">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <div className="flex items-center justify-between h-11 px-4 border-b border-border">
          <h1 className="text-[13px] font-semibold text-foreground">History</h1>
          <div className="flex items-center gap-0.5">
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
              <RefreshCw className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Share2 className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Copy className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <MoreHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </div>
        </div>
        
        {/* Run Header - Shows status dynamically */}
        <RunHeader status={status} onStop={stopRun} />

        {/* Chat Content with Agent Timeline */}
        <ScrollArea className="flex-1 overflow-auto">
          <div className="p-5 max-w-2xl mx-auto space-y-4">
            {/* User Message */}
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <span className="text-[11px] font-medium text-foreground">You</span>
              </div>
              <div className="flex-1 pt-1">
                <p className="text-[13px] text-foreground">Find the Phala contract files related to Hashforest</p>
              </div>
            </div>
            
            {/* Agent Response with Tool Events */}
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                <svg width="14" height="14" viewBox="0 0 48 48" fill="none">
                  <ellipse cx="16" cy="20" rx="3" ry="4" className="fill-primary" />
                  <ellipse cx="32" cy="20" rx="3" ry="4" className="fill-primary" />
                  <path d="M18 28 Q24 33 30 28" className="stroke-primary" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex-1 pt-1 space-y-3">
                {/* Tool Events showing what the agent did */}
                <div className="space-y-2">
                  <ToolEventCard event={{ id: "1", type: "connector", title: "Searching Google Drive", status: "completed" }} />
                  <ToolEventCard event={{ id: "2", type: "file", title: "Reading contract documents", status: "completed" }} />
                  <ToolEventCard event={{ id: "3", type: "code", title: "Organizing files", status: "completed" }} />
                </div>
                
                {/* Agent response text */}
                <div className="space-y-3">
                  <p className="text-[13px] text-foreground leading-relaxed">
                    I found the Phala contract files related to Hashforest in your Google Drive! Here are the main contract documents I've retrieved for you:
                  </p>
                  
                  <div>
                    <h3 className="text-[13px] font-semibold text-foreground mb-2">Primary Contracts:</h3>
                    <ul className="space-y-1.5 text-[13px] text-foreground">
                      {primaryContracts.map((contract, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-muted-foreground">{i + 1}.</span>
                          <div>
                            <strong>{contract.title}</strong> - {contract.description}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Artifacts */}
                <div className="space-y-2 pt-2">
                  <ArtifactCard 
                    artifact={{
                      id: "1",
                      type: "report",
                      title: "Phala Contract Summary",
                      description: "Complete analysis of all Hashforest-related documents",
                      sources: ["Google Drive", "4 documents"],
                    }}
                    onOpen={() => onSelectFile?.("1")}
                    onPin={() => toast({ title: "Pinned", description: "Artifact pinned to Brain" })}
                    onShare={() => toast({ title: "Share", description: "Share dialog would open" })}
                  />
                </div>
                
                {/* Completion Status */}
                <div className="flex items-center gap-2 pt-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-[13px] font-medium text-primary">Run completed</span>
                </div>
              </div>
            </div>
            
            {/* Follow-ups */}
            <div className="pl-10 space-y-2">
              <h4 className="text-[12px] text-muted-foreground">Suggested follow-ups</h4>
              {followUps.map((followUp, i) => (
                <button
                  key={i}
                  className="w-full flex items-start gap-2.5 p-2.5 rounded-lg border border-border bg-card hover:bg-secondary text-left transition-colors"
                  onClick={() => toast({ title: "Follow-up", description: "Would start new run" })}
                >
                  <div className="w-4 h-4 rounded-full border border-border flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ArrowRight className="h-2.5 w-2.5 text-muted-foreground" />
                  </div>
                  <span className="text-[12px] text-muted-foreground leading-relaxed">{followUp}</span>
                </button>
              ))}
            </div>
          </div>
        </ScrollArea>

        {/* Bottom Composer - Always visible */}
        <div className="border-t border-border p-4 flex-shrink-0 bg-background z-10">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-2 mb-2">
              <ContextScopeSelector scope={contextScope} onChange={setContextScope} compact />
            </div>
            <div className="rounded-xl border border-border bg-card shadow-sm">
              <div className="flex items-center gap-2 px-3 py-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Follow up on this run..."
                className="flex-1 bg-transparent text-[13px] placeholder:text-muted-foreground focus:outline-none"
              />
              <Button variant="ghost" size="sm" className="h-7 px-2 text-muted-foreground">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                className="rounded-full h-7 w-7 bg-foreground hover:bg-foreground/80"
                disabled={!message.trim()}
                onClick={handleSubmit}
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
          </div>
        </div>
      </div>

      {/* Agent Sidecar (Right) - Unified Desktop */}
      {showSidecar && (
        <AgentSidecar
          mode={isRunning ? "running" : artifacts.length > 0 ? "completed" : "completed"}
          onClose={() => setShowSidecar(false)}
          activeToolType={activeToolType}
          browserUrl=""
          contextItems={[
            { id: "1", name: "Google Drive (Work)", type: "connector", status: "active" },
            { id: "2", name: "W3F_Grants_Hashforests.pdf", type: "file", status: "idle" },
            { id: "3", name: "HashForest_Internal.docx", type: "file", status: "idle" },
          ]}
          artifacts={[
            {
              id: "1",
              type: "report",
              title: "Phala Contract Summary",
              description: "Complete analysis",
              sources: ["Google Drive", "4 documents"],
            },
          ]}
          onArtifactAction={(id, action) => {
            if (action === "open") {
              onSelectFile?.(id)
            } else {
              toast({ title: action, description: "Artifact action" })
            }
          }}
          onContextItemClick={(itemId, itemType) => {
            if (itemType === "file") {
              onSelectFile?.(itemId)
            } else {
              toast({ title: "Opening", description: `Would open ${itemType}` })
            }
          }}
          recentFiles={[]}
          pinnedFiles={new Set()}
          onFileSelect={onSelectFile}
          onFileDragStart={() => {}}
          onTogglePin={() => {}}
        />
      )}
    </div>
  )
}
