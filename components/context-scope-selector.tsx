"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import {
  ChevronDown,
  FolderOpen,
  Database,
  Globe,
  Link2,
  CheckCircle2,
} from "lucide-react"

export interface ContextScope {
  workspace: boolean
  library: boolean
  web: boolean
  connectors: {
    notion: boolean
    drive: boolean
    github: boolean
    slack: boolean
  }
}

interface ContextScopeSelectorProps {
  scope: ContextScope
  onChange: (scope: ContextScope) => void
  workspaceName?: string
  compact?: boolean
}

export function ContextScopeSelector({
  scope,
  onChange,
  workspaceName,
  compact = false,
}: ContextScopeSelectorProps) {
  const [open, setOpen] = useState(false)

  // Calculate active sources for display
  const activeSources: string[] = []
  if (scope.workspace && workspaceName) activeSources.push(workspaceName)
  if (scope.library) activeSources.push("Library")
  if (scope.web) activeSources.push("Web")
  
  const activeConnectors = Object.entries(scope.connectors)
    .filter(([_, enabled]) => enabled)
    .map(([name]) => name)
  
  if (activeConnectors.length > 0) {
    activeSources.push(`${activeConnectors.length} connector${activeConnectors.length > 1 ? "s" : ""}`)
  }

  const displayText = activeSources.length > 0 
    ? activeSources.join(" + ")
    : "Select sources..."

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size={compact ? "sm" : "default"}
          className={`gap-1.5 bg-transparent ${compact ? "text-[11px] h-7 px-2" : "text-[12px]"}`}
        >
          <Database className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} />
          <span className="max-w-[200px] truncate">
            Using: {displayText}
          </span>
          <ChevronDown className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[280px] p-0" align="start">
        <div className="p-3 border-b border-border">
          <h4 className="text-[12px] font-semibold text-foreground mb-0.5">Context Sources</h4>
          <p className="text-[10px] text-muted-foreground">
            Select what the agent can access
          </p>
        </div>
        
        <div className="p-3 space-y-3">
          {/* Workspace */}
          {workspaceName && (
            <label className="flex items-start gap-2.5 cursor-pointer group">
              <Checkbox
                checked={scope.workspace}
                onCheckedChange={(checked) =>
                  onChange({ ...scope, workspace: checked as boolean })
                }
                className="mt-0.5"
              />
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <FolderOpen className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-[12px] font-medium text-foreground">This Workspace</span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  {workspaceName} sources and files
                </p>
              </div>
            </label>
          )}

          {/* Library */}
          <label className="flex items-start gap-2.5 cursor-pointer group">
            <Checkbox
              checked={scope.library}
              onCheckedChange={(checked) =>
                onChange({ ...scope, library: checked as boolean })
              }
              className="mt-0.5"
            />
            <div className="flex-1">
              <div className="flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-[12px] font-medium text-foreground">Library</span>
              </div>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                All your indexed documents
              </p>
            </div>
          </label>

          {/* Web */}
          <label className="flex items-start gap-2.5 cursor-pointer group">
            <Checkbox
              checked={scope.web}
              onCheckedChange={(checked) =>
                onChange({ ...scope, web: checked as boolean })
              }
              className="mt-0.5"
            />
            <div className="flex-1">
              <div className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-[12px] font-medium text-foreground">Web Search</span>
              </div>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                Search the internet for information
              </p>
            </div>
          </label>

          {/* Connectors */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Link2 className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-[11px] font-semibold text-foreground">Connected Sources</span>
            </div>
            <div className="space-y-2 pl-5">
              {Object.entries({
                notion: "Notion",
                drive: "Google Drive",
                github: "GitHub",
                slack: "Slack",
              }).map(([key, label]) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer group">
                  <Checkbox
                    checked={scope.connectors[key as keyof typeof scope.connectors]}
                    onCheckedChange={(checked) =>
                      onChange({
                        ...scope,
                        connectors: {
                          ...scope.connectors,
                          [key]: checked as boolean,
                        },
                      })
                    }
                  />
                  <span className="text-[11px] text-foreground">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="p-2 border-t border-border bg-secondary/30 flex items-center justify-between">
          <span className="text-[10px] text-muted-foreground">
            {activeSources.length} source{activeSources.length !== 1 ? "s" : ""} selected
          </span>
          <Button
            size="sm"
            variant="ghost"
            className="h-6 text-[10px]"
            onClick={() => setOpen(false)}
          >
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Done
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

// Compact inline version for chat inputs
export function ContextScopeBadge({ scope, workspaceName, onClick }: {
  scope: ContextScope
  workspaceName?: string
  onClick?: () => void
}) {
  const activeSources: string[] = []
  if (scope.workspace && workspaceName) activeSources.push(workspaceName)
  if (scope.library) activeSources.push("Library")
  if (scope.web) activeSources.push("Web")
  
  const activeConnectorCount = Object.values(scope.connectors).filter(Boolean).length
  if (activeConnectorCount > 0) {
    activeSources.push(`${activeConnectorCount} connector${activeConnectorCount > 1 ? "s" : ""}`)
  }

  if (activeSources.length === 0) return null

  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1 text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded hover:bg-primary/20 transition-colors"
    >
      <Database className="h-2.5 w-2.5" />
      {activeSources.join(" + ")}
    </button>
  )
}
