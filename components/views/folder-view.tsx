"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Plus,
  Search,
  UserPlus,
  Upload,
  FolderPlus,
  Settings,
  Clock,
  Star,
  ChevronDown,
  ChevronUp,
  Grid3x3,
  List,
  FileText,
  ArrowLeft,
  Folder,
  Sparkles,
} from "lucide-react"
import { SmartOrganizeModal } from "@/components/smart-organize-modal"

const folderData: Record<string, { name: string; files: { id: string; name: string; type: string; size: string; thumbnail?: boolean }[] }> = {
  "folder-1": {
    name: "Projects",
    files: [
      { id: "file-1", name: "CMC Media Kit Q1 2026", type: "PPTX", size: "14.31 MB", thumbnail: true },
      { id: "file-2", name: "DOCUMENTATION_PROPOSAL", type: "MD", size: "10.21 KB" },
      { id: "file-3", name: "MODEL_STATUS", type: "MD", size: "4.89 KB" },
    ],
  },
  "folder-2": {
    name: "Research",
    files: [
      { id: "file-4", name: "README", type: "MD", size: "1.3 KB" },
      { id: "file-5", name: "TEST_MODELS_README", type: "MD", size: "6.28 KB" },
      { id: "file-6", name: "VERIFICATION_UPDATES", type: "MD", size: "6.61 KB" },
    ],
  },
}

interface FolderViewProps {
  folderId: string
  onSelectFile: (fileId: string) => void
  onBack: () => void
}

export function FolderView({ folderId, onSelectFile, onBack }: FolderViewProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortAsc, setSortAsc] = useState(true)
  const [organizeOpen, setOrganizeOpen] = useState(false)

  const folder = folderData[folderId] || { name: "Folder", files: [] }

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between h-14 px-6 border-b border-border">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="h-9 w-9"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Button 
            size="sm" 
            className="gap-2 bg-foreground hover:bg-foreground/90 text-card text-[13px] h-9 px-4 rounded-lg"
          >
            <Plus className="h-4 w-4" />
            New
          </Button>
        </div>
        
        <div className="flex-1 max-w-lg mx-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              className="pl-9 h-9 rounded-lg text-[14px]"
            />
          </div>
        </div>

        <Button 
          variant="ghost" 
          size="sm" 
          className="gap-2 text-muted-foreground hover:text-foreground text-[13px] h-9"
        >
          <UserPlus className="h-4 w-4" />
          Invite members
        </Button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 py-6">
          {/* Breadcrumb + Title */}
          <div className="flex items-center gap-2 mb-6">
            <button onClick={onBack} className="text-[13px] text-muted-foreground hover:text-foreground">
              All files
            </button>
            <span className="text-[13px] text-muted-foreground">/</span>
            <div className="flex items-center gap-2">
              <Folder className="h-4 w-4 text-muted-foreground" />
              <h1 className="text-[18px] font-semibold text-foreground">{folder.name}</h1>
            </div>
            <Button variant="ghost" size="icon" className="h-7 w-7 ml-2">
              <Settings className="h-4 w-4 text-muted-foreground" />
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-1.5 text-[12px] h-7 px-2.5 bg-transparent ml-2"
              onClick={() => setOrganizeOpen(true)}
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Smart Organize
            </Button>
            
            <div className="flex items-center gap-2 ml-auto">
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-2 text-muted-foreground hover:text-foreground text-[13px] h-8"
              >
                <Upload className="h-4 w-4" />
                Upload
                <ChevronDown className="h-3 w-3" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-2 text-muted-foreground hover:text-foreground text-[13px] h-8"
              >
                <FolderPlus className="h-4 w-4" />
                New folder
              </Button>
            </div>
          </div>

          {/* Filters Row */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-1.5 rounded-full bg-card text-foreground text-[12px] h-8 px-3"
              >
                <Clock className="h-3.5 w-3.5" />
                Recents
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-1.5 rounded-full bg-card text-foreground text-[12px] h-8 px-3"
              >
                <Star className="h-3.5 w-3.5" />
                Starred
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-1.5 rounded-full bg-card text-foreground text-[12px] h-8 px-3"
              >
                Extension
                <ChevronDown className="h-3 w-3" />
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-lg border border-border bg-card p-0.5">
                <Button
                  variant={viewMode === "grid" ? "secondary" : "ghost"}
                  size="icon"
                  className={`h-7 w-7 ${viewMode === "grid" ? "bg-secondary" : ""}`}
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "secondary" : "ghost"}
                  size="icon"
                  className={`h-7 w-7 ${viewMode === "list" ? "bg-secondary" : ""}`}
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Sort Header */}
          <div className="flex items-center gap-3 mb-4 pb-2 border-b border-border">
            <input type="checkbox" className="rounded border-border h-4 w-4" />
            <button 
              onClick={() => setSortAsc(!sortAsc)}
              className="flex items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground"
            >
              Name
              {sortAsc ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* Files Grid */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {folder.files.map((file) => (
                <button
                  key={file.id}
                  onClick={() => onSelectFile(file.id)}
                  className="text-left group"
                >
                  <div className="aspect-[4/3] rounded-lg border border-border bg-secondary mb-2 flex items-center justify-center overflow-hidden hover:border-muted-foreground/30 hover:shadow-sm transition-all">
                    {file.thumbnail ? (
                      <div className="w-full h-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center p-3">
                        <div className="text-white text-[10px] font-semibold text-center leading-tight">
                          CoinMarketCap<br />Media Kit<br />Q1 2026
                        </div>
                      </div>
                    ) : (
                      <FileText className="h-10 w-10 text-muted-foreground/50" />
                    )}
                  </div>
                  <div className="text-[13px] font-medium text-foreground truncate">{file.name}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {file.type} · {file.size}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-0.5">
              {folder.files.map((file) => (
                <button
                  key={file.id}
                  onClick={() => onSelectFile(file.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left group"
                >
                  <input type="checkbox" className="rounded border-border h-4 w-4 opacity-0 group-hover:opacity-100" />
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <span className="flex-1 text-[13px] font-medium text-foreground">{file.name}</span>
                  <span className="text-[12px] text-muted-foreground w-12">{file.type}</span>
                  <span className="text-[12px] text-muted-foreground w-20 text-right">{file.size}</span>
                </button>
              ))}
            </div>
          )}

          {/* Empty State */}
          {folder.files.length === 0 && (
            <div className="text-center py-12">
              <Folder className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
              <div className="text-[15px] font-medium text-muted-foreground mb-2">This folder is empty</div>
              <div className="text-[13px] text-muted-foreground">Upload files or create a new folder</div>
            </div>
          )}
        </div>
      </div>

      {/* Smart Organize Modal */}
      <SmartOrganizeModal 
        open={organizeOpen} 
        onOpenChange={setOrganizeOpen}
        folderName={folder.name}
      />
    </div>
  )
}
