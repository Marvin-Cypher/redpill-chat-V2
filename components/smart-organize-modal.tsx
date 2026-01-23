"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Sparkles,
  FileText,
  Folder,
  Check,
  Loader2,
  ArrowRight,
} from "lucide-react"

interface SmartOrganizeModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  folderName?: string // If organizing within a specific folder
}

type Step = "idle" | "scanning" | "categorizing" | "organizing" | "complete"

const mockFiles = [
  { id: "1", name: "Q1_2026_Report.pdf", category: null },
  { id: "2", name: "meeting_notes_jan.md", category: null },
  { id: "3", name: "budget_spreadsheet.xlsx", category: null },
  { id: "4", name: "product_roadmap.pptx", category: null },
  { id: "5", name: "api_documentation.md", category: null },
  { id: "6", name: "user_research_findings.pdf", category: null },
  { id: "7", name: "competitor_analysis.docx", category: null },
  { id: "8", name: "design_mockups_v2.fig", category: null },
  { id: "9", name: "test_results_summary.md", category: null },
  { id: "10", name: "onboarding_guide.pdf", category: null },
]

const suggestedCategories = [
  { id: "reports", name: "Reports & Analytics", icon: "📊", color: "bg-blue-500/10 border-blue-500/20 text-blue-600" },
  { id: "docs", name: "Documentation", icon: "📝", color: "bg-emerald-500/10 border-emerald-500/20 text-emerald-600" },
  { id: "meetings", name: "Meeting Notes", icon: "🗓️", color: "bg-purple-500/10 border-purple-500/20 text-purple-600" },
  { id: "design", name: "Design Assets", icon: "🎨", color: "bg-pink-500/10 border-pink-500/20 text-pink-600" },
  { id: "research", name: "Research", icon: "🔬", color: "bg-amber-500/10 border-amber-500/20 text-amber-600" },
]

const fileToCategory: Record<string, string> = {
  "1": "reports",
  "2": "meetings",
  "3": "reports",
  "4": "docs",
  "5": "docs",
  "6": "research",
  "7": "research",
  "8": "design",
  "9": "docs",
  "10": "docs",
}

