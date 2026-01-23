"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  FileText,
  Globe,
  Link2,
  Eye,
  FolderOpen,
  Database,
  Star,
  Pin,
  GripVertical,
  CheckCircle2,
  PanelRightClose,
} from "lucide-react"
import { ToolDock, BrowserPreview, type ArtifactOutput } from "./agent-runtime"
import { TerminalSimulator } from "@/components/terminal-simulator"

interface AgentSidecarProps {
  mode: "idle" | "running" | "completed"
  onClose?: () => void
  
  // Preview tab (when running)
  activeToolType?: "browser" | "files" | "terminal" | "preview" | null
  toolContent?: React.ReactNode
  browserUrl?: string
  
  // Context tab
  contextItems?: Array<{
    id: string
    name: string
    type: "file" | "connector" | "web"
    status?: "active" | "idle"
  }>
  onContextItemClick?: (itemId: string, itemType: "file" | "connector" | "web") => void
  
  // Outputs tab
  artifacts?: ArtifactOutput[]
  onArtifactAction?: (artifactId: string, action: "open" | "pin" | "share") => void
  
  // Brain tab (idle state)
  recentFiles?: Array<{
    id: string
    name: string
    pinned?: boolean
  }>
  pinnedFiles?: Set<string>
  onFileSelect?: (fileId: string) => void
  onFileDragStart?: (e: React.DragEvent, fileId: string, fileName: string) => void
  onTogglePin?: (fileId: string) => void
}

