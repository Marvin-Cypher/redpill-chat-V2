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
  Eye,
  Sparkles,
  Link2,
  FileOutput,
  MoreHorizontal,
  Pin,
  Share2,
} from "lucide-react"
import { SmartOrganizeModal } from "@/components/smart-organize-modal"

const suggestedFiles = [
  { id: "1", name: "CMC Media Kit Q1 2026", type: "PPTX", source: "Dropbox", thumbnail: true },
]

const allFiles = [
  { id: "1", name: "CMC Media Kit Q1 2026", type: "PPTX", size: "14.31 MB", thumbnail: true },
  { id: "2", name: "DOCUMENTATION_PROPOSAL", type: "MD", size: "10.21 KB" },
  { id: "3", name: "MODEL_STATUS", type: "MD", size: "4.89 KB" },
  { id: "4", name: "README", type: "MD", size: "1.3 KB" },
  { id: "5", name: "TEST_MODELS_README", type: "MD", size: "6.28 KB" },
  { id: "6", name: "VERIFICATION...PDATES_NEEDED", type: "MD", size: "6.61 KB" },
  { id: "7", name: "WORK_COMPLETED_2025-11-13", type: "MD", size: "10.04 KB" },
]

interface FilesHomeViewProps {
  onSelectFile: (fileId: string) => void
}

export function FilesHomeView({ onSelectFile }: FilesHomeViewProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortAsc, setSortAsc] = useState(true)
  const [activeFilter, setActiveFilter] = useState<"all" | "docs" | "outputs" | "links">("all")
  const [organizeOpen, setOrganizeOpen] = useState(false)

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between h-14 px-6 border-b border-border">
        <Button 
          size="sm" 
          className="gap-2 bg-foreground hover:bg-foreground/90 text-background text-[13px] h-9 px-4 rounded-lg"
        >
          <Plus className="h-4 w-4" />
          New
        </Button>
        
        <div className="flex-1 max-w-lg mx-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-subtle" />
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
          {/* Title Row */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <h1 className="text-[18px] font-semibold text-foreground">Library</h1>
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-1.5 text-[12px] h-7 px-2.5 bg-transparent"
                onClick={() => setOrganizeOpen(true)}
              >
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Smart Organize
              </Button>
            </div>
            <div className="flex items-center gap-2">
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
          <p className="text-[12px] text-muted-foreground mb-6">Available to all tasks and workspaces (with your control)</p>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1 mb-4 border-b border-border">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-2 text-[12px] font-medium border-b-2 transition-colors ${
                activeFilter === "all" 
                  ? "border-primary text-foreground" 
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveFilter("docs")}
              className={`px-3 py-2 text-[12px] font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
                activeFilter === "docs" 
                  ? "border-primary text-foreground" 
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileText className="h-3 w-3" />
              Docs
            </button>
            <button
              onClick={() => setActiveFilter("outputs")}
              className={`px-3 py-2 text-[12px] font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
                activeFilter === "outputs" 
                  ? "border-primary text-foreground" 
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileOutput className="h-3 w-3" />
              Outputs
            </button>
            <button
              onClick={() => setActiveFilter("links")}
              className={`px-3 py-2 text-[12px] font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
                activeFilter === "links" 
                  ? "border-primary text-foreground" 
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Link2 className="h-3 w-3" />
              Links
            </button>
          </div>

          {/* Suggested Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[13px] text-subtle">Suggested for you</span>
              <Eye className="h-3.5 w-3.5 text-subtle" />
            </div>
            <div className="flex gap-3">
              {suggestedFiles.map((file) => (
                <button
                  key={file.id}
                  onClick={() => onSelectFile(file.id)}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors border border-border"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground text-[7px] font-semibold">
                    CMC
                  </div>
                  <div className="text-left">
                    <div className="text-[13px] font-medium text-foreground">{file.name}</div>
                    <div className="text-[11px] text-subtle">{file.type} · {file.source}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Filters Row */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-1.5 rounded-full text-[12px] h-8 px-3 bg-transparent"
              >
                <Clock className="h-3.5 w-3.5" />
                Recents
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-1.5 rounded-full text-[12px] h-8 px-3 bg-transparent"
              >
                <Star className="h-3.5 w-3.5" />
                Starred
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-1.5 rounded-full text-[12px] h-8 px-3 bg-transparent"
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
                  className="h-7 w-7"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "secondary" : "ghost"}
                  size="icon"
                  className="h-7 w-7"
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
              {allFiles.map((file) => (
                <div
                  key={file.id}
                  className="text-left group relative"
                >
                  <button
                    onClick={() => onSelectFile(file.id)}
                    className="w-full"
                  >
                    <div className="aspect-[4/3] rounded-lg border border-border bg-surface mb-2 flex items-center justify-center overflow-hidden hover:border-subtle hover:shadow-sm transition-all relative">
                      {file.thumbnail ? (
                        <div className="w-full h-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center p-3">
                          <div className="text-primary-foreground text-[10px] font-semibold text-center leading-tight">
                            CoinMarketCap<br />Media Kit<br />Q1 2026
                          </div>
                        </div>
                      ) : (
                        <FileText className="h-10 w-10 text-border" />
                      )}
                      {/* Quick Actions Overlay */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                        <button className="p-1.5 bg-white/90 rounded hover:bg-white transition-colors" title="Attach to chat">
                          <Plus className="h-3.5 w-3.5 text-foreground" />
                        </button>
                        <button className="p-1.5 bg-white/90 rounded hover:bg-white transition-colors" title="Pin">
                          <Pin className="h-3.5 w-3.5 text-foreground" />
                        </button>
                        <button className="p-1.5 bg-white/90 rounded hover:bg-white transition-colors" title="More">
                          <MoreHorizontal className="h-3.5 w-3.5 text-foreground" />
                        </button>
                      </div>
                    </div>
                    <div className="text-[13px] font-medium text-foreground truncate">{file.name}</div>
                    <div className="text-[11px] text-subtle">
                      {file.type} · {file.size}
                    </div>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-0.5">
              {allFiles.map((file) => (
                <button
                  key={file.id}
                  onClick={() => onSelectFile(file.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left group"
                >
                  <input type="checkbox" className="rounded border-border h-4 w-4 opacity-0 group-hover:opacity-100" />
                  <FileText className="h-5 w-5 text-subtle" />
                  <span className="flex-1 text-[13px] font-medium text-foreground">{file.name}</span>
                  <span className="text-[12px] text-subtle w-12">{file.type}</span>
                  <span className="text-[12px] text-subtle w-20 text-right">{file.size}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Smart Organize Modal */}
      <SmartOrganizeModal open={organizeOpen} onOpenChange={setOrganizeOpen} />
    </div>
  )
}