export function SmartOrganizeModal({ open, onOpenChange, folderName }: SmartOrganizeModalProps) {
  const [step, setStep] = useState<Step>("idle")
  const [scannedCount, setScannedCount] = useState(0)
  const [categorizedFiles, setCategorizedFiles] = useState<Record<string, string>>({})
  const [organizedCount, setOrganizedCount] = useState(0)
  const [currentFile, setCurrentFile] = useState<string | null>(null)

  const resetState = useCallback(() => {
    setStep("idle")
    setScannedCount(0)
    setCategorizedFiles({})
    setOrganizedCount(0)
    setCurrentFile(null)
  }, [])

  useEffect(() => {
    if (!open) {
      resetState()
    }
  }, [open, resetState])

  const startOrganize = async () => {
    // Step 1: Scanning
    setStep("scanning")
    for (let i = 0; i < mockFiles.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 150))
      setScannedCount(i + 1)
      setCurrentFile(mockFiles[i].name)
    }

    // Step 2: Categorizing
    setStep("categorizing")
    await new Promise(resolve => setTimeout(resolve, 500))
    const newCategorized: Record<string, string> = {}
    for (const file of mockFiles) {
      await new Promise(resolve => setTimeout(resolve, 200))
      newCategorized[file.id] = fileToCategory[file.id]
      setCategorizedFiles({ ...newCategorized })
      setCurrentFile(file.name)
    }

    // Step 3: Organizing
    setStep("organizing")
    for (let i = 0; i < mockFiles.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 100))
      setOrganizedCount(i + 1)
      setCurrentFile(mockFiles[i].name)
    }

    // Complete
    setStep("complete")
    setCurrentFile(null)
  }

  const getCategoryForFile = (fileId: string) => {
    const catId = categorizedFiles[fileId]
    return suggestedCategories.find(c => c.id === catId)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Smart Organize
            {folderName && <span className="text-muted-foreground font-normal">- {folderName}</span>}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto">
          {step === "idle" && (
            <div className="py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-[16px] font-semibold text-foreground mb-2">
                Let AI organize your files
              </h3>
              <p className="text-[13px] text-muted-foreground mb-6 max-w-sm mx-auto">
                We'll scan your files, suggest smart categories, and automatically organize everything for you.
              </p>
              <div className="flex flex-col gap-2 max-w-xs mx-auto text-left mb-6">
                <div className="flex items-center gap-3 text-[12px] text-muted-foreground">
                  <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-foreground font-medium">1</div>
                  Scan all files and analyze content
                </div>
                <div className="flex items-center gap-3 text-[12px] text-muted-foreground">
                  <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-foreground font-medium">2</div>
                  Create smart category folders
                </div>
                <div className="flex items-center gap-3 text-[12px] text-muted-foreground">
                  <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-foreground font-medium">3</div>
                  Move files to matching categories
                </div>
              </div>
              <Button onClick={startOrganize} size="lg" className="gap-2">
                <Sparkles className="h-4 w-4" />
                Start Organizing
              </Button>
            </div>
          )}

          {step === "scanning" && (
            <div className="py-6">
              <div className="flex items-center gap-3 mb-4">
                <Loader2 className="h-5 w-5 text-primary animate-spin" />
                <span className="text-[14px] font-medium text-foreground">Scanning files...</span>
                <span className="text-[13px] text-muted-foreground ml-auto">{scannedCount}/{mockFiles.length}</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden mb-4">
                <div 
                  className="h-full bg-primary transition-all duration-150"
                  style={{ width: `${(scannedCount / mockFiles.length) * 100}%` }}
                />
              </div>
              <div className="bg-secondary/50 rounded-lg p-3 text-[12px] text-muted-foreground">
                <span className="text-foreground">Analyzing:</span> {currentFile}
              </div>
              <div className="mt-4 space-y-1 max-h-[200px] overflow-y-auto">
                {mockFiles.slice(0, scannedCount).map((file, i) => (
                  <div 
                    key={file.id} 
                    className="flex items-center gap-2 text-[12px] text-muted-foreground animate-in fade-in slide-in-from-bottom-2 duration-200"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <Check className="h-3 w-3 text-emerald-500" />
                    <FileText className="h-3.5 w-3.5" />
                    {file.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === "categorizing" && (
            <div className="py-6">
              <div className="flex items-center gap-3 mb-4">
                <Loader2 className="h-5 w-5 text-primary animate-spin" />
                <span className="text-[14px] font-medium text-foreground">Creating categories...</span>
              </div>
              
              {/* Categories being created */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {suggestedCategories.map((cat, i) => (
                  <div
                    key={cat.id}
                    className={`flex items-center gap-2 p-3 rounded-lg border ${cat.color} animate-in fade-in zoom-in-95 duration-300`}
                    style={{ animationDelay: `${i * 200}ms` }}
                  >
                    <span className="text-lg">{cat.icon}</span>
                    <div>
                      <div className="text-[12px] font-medium">{cat.name}</div>
                      <div className="text-[10px] opacity-70">
                        {Object.values(categorizedFiles).filter(c => c === cat.id).length} files
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* File being categorized */}
              {currentFile && (
                <div className="bg-secondary/50 rounded-lg p-3 text-[12px] flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground flex-1 truncate">{currentFile}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  {Object.keys(categorizedFiles).length > 0 && (
                    <span className="text-primary">
                      {suggestedCategories.find(c => c.id === categorizedFiles[mockFiles.find(f => f.name === currentFile)?.id || ""])?.icon}
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          {step === "organizing" && (
            <div className="py-6">
              <div className="flex items-center gap-3 mb-4">
                <Loader2 className="h-5 w-5 text-primary animate-spin" />
                <span className="text-[14px] font-medium text-foreground">Moving files...</span>
                <span className="text-[13px] text-muted-foreground ml-auto">{organizedCount}/{mockFiles.length}</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden mb-4">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-100"
                  style={{ width: `${(organizedCount / mockFiles.length) * 100}%` }}
                />
              </div>

              {/* Visual representation of files moving */}
              <div className="space-y-2">
                {suggestedCategories.map((cat) => {
                  const filesInCat = mockFiles.filter(f => categorizedFiles[f.id] === cat.id)
                  const movedCount = Math.min(organizedCount, filesInCat.length)
                  return (
                    <div key={cat.id} className={`p-3 rounded-lg border ${cat.color}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <Folder className="h-4 w-4" />
                        <span className="text-[12px] font-medium">{cat.name}</span>
                        <span className="text-[10px] opacity-70 ml-auto">{movedCount}/{filesInCat.length}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {filesInCat.slice(0, movedCount).map((file) => (
                          <div 
                            key={file.id}
                            className="flex items-center gap-1 text-[10px] bg-white/50 px-2 py-0.5 rounded animate-in fade-in slide-in-from-left-2"
                          >
                            <FileText className="h-2.5 w-2.5" />
                            {file.name.slice(0, 15)}...
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {step === "complete" && (
            <div className="py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                <Check className="h-8 w-8 text-emerald-500" />
              </div>
              <h3 className="text-[16px] font-semibold text-foreground mb-2">
                Organization complete!
              </h3>
              <p className="text-[13px] text-muted-foreground mb-6">
                {mockFiles.length} files organized into {suggestedCategories.length} categories
              </p>

              {/* Summary */}
              <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto mb-6">
                {suggestedCategories.map((cat) => {
                  const count = Object.values(categorizedFiles).filter(c => c === cat.id).length
                  return (
                    <div key={cat.id} className={`flex items-center gap-2 p-2 rounded-lg border ${cat.color}`}>
                      <span>{cat.icon}</span>
                      <span className="text-[11px] font-medium flex-1">{cat.name}</span>
                      <span className="text-[11px] opacity-70">{count}</span>
                    </div>
                  )
                })}
              </div>

              <Button onClick={() => onOpenChange(false)} size="lg">
                Done
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