export function AgentSidecar({
  mode,
  onClose,
  activeToolType,
  toolContent,
  browserUrl,
  contextItems = [],
  artifacts = [],
  onArtifactAction,
  onContextItemClick,
  recentFiles = [],
  pinnedFiles = new Set(),
  onFileSelect,
  onFileDragStart,
  onTogglePin,
}: AgentSidecarProps) {
  const [activeTab, setActiveTab] = useState<string>("preview")

  // Auto-switch tabs based on mode - but only auto-switch TO preview when running starts
  React.useEffect(() => {
    if (mode === "running" && activeTab !== "preview") {
      setActiveTab("preview")
    }
    // When completed, don't force switch - let user explore freely
  }, [mode])

  const showTabs = mode === "running" || mode === "completed"

  return (
    <div className="w-[280px] flex-shrink-0 border-l border-border bg-card flex flex-col">
      {/* Header */}
      <div className="h-11 flex items-center justify-between px-3 border-b border-border">
        <span className="text-[12px] font-semibold text-foreground">
          {showTabs ? "Agent Desktop" : "Brain"}
        </span>
        {onClose && (
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onClose}>
            <PanelRightClose className="h-4 w-4 text-muted-foreground" />
          </Button>
        )}
      </div>

      {/* Tabs or Brain Panel */}
      {showTabs ? (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
          <TabsList className="w-full grid grid-cols-3 rounded-none border-b border-border bg-transparent h-9 flex-shrink-0">
            <TabsTrigger value="preview" className="text-[11px] data-[state=active]:bg-secondary cursor-pointer">
              <Eye className="h-3.5 w-3.5 mr-1" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="context" className="text-[11px] data-[state=active]:bg-secondary cursor-pointer">
              <Database className="h-3.5 w-3.5 mr-1" />
              Context
            </TabsTrigger>
            <TabsTrigger value="outputs" className="text-[11px] data-[state=active]:bg-secondary cursor-pointer">
              <FolderOpen className="h-3.5 w-3.5 mr-1" />
              Outputs
            </TabsTrigger>
          </TabsList>

          {/* Preview Tab - Terminal Simulator */}
          <TabsContent value="preview" className="flex-1 m-0 overflow-hidden">
            <TerminalSimulator
              title="Agent's Computer"
              lines={[
                { type: "command", text: "ubuntu@sandbox:~ $ cat > /home/ubuntu/ai_accounts_final.txt << 'EOF'" },
                { type: "output", text: "AI-RELATED TWITTER ACCOUNTS" },
                { type: "output", text: "From Marvin Tong's (@marvin_tong) Following List" },
                { type: "output", text: "===================================================" },
                { type: "output", text: "" },
                { type: "output", text: "CONFIRMED AI-RELATED ACCOUNTS (Handles Only):" },
                { type: "output", text: "------------------------------------------------" },
                { type: "output", text: "" },
                { type: "output", text: "@maximelabonne - Head of Post-Training @ LiquidAI" },
                { type: "output", text: "@drfeifei - Fei-Fei Li, Stanford HAI, AI/Computer Vision" },
                { type: "output", text: "@lilianweng - Ex-VP AI Safety @ OpenAI, Thinking Machines Lab" },
                { type: "output", text: "@OpenMed_AI - Open-Source AI for Healthcare" },
                { type: "output", text: "@mlejva - CEO @ E2B (AI agents platform)" },
                { type: "output", text: "@lowesyang - AI x Crypto" },
                { type: "output", text: "@jenny_wen - Design @ Claude AI" },
                { type: "output", text: "@dmind_ai - AI project" },
                { type: "output", text: "@e2b - Open-source cloud for AI agents" },
                { type: "output", text: "@ZeyuanAllenZhu - Physics of language models @ Meta FAIR", highlight: "Hashforest" },
                { type: "output", text: "" },
                { type: "output", text: "TOTAL AI-RELATED ACCOUNTS IDENTIFIED: 21+" },
                { type: "output", text: "" },
                { type: "output", text: "Note: This list represents a sample from the first ~50 accounts crawled." },
                { type: "output", text: "The full Following list contains 4,198 accounts total." },
                { type: "output", text: "EOF" },
                { type: "success", text: "cat /home/ubuntu/ai_accounts_final.txt" },
              ]}
              currentStep={3}
              totalSteps={4}
              isLive={mode === "running"}
            />
          </TabsContent>

          {/* Context Tab */}
          <TabsContent value="context" className="flex-1 m-0 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-3 space-y-3">
                <div>
                  <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Used in this Run
                  </h4>
                  {contextItems.length > 0 ? (
                    <div className="space-y-1">
                      {contextItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => onContextItemClick?.(item.id, item.type)}
                          className="w-full flex items-center gap-2 p-2 rounded-lg text-[11px] bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
                        >
                          {item.type === "file" && <FileText className="h-3.5 w-3.5 text-muted-foreground" />}
                          {item.type === "connector" && <Link2 className="h-3.5 w-3.5 text-muted-foreground" />}
                          {item.type === "web" && <Globe className="h-3.5 w-3.5 text-muted-foreground" />}
                          <span className="flex-1 truncate text-foreground text-left">{item.name}</span>
                          {item.status === "active" && (
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          )}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-muted-foreground italic">No sources used yet</p>
                  )}
                </div>
              </div>
            </ScrollArea>
          </TabsContent>

          {/* Outputs Tab */}
          <TabsContent value="outputs" className="flex-1 m-0 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-3 space-y-3">
                {artifacts.length > 0 ? (
                  <>
                    <div>
                      <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Generated
                      </h4>
                      <div className="space-y-2">
                        {artifacts.map((artifact) => (
                          <div key={artifact.id} className="rounded-lg border border-border bg-card overflow-hidden">
                            <div className="p-2.5">
                              <div className="flex items-start gap-2">
                                <FileText className="h-3.5 w-3.5 text-primary mt-0.5" />
                                <div className="flex-1 min-w-0">
                                  <p className="text-[11px] font-medium text-foreground truncate">{artifact.title}</p>
                                  {artifact.savedTo && (
                                    <p className="text-[9px] text-muted-foreground mt-0.5">{artifact.savedTo}</p>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 px-2 py-1.5 border-t border-border bg-secondary/30">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-5 text-[9px] px-1.5"
                                onClick={() => onArtifactAction?.(artifact.id, "open")}
                              >
                                Open
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-5 text-[9px] px-1.5"
                                onClick={() => onArtifactAction?.(artifact.id, "pin")}
                              >
                                Pin
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <FolderOpen className="h-8 w-8 text-muted-foreground/50 mx-auto mb-2" />
                    <p className="text-[11px] text-muted-foreground">No outputs yet</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      ) : (
        // Brain Panel (Idle State)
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
                  <Database className="h-4 w-4 text-muted-foreground" />
                  <span className="text-[9px] text-muted-foreground">Connect</span>
                </button>
              </div>
            </div>

            {/* Pinned Files */}
            {recentFiles.filter(f => pinnedFiles.has(f.id)).length > 0 && (
              <div>
                <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
                  Pinned to Brain
                </h4>
                <div className="space-y-1">
                  {recentFiles
                    .filter(f => pinnedFiles.has(f.id))
                    .map((file) => (
                      <button
                        key={file.id}
                        draggable
                        onDragStart={(e) => onFileDragStart?.(e, file.id, file.name)}
                        onClick={() => onFileSelect?.(file.id)}
                        className="w-full flex items-center gap-2 p-2 rounded-lg text-[12px] hover:bg-secondary transition-colors text-left group"
                      >
                        <GripVertical className="h-3 w-3 opacity-0 group-hover:opacity-50 cursor-grab flex-shrink-0" />
                        <FileText className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                        <span className="flex-1 truncate text-foreground">{file.name}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            onTogglePin?.(file.id)
                          }}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Pin className="h-3 w-3 text-primary" />
                        </button>
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* Recent Files */}
            <div>
              <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
                Recent Activity
              </h4>
              <div className="space-y-1">
                {recentFiles.slice(0, 5).map((file) => (
                  <button
                    key={file.id}
                    onClick={() => onFileSelect?.(file.id)}
                    className="w-full flex items-center gap-2 p-2 rounded-lg text-[11px] hover:bg-secondary transition-colors text-left"
                  >
                    <FileText className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                    <span className="flex-1 truncate text-foreground">{file.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      )}
    </div>
  )
}
