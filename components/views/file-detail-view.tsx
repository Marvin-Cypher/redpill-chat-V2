"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  X,
  Download,
  MoreHorizontal,
  Link2,
  FileText,
  ChevronLeft,
  ChevronRight,
  Grid3x3,
  Star,
  Clock,
  ChevronDown,
} from "lucide-react"

const fileContent = `# RedPill 2.0 Documentation Restructure Proposal

## 4 Pillar Structure

| Tab | Focus | Audience |
|-----|-------|----------|
| **Getting Started** | Intro + Quickstart | Everyone |
| **Private ChatGPT** | App users + Pricing | Privacy-focused users, legal, healthcare |
| **Developers** | RedPill API | Developers building with API |
| **How Privacy Works** | Privacy + Security + Confidential AI + Open Source | Trust building |

**Important**: Private ChatGPT only supports **Confidential AI models** (GPU TEE models only, no OpenAI/Anthropic routing)

---

## Existing Pages Audit (38 total)

### KEEP AS-IS (27 pages) - Developer Tab
These pages need no changes, just reorganize under Developer tab:

\`\`\`
✅ authentication.mdx              → developers/authentication.mdx
✅ quickstart.mdx                  → developers/quickstart.mdx

✅ api-reference/overview.mdx      → developers/api-reference/overview.mdx
✅ api-reference/chat-completions.mdx → developers/api-reference/chat-completions.mdx
✅ api-reference/completions.mdx   → developers/api-reference/completions.mdx
✅ api-reference/embeddings.mdx    → developers/api-reference/embeddings.mdx
✅ api-reference/embeddings-models.mdx → developers/api-reference/embeddings-models.mdx
✅ api-reference/models.mdx        → developers/api-reference/models.mdx
✅ api-reference/images.mdx        → developers/api-reference/images.mdx
✅ api-reference/audio.mdx         → developers/api-reference/audio.mdx
✅ api-reference/attestation.mdx   → developers/api-reference/attestation.mdx
✅ api-reference/signature.mdx     → developers/api-reference/signature.mdx

✅ guides/streaming.mdx            → developers/guides/streaming.mdx
✅ guides/function-calling.mdx     → developers/guides/function-calling.mdx
✅ guides/vision.mdx               → developers/guides/vision.mdx
✅ guides/error-handling.mdx       → developers/guides/error-handling.mdx
✅ guides/migration-from-openai.mdx → developers/guides/migration-from-openai.mdx
✅ guides/migration-from-openrouter.mdx → developers/guides/migration-from-openrouter.mdx

✅ integrations/overview.mdx       → developers/integrations/overview.mdx
✅ integrations/openai-sdk.mdx     → developers/integrations/openai-sdk.mdx
✅ integrations/langchain.mdx      → developers/integrations/langchain.mdx
✅ integrations/vercel-ai-sdk.mdx  → developers/integrations/vercel-ai-sdk.mdx
✅ integrations/langfuse.mdx       → developers/integrations/langfuse.mdx
✅ integrations/cherry-studio.mdx  → developers/integrations/cherry-studio.mdx
✅ integrations/vscode-coding-assistants.mdx → developers/integrations/vscode-coding-assistants.mdx

✅ use-cases/mcp-servers.mdx       → developers/use-cases/mcp-servers.mdx
\`\`\`
`

const fileList = [
  { id: "file-1", name: "CMC Media Kit Q1 2026", type: "PPTX", size: "14.31 MB", thumbnail: true },
  { id: "file-2", name: "DOCUMENTATION_PROPOSAL", type: "MD", size: "10.21 KB" },
  { id: "file-3", name: "MODEL_STATUS", type: "MD", size: "4.89 KB" },
  { id: "file-4", name: "README", type: "MD", size: "1.3 KB" },
  { id: "file-5", name: "TEST_MODELS_README", type: "MD", size: "6.28 KB" },
  { id: "file-6", name: "VERIFICATION_UPDATES", type: "MD", size: "6.61 KB" },
]

interface FileDetailViewProps {
  fileId: string
  mode: "split" | "full"
  onClose: () => void
  onSelectFile: (fileId: string) => void
}

