"use client"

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
} from "lucide-react"

interface TasksViewProps {
  taskId?: string | null
  onSelectTask?: (id: string) => void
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

export function TasksView({ taskId, onSelectTask }: TasksViewProps) {
  const [message, setMessage] = useState("")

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

  // Task Detail View
  return (
    <div className="flex h-full bg-background">
      {/* Left: Task Transcript */}
      <div className="flex-1 flex flex-col bg-card border-r border-border min-w-0">
        <div className="flex items-center justify-between h-11 px-4 border-b border-border flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-medium text-foreground">Manus 1.6</span>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="flex items-center gap-0.5">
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

        <ScrollArea className="flex-1">
          <div className="p-5 max-w-xl">
            <div className="mb-6">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                  <span className="text-[11px] font-semibold text-primary">M</span>
                </div>
                <span className="text-[13px] font-semibold text-foreground">manus</span>
                <span className="text-[12px] text-muted-foreground">Wednesday</span>
              </div>

              <div className="space-y-3 text-[13px] leading-relaxed text-foreground">
                <p>
                  {"I found the Phala contract files related to Hashforest in your Google Drive! Here are the main contract documents I've retrieved for you:"}
                </p>

                <div>
                  <h3 className="font-semibold mb-2.5">Primary Contracts:</h3>
                  <ol className="list-decimal list-inside space-y-2 text-[13px]">
                    {primaryContracts.map((contract, i) => (
                      <li key={i}>
                        <strong>{contract.title}</strong> - {contract.description}
                      </li>
                    ))}
                  </ol>
                </div>

                <p>
                  {"I've also created a comprehensive summary document listing all Phala/Hashforest related files."}
                </p>

                <p>All the key contract files are now attached for your review.</p>

                {/* Attachments - Responsive grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-4">
                  {attachments.slice(0, 4).map((attachment, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 p-2 rounded-lg border border-border bg-card hover:bg-secondary transition-colors cursor-pointer"
                    >
                      <div className={`w-7 h-7 rounded flex items-center justify-center flex-shrink-0 ${
                        attachment.icon === "pdf" ? "bg-red-100 text-red-600" : "bg-primary/10 text-primary"
                      }`}>
                        <FileIcon className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-medium text-foreground truncate">{attachment.name}</div>
                        <div className="text-[9px] text-muted-foreground">{attachment.type} · {attachment.size}</div>
                      </div>
                    </div>
                  ))}
                  <button className="flex items-center gap-2 p-2 rounded-lg border border-border bg-card hover:bg-secondary col-span-1 sm:col-span-2">
                    <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-[11px] text-muted-foreground">View all files in this task</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 mt-4 text-primary">
                  <Check className="h-4 w-4" />
                  <span className="text-[13px] font-medium">Task completed</span>
                </div>

                <div className="flex items-center gap-3 mt-2">
                  <span className="text-[12px] text-muted-foreground">How was this result?</span>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-3.5 w-3.5 text-border hover:text-amber-400 cursor-pointer" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Follow-ups */}
            <div className="mt-6">
              <h4 className="text-[12px] text-muted-foreground mb-2">Suggested follow-ups</h4>
              <div className="space-y-1.5">
                {followUps.map((followUp, i) => (
                  <button
                    key={i}
                    className="w-full flex items-start gap-2.5 p-2.5 rounded-lg border border-border bg-card hover:bg-secondary text-left"
                  >
                    <div className="w-4 h-4 rounded-full border border-border flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ArrowRight className="h-2.5 w-2.5 text-muted-foreground" />
                    </div>
                    <span className="text-[12px] text-muted-foreground leading-relaxed">{followUp}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>

        <div className="p-3 border-t border-border flex-shrink-0">
          <div className="flex items-center gap-2 mb-1.5">
            <Paperclip className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-[11px] text-muted-foreground">Attach files</span>
          </div>
          <div className="relative">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Send message to Manus"
              className="pr-10 h-9 rounded-lg text-[13px]"
            />
            <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7">
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </div>
        </div>
      </div>

      {/* Right: Terminal Panel - Responsive width */}
      <div className="w-[280px] lg:w-[380px] flex flex-col bg-slate-900 flex-shrink-0 overflow-hidden">
        <div className="flex items-center justify-between h-11 px-3 border-b border-slate-700 bg-slate-800 flex-shrink-0">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-slate-400" />
            <span className="text-[12px] font-medium text-white">{"Manus's Computer"}</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono truncate ml-2">main</span>
        </div>

        <ScrollArea className="flex-1 p-3">
          <div className="font-mono text-[10px] leading-[1.6] overflow-x-auto">
            <div className="text-emerald-400 mb-1 whitespace-nowrap">
              ubuntu@sandbox:~ $ ls -lh /home/ubuntu/*.{`{pdf,docx}`}
            </div>
            <div className="text-slate-300 space-y-0.5">
              <div className="whitespace-nowrap">-rw-rw-r-- 1 ubuntu  11K May 7 /home/ubuntu/Copy_<span className="text-amber-400">Hashforest</span>_1.docx</div>
              <div className="whitespace-nowrap">-rw-rw-r-- 1 ubuntu 387K May 7 /home/ubuntu/Copy_<span className="text-amber-400">Hashforest</span>_2.docx</div>
              <div className="whitespace-nowrap">-rw-rw-r-- 1 ubuntu  49K Mar 15 /home/ubuntu/<span className="text-amber-400">HashForest</span>_Internal.docx</div>
              <div className="whitespace-nowrap">-rw-rw-r-- 1 ubuntu 413K May 3 /home/ubuntu/<span className="text-red-400">W3F</span>_Grants_<span className="text-amber-400">Hashforests</span>.pdf</div>
            </div>
            <div className="text-emerald-400 mt-2">
              ubuntu@sandbox:~ $
            </div>
          </div>
        </ScrollArea>

        <div className="border-t border-slate-700 bg-slate-800 p-3 flex-shrink-0">
          <div className="flex items-center gap-2 mb-2">
            <Button variant="ghost" size="icon" className="h-5 w-5 text-slate-500 hover:text-white hover:bg-slate-700">
              <SkipBack className="h-2.5 w-2.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-5 w-5 text-slate-500 hover:text-white hover:bg-slate-700">
              <SkipForward className="h-2.5 w-2.5" />
            </Button>
            <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full w-full bg-emerald-500" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
            <Check className="h-3 w-3" />
            <span>Retrieve and deliver the file to user</span>
          </div>
        </div>
      </div>
    </div>
  )
}
