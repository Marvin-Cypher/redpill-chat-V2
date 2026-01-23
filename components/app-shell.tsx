"use client"

import React from "react"
import { useState, useEffect } from "react"
import {
  Plus,
  Layers,
  Search as SearchIcon,
  History,
  FolderOpen,
  Settings,
  ChevronRight,
  ChevronDown,
  Folder,
  FileText,
  GripVertical,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { SearchModal } from "./search-modal"
import { SmartOrganizeModal } from "./smart-organize-modal"

type View =
  | "new"
  | "new-workspace"
  | "vault-files"
  | "vault-files-detail"
  | "vault-files-detail-full"
  | "vault-files-folder"
  | "workspace"
  | "workspace-detail"
  | "tasks"
  | "tasks-detail"

interface AppShellProps {
  children: React.ReactNode
  currentView: View
  onViewChange: (view: View) => void
  selectedWorkspace?: string | null
  onSelectWorkspace?: (id: string | null) => void
  selectedFile?: string | null
  onSelectFile?: (id: string | null) => void
  selectedFolder?: string | null
  onSelectFolder?: (id: string | null) => void
  selectedTask?: string | null
  onSelectTask?: (id: string | null) => void
}

const workspaceItems = [
  { id: "1", title: "RedPill Platform Overview", icon: "💊" },
  { id: "2", title: "Phala Network Docs", icon: "🤖" },
  { id: "3", title: "Infrastructure Guide", icon: "🔧" },
]

const taskHistoryItems = [
  { id: "1", title: "Found Phala contract files", date: "Wednesday" },
  { id: "2", title: "Research competitor analysis", date: "Tuesday" },
  { id: "3", title: "Summarize meeting notes", date: "Monday" },
  { id: "4", title: "Extract key metrics", date: "Jan 15" },
]

const fileTree = [
  {
    id: "folder-1",
    name: "Projects",
    children: [
      { id: "file-1", name: "CMC Media Kit Q1 2026", ext: "PPTX" },
      { id: "file-2", name: "DOCUMENTATION_PROPOSAL", ext: "MD" },
      { id: "file-3", name: "MODEL_STATUS", ext: "MD" },
    ],
  },
  {
    id: "folder-2",
    name: "Research",
    children: [
      { id: "file-4", name: "README", ext: "MD" },
      { id: "file-5", name: "TEST_MODELS_README", ext: "MD" },
      { id: "file-6", name: "VERIFICATION_UPDATES", ext: "MD" },
    ],
  },
]

export function AppShell({
  children,
  currentView,
  onViewChange,
  selectedWorkspace,
  onSelectWorkspace,
  selectedFile,
  onSelectFile,
  selectedFolder,
  onSelectFolder,
  selectedTask,
  onSelectTask,
}: AppShellProps) {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(["folder-1", "folder-2"]))
  const [searchOpen, setSearchOpen] = useState(false)
  const [organizeOpen, setOrganizeOpen] = useState(false)
  const [organizeFolderName, setOrganizeFolderName] = useState<string | undefined>(undefined)

  const isNewView = currentView.startsWith("new")
  const isWorkspaceView = currentView.startsWith("workspace")
  const isFilesView = currentView.includes("files") || currentView.includes("folder")
  const isTaskView = currentView.startsWith("task")

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev)
      if (next.has(folderId)) next.delete(folderId)
      else next.add(folderId)
      return next
    })
  }

  const handleFolderClick = (folderId: string) => {
    if (!expandedFolders.has(folderId)) {
      setExpandedFolders((prev) => new Set([...prev, folderId]))
    }
    onSelectFolder?.(folderId)
    onViewChange("vault-files-folder")
  }

  const handleFileClick = (fileId: string) => {
    onSelectFile?.(fileId)
    onViewChange("vault-files-detail-full")
  }

  const handleFileDragStart = (e: React.DragEvent, fileId: string, fileName: string) => {
    e.dataTransfer.setData("text/plain", JSON.stringify({ fileId, fileName }))
    e.dataTransfer.effectAllowed = "copy"
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Determine which secondary panel to show
  const renderSecondaryPanel = () => {
    // NEW section - no secondary panel, just show main content
    if (isNewView) {
      return null
    }

    // WORKSPACE section - show workspace list only
    if (isWorkspaceView) {
      return (
        <div className="w-[200px] flex-shrink-0 border-r border-border bg-card overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto py-4 px-3">
            <h3 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-2">
              Workspaces
            </h3>
            <div className="space-y-0.5">
              {workspaceItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectWorkspace?.(item.id)
                    onViewChange("workspace-detail")
                  }}
                  className={cn(
                    "w-full flex items-center gap-2.5 py-2 px-3 rounded-lg text-[13px] transition-all text-left",
                    selectedWorkspace === item.id
                      ? "bg-primary/10 text-primary font-medium border border-primary/20"
                      : "text-foreground hover:bg-secondary"
                  )}
                >
                  <span className="text-sm">{item.icon}</span>
                  <span className="truncate flex-1">{item.title}</span>
                </button>
              ))}
              <button
                onClick={() => onViewChange("new-workspace")}
                className="w-full flex items-center gap-2.5 py-2 px-3 rounded-lg text-[13px] text-muted-foreground hover:bg-secondary transition-all mt-2"
              >
                <Plus className="h-4 w-4" />
                <span>Create workspace</span>
              </button>
            </div>
          </div>
        </div>
      )
    }

    // ALL FILES section - show file tree only
    if (isFilesView) {
      return (
        <div className="w-[200px] flex-shrink-0 border-r border-border bg-card overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto py-4 px-3">
            <div className="flex items-center justify-between mb-3 px-2">
              <h3 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Library
              </h3>
              <button
                onClick={() => {
                  setOrganizeFolderName(undefined)
                  setOrganizeOpen(true)
                }}
                className="flex items-center gap-1 text-[10px] text-primary hover:text-primary/80 transition-colors"
              >
                <Sparkles className="h-3 w-3" />
                Organize
              </button>
            </div>
            <div className="space-y-0.5">
              {fileTree.map((folder) => (
                <div key={folder.id}>
                  <div className="flex items-center group">
                    <button
                      onClick={() => toggleFolder(folder.id)}
                      className="p-1 hover:bg-secondary rounded transition-colors"
                    >
                      {expandedFolders.has(folder.id) ? (
                        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                      )}
                    </button>
                    <button
                      onClick={() => handleFolderClick(folder.id)}
                      className={cn(
                        "flex items-center gap-2 py-1.5 px-2 rounded-lg flex-1 text-[13px] transition-all",
                        selectedFolder === folder.id
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-foreground hover:bg-secondary"
                      )}
                    >
                      <Folder className="h-4 w-4 text-amber-500" />
                      <span className="truncate">{folder.name}</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setOrganizeFolderName(folder.name)
                        setOrganizeOpen(true)
                      }}
                      className="p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-secondary transition-all"
                      title="Smart Organize"
                    >
                      <Sparkles className="h-3 w-3 text-primary" />
                    </button>
                  </div>
                  {expandedFolders.has(folder.id) && (
                    <div className="ml-5 mt-0.5 space-y-0.5 border-l border-border pl-2">
                      {folder.children.map((file) => (
                        <button
                          key={file.id}
                          draggable
                          onDragStart={(e) => handleFileDragStart(e, file.id, file.name)}
                          onClick={() => handleFileClick(file.id)}
                          className={cn(
                            "w-full flex items-center gap-2 py-1.5 px-2 rounded-lg text-[12px] transition-all text-left group",
                            selectedFile === file.id
                              ? "bg-primary/10 text-primary font-medium"
                              : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                          )}
                        >
                          <GripVertical className="h-3 w-3 opacity-0 group-hover:opacity-50 cursor-grab flex-shrink-0" />
                          <FileText className="h-3.5 w-3.5 flex-shrink-0 text-slate-400" />
                          <span className="truncate flex-1">{file.name}</span>
                          <span className="text-[9px] text-muted-foreground bg-secondary px-1 py-0.5 rounded">
                            {file.ext}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    }

    // HISTORY section - show task list only
    if (isTaskView) {
      return (
        <div className="w-[200px] flex-shrink-0 border-r border-border bg-card overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto py-4 px-3">
            <h3 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-2">
              All Tasks
            </h3>
            <div className="space-y-0.5">
              {taskHistoryItems.map((task) => (
                <button
                  key={task.id}
                  onClick={() => {
                    onSelectTask?.(task.id)
                    onViewChange("tasks-detail")
                  }}
                  className={cn(
                    "w-full text-left py-2.5 px-3 rounded-lg transition-all",
                    selectedTask === task.id
                      ? "bg-primary/10 border border-primary/20"
                      : "hover:bg-secondary"
                  )}
                >
                  <div className={cn(
                    "text-[13px] truncate leading-tight",
                    selectedTask === task.id ? "font-medium text-primary" : "text-foreground"
                  )}>
                    {task.title}
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-1">{task.date}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )
    }

    return null
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Rail 1 - Primary Navigation (Icon Rail) */}
      <div className="w-[72px] flex-shrink-0 border-r border-border bg-card flex flex-col">
        <nav className="flex flex-col gap-1 px-2 py-4 flex-1">
          {/* NEW */}
          <button
            onClick={() => onViewChange("new")}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-[10px] font-semibold tracking-wide transition-all",
              isNewView 
                ? "bg-primary text-primary-foreground shadow-sm" 
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <Plus className="h-5 w-5" strokeWidth={2} />
            <span>NEW</span>
          </button>

          {/* WORKSPACE */}
          <button
            onClick={() => onViewChange("workspace")}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-[10px] font-semibold tracking-wide transition-all",
              isWorkspaceView
                ? "bg-primary text-primary-foreground shadow-sm" 
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <Layers className="h-5 w-5" strokeWidth={1.5} />
            <span>Workspace</span>
          </button>

          {/* LIBRARY */}
          <button
            onClick={() => onViewChange("vault-files")}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-[10px] font-semibold tracking-wide transition-all",
              isFilesView
                ? "bg-primary text-primary-foreground shadow-sm" 
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <FolderOpen className="h-5 w-5" strokeWidth={1.5} />
            <span>Library</span>
          </button>

          {/* HISTORY */}
          <button
            onClick={() => onViewChange("tasks")}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-[10px] font-semibold tracking-wide transition-all",
              isTaskView 
                ? "bg-primary text-primary-foreground shadow-sm" 
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <History className="h-5 w-5" strokeWidth={1.5} />
            <span>History</span>
          </button>

          {/* Spacer */}
          <div className="flex-1" />

          {/* SEARCH */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-[10px] font-semibold tracking-wide transition-all text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <SearchIcon className="h-5 w-5" strokeWidth={1.5} />
            <span>Search</span>
          </button>

          {/* SETTINGS */}
          <button
            className="flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-[10px] font-semibold tracking-wide transition-all text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <Settings className="h-5 w-5" strokeWidth={1.5} />
            <span>Settings</span>
          </button>
        </nav>
      </div>

      {/* Rail 2 - Contextual Secondary Panel */}
      {renderSecondaryPanel()}

      {/* Main Content */}
      <main className="flex-1 overflow-hidden bg-background">{children}</main>

      {/* Search Modal */}
      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />

      {/* Smart Organize Modal */}
      <SmartOrganizeModal 
        open={organizeOpen} 
        onOpenChange={setOrganizeOpen} 
        folderName={organizeFolderName}
      />
    </div>
  )
}