export function FileDetailView({ fileId, mode, onClose, onSelectFile }: FileDetailViewProps) {
  const [viewMode] = useState<"grid" | "list">("grid")
  const currentIndex = fileList.findIndex(f => f.id === fileId)
  const currentFile = fileList[currentIndex] || fileList[0]
  
  const goToPrev = () => {
    if (currentIndex > 0) {
      onSelectFile(fileList[currentIndex - 1].id)
    }
  }
  
  const goToNext = () => {
    if (currentIndex < fileList.length - 1) {
      onSelectFile(fileList[currentIndex + 1].id)
    }
  }

  // Full mode - just preview panel
  if (mode === "full") {
    return (
      <div className="flex h-full bg-card">
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-center gap-3 h-14 px-5 border-b border-border">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
              <X className="h-5 w-5 text-muted-foreground" />
            </Button>
            
            {/* File Navigation */}
            <div className="flex items-center gap-1">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8" 
                onClick={goToPrev}
                disabled={currentIndex === 0}
              >
                <ChevronLeft className="h-4 w-4 text-muted-foreground" />
              </Button>
              <span className="text-[12px] text-subtle px-2">
                {currentIndex + 1} / {fileList.length}
              </span>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8" 
                onClick={goToNext}
                disabled={currentIndex === fileList.length - 1}
              >
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>

            <div className="flex-1 min-w-0 ml-2">
              <h2 className="text-[15px] font-semibold text-foreground truncate">{currentFile.name}</h2>
              <div className="text-[11px] text-subtle">
                {currentFile.type} · {currentFile.size} · <span className="text-primary cursor-pointer hover:underline">File info</span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <FileText className="h-4 w-4 text-muted-foreground" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Link2 className="h-4 w-4 text-muted-foreground" />
              </Button>
              <Button variant="outline" size="sm" className="text-[12px] h-8 px-3 bg-transparent">
                Share
              </Button>
              <Button variant="outline" size="sm" className="text-[12px] h-8 px-3 bg-transparent">
                Open
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          </div>

          {/* Download Button */}
          <div className="px-5 py-3 border-b border-border">
            <Button variant="ghost" size="sm" className="gap-2 text-[13px] text-muted-foreground h-8">
              <Download className="h-4 w-4" />
              Download
            </Button>
          </div>

          {/* Content Preview */}
          <div className="flex-1 overflow-auto bg-surface">
            <div className="max-w-3xl mx-auto">
              <div className="font-mono text-[12px] leading-[1.6] p-6 overflow-x-auto">
                {fileContent.split("\n").map((line, i) => (
                  <div key={i} className="flex hover:bg-secondary group min-w-0">
                    <span className="w-8 text-right pr-3 text-subtle select-none flex-shrink-0 font-mono group-hover:text-muted-foreground text-[11px]">
                      {i + 1}
                    </span>
                    <span className="flex-1 whitespace-pre text-foreground overflow-hidden text-ellipsis">
                      {line.includes("✅") ? (
                        <>
                          <span className="text-success">✅</span>
                          {line.replace("✅", "")}
                        </>
                      ) : line.startsWith("#") ? (
                        <span className="text-accent-foreground font-semibold">{line}</span>
                      ) : line.startsWith("|") ? (
                        <span className="text-muted-foreground">{line}</span>
                      ) : line.startsWith("**") ? (
                        <span className="font-semibold">{line}</span>
                      ) : line.startsWith("```") ? (
                        <span className="text-subtle">{line}</span>
                      ) : (
                        line
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Split mode - file grid on left, preview on right
  return (
    <div className="flex h-full bg-card">
      {/* Left Panel - File List */}
      <div className="w-[180px] flex-shrink-0 border-r border-border flex flex-col">
        {/* Filters */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-1.5 rounded-full text-[11px] h-7 px-2.5 bg-transparent"
          >
            <Clock className="h-3 w-3" />
            Recents
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-1.5 rounded-full text-[11px] h-7 px-2.5 bg-transparent"
          >
            <Star className="h-3 w-3" />
            Starred
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-1.5 rounded-full text-[11px] h-7 px-2.5 bg-transparent"
          >
            Extension
            <ChevronDown className="h-2.5 w-2.5" />
          </Button>
          <div className="ml-auto">
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Grid3x3 className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </div>
        
        {/* File List */}
        <div className="flex-1 overflow-y-auto py-1">
          {fileList.map((file) => (
            <button
              key={file.id}
              onClick={() => onSelectFile(file.id)}
              className={`w-full text-left px-3 py-2 flex items-center gap-2 transition-all ${
                file.id === fileId ? "bg-accent" : "hover:bg-secondary"
              }`}
            >
              <div className="w-8 h-8 rounded border border-border bg-surface flex items-center justify-center flex-shrink-0">
                {file.thumbnail ? (
                  <div className="w-full h-full rounded bg-gradient-to-br from-primary to-primary/70" />
                ) : (
                  <FileText className="h-4 w-4 text-subtle" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-medium text-foreground truncate">{file.name}</div>
                <div className="text-[10px] text-subtle">{file.type} · {file.size}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Panel - Preview */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="flex items-center gap-3 h-14 px-5 border-b border-border">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
            <X className="h-5 w-5 text-muted-foreground" />
          </Button>

          <div className="flex-1 min-w-0">
            <h2 className="text-[15px] font-semibold text-foreground truncate">{currentFile.name}</h2>
            <div className="text-[11px] text-subtle">
              {currentFile.type} · {currentFile.size} · <span className="text-primary cursor-pointer hover:underline">File info</span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <FileText className="h-4 w-4 text-muted-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Link2 className="h-4 w-4 text-muted-foreground" />
            </Button>
            <Button variant="outline" size="sm" className="text-[12px] h-8 px-3 bg-transparent">
              Share
            </Button>
            <Button variant="outline" size="sm" className="text-[12px] h-8 px-3 bg-transparent">
              Open
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </div>

        {/* Download Button */}
        <div className="px-5 py-3 border-b border-border">
          <Button variant="ghost" size="sm" className="gap-2 text-[13px] text-muted-foreground h-8">
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>

        {/* Content Preview */}
        <div className="flex-1 overflow-auto bg-surface">
          <div className="font-mono text-[11px] leading-[1.6] p-4 overflow-x-auto">
            {fileContent.split("\n").map((line, i) => (
              <div key={i} className="flex hover:bg-secondary group min-w-0">
                <span className="w-8 text-right pr-3 text-subtle select-none flex-shrink-0 font-mono group-hover:text-muted-foreground text-[10px]">
                  {i + 1}
                </span>
                <span className="flex-1 whitespace-pre text-foreground overflow-hidden text-ellipsis">
                  {line.includes("✅") ? (
                    <>
                      <span className="text-success">✅</span>
                      {line.replace("✅", "")}
                    </>
                  ) : line.startsWith("#") ? (
                    <span className="text-primary font-semibold">{line}</span>
                  ) : line.startsWith("|") ? (
                    <span className="text-muted-foreground">{line}</span>
                  ) : line.startsWith("**") ? (
                    <span className="font-semibold">{line}</span>
                  ) : line.startsWith("```") ? (
                    <span className="text-subtle">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
