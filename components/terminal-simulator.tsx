"use client"

import { useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Monitor, Maximize2, SkipBack, SkipForward } from "lucide-react"

interface TerminalLine {
  type: "command" | "output" | "success" | "error"
  text: string
  highlight?: string
}

interface TerminalSimulatorProps {
  title?: string
  lines: TerminalLine[]
  currentStep?: number
  totalSteps?: number
  onStepChange?: (step: number) => void
  isLive?: boolean
}

export function TerminalSimulator({ 
  title = "Agent's Computer",
  lines,
  currentStep = 0,
  totalSteps = 0,
  onStepChange,
  isLive = false,
}: TerminalSimulatorProps) {
  const [isMaximized, setIsMaximized] = useState(false)

  const highlightText = (text: string, highlight?: string) => {
    if (!highlight) return text
    
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'))
    return parts.map((part, i) => 
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span key={i} className="text-amber-400">{part}</span>
      ) : part
    )
  }

  return (
    <div className="h-full flex flex-col bg-slate-900">
      {/* Terminal Header */}
      <div className="flex items-center justify-between h-11 px-3 border-b border-slate-700 bg-slate-800 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Monitor className="h-4 w-4 text-slate-400" />
          <span className="text-[12px] font-medium text-white">{title}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-slate-500 font-mono">main</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-slate-400 hover:text-white hover:bg-slate-700"
            onClick={() => setIsMaximized(!isMaximized)}
          >
            <Maximize2 className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {/* Terminal Content */}
      <ScrollArea className="flex-1">
        <div className="p-3 font-mono text-[10px] leading-[1.6]">
          {lines.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap break-all">
              {line.type === "command" && (
                <span className="text-emerald-400">{highlightText(line.text, line.highlight)}</span>
              )}
              {line.type === "output" && (
                <span className="text-slate-300">{highlightText(line.text, line.highlight)}</span>
              )}
              {line.type === "success" && (
                <span className="text-emerald-400">{highlightText(line.text, line.highlight)}</span>
              )}
              {line.type === "error" && (
                <span className="text-red-400">{highlightText(line.text, line.highlight)}</span>
              )}
            </div>
          ))}
          {isLive && (
            <div className="inline-block w-2 h-4 bg-emerald-400 animate-pulse ml-1" />
          )}
        </div>
      </ScrollArea>

      {/* Terminal Controls */}
      {totalSteps > 0 && (
        <div className="border-t border-slate-700 bg-slate-800 p-3 flex-shrink-0">
          <div className="flex items-center gap-2 mb-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-5 w-5 text-slate-500 hover:text-white hover:bg-slate-700"
              disabled={currentStep === 0}
              onClick={() => onStepChange?.(Math.max(0, currentStep - 1))}
            >
              <SkipBack className="h-2.5 w-2.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-5 w-5 text-slate-500 hover:text-white hover:bg-slate-700"
              disabled={currentStep >= totalSteps - 1}
              onClick={() => onStepChange?.(Math.min(totalSteps - 1, currentStep + 1))}
            >
              <SkipForward className="h-2.5 w-2.5" />
            </Button>
            <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all" 
                style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
              />
            </div>
            {isLive && (
              <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                live
              </span>
            )}
          </div>
          <div className="text-[11px] text-slate-400">
            Step {currentStep + 1} / {totalSteps}
          </div>
        </div>
      )}
    </div>
  )
}
