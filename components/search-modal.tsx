"use client"

import { useState } from "react"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import {
  FileText,
  ArrowUpDown,
  Settings,
  Globe,
  Calendar,
  ArrowUpRight,
  Users,
  FileIcon,
  Wrench,
} from "lucide-react"

interface SearchModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const todayResults = [
  { id: "1", title: "Load Test Benchmark Report", type: "file" },
  { id: "2", title: "RedPill: The Privacy-First Alternative to ChatGPT and Google ...", type: "article", path: "The Website Content Da... / Blog P..." },
]

const yesterdayResults = [
  { id: "3", title: "Phala Partnership Activity Report", emoji: "📊", path: "General / ... / Sales & Customer Success" },
  { id: "4", title: "phala-weekly-partnership-report-2026-01-22", type: "file", path: "General / ... / Phala Partnership Activity Report" },
  { id: "5", title: "phala-weekly-partnership-report-2026-01-22", type: "file", path: "General / ... / Phala Partnership Activity Report" },
  { id: "6", title: "Cloud Weekly Deployment Analysis", emoji: "🔧", path: "General / ... / Sales & Customer Success" },
  { id: "7", title: "Cloud Feedback & Features", type: "file", path: "General / ... / Cloud Product" },
  { id: "8", title: "Skill: Mindmap & Timeline & Summary", type: "file", path: "General / ... / Tasks" },
  { id: "9", title: "Skill: Chart / Table", type: "file", path: "General / ... / Tasks" },
  { id: "10", title: "New page", type: "file", path: "General / ... / Tasks" },
]

export function SearchModal({ open, onOpenChange }: SearchModalProps) {
  const [query, setQuery] = useState("")

  const getIcon = (item: { type?: string; emoji?: string }) => {
    if (item.emoji) return <span className="text-[14px]">{item.emoji}</span>
    switch (item.type) {
      case "article":
        return <Globe className="h-4 w-4 text-[#999]" />
      default:
        return <FileText className="h-4 w-4 text-[#999]" />
    }
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <Command className="rounded-xl border-none shadow-2xl bg-white overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E8E6E1]">
          <div className="w-5 h-5 rounded-full border border-[#E0E0E0] flex items-center justify-center">
            <svg className="h-3 w-3 text-[#999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <CommandInput
            placeholder="Search or ask a question in Phala Network..."
            value={query}
            onValueChange={setQuery}
            className="border-none focus:ring-0 text-[15px] placeholder:text-[#999] h-auto p-0"
          />
          <button className="w-6 h-6 rounded-full border border-[#E0E0E0] flex items-center justify-center hover:bg-[#F5F5F5]">
            <Settings className="h-3.5 w-3.5 text-[#999]" />
          </button>
        </div>
        
        {/* Filters */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[#E8E6E1]">
          <button className="flex items-center gap-1.5 text-[12px] text-[#666] hover:text-[#1A1A1A] px-2.5 py-1.5 rounded-md hover:bg-[#F5F4F2] transition-colors">
            <ArrowUpDown className="h-3 w-3" />
            Sort
          </button>
          <button className="flex items-center gap-1.5 text-[12px] text-[#666] hover:text-[#1A1A1A] px-2.5 py-1.5 rounded-md hover:bg-[#F5F4F2] transition-colors">
            <span className="font-medium">Aa</span> Title only
          </button>
          <button className="flex items-center gap-1.5 text-[12px] text-[#666] hover:text-[#1A1A1A] px-2.5 py-1.5 rounded-md hover:bg-[#F5F4F2] transition-colors">
            <Users className="h-3 w-3" />
            Created by
          </button>
          <button className="flex items-center gap-1.5 text-[12px] text-[#666] hover:text-[#1A1A1A] px-2.5 py-1.5 rounded-md hover:bg-[#F5F4F2] transition-colors">
            <Users className="h-3 w-3" />
            Teamspace
          </button>
          <button className="flex items-center gap-1.5 text-[12px] text-[#666] hover:text-[#1A1A1A] px-2.5 py-1.5 rounded-md hover:bg-[#F5F4F2] transition-colors">
            <FileIcon className="h-3 w-3" />
            In
          </button>
          <button className="flex items-center gap-1.5 text-[12px] text-[#666] hover:text-[#1A1A1A] px-2.5 py-1.5 rounded-md hover:bg-[#F5F4F2] transition-colors">
            <Calendar className="h-3 w-3" />
            Date
          </button>
        </div>
        
        <CommandList className="max-h-[420px] px-2 py-2">
          <CommandEmpty className="py-6 text-center text-[14px] text-[#888]">No results found.</CommandEmpty>

          <CommandGroup heading={<span className="text-[12px] font-medium text-[#888] px-2">Today</span>}>
            {todayResults.map((item) => (
              <CommandItem 
                key={item.id} 
                className="flex items-center gap-3 py-2.5 px-3 cursor-pointer rounded-lg hover:bg-[#F5F4F2] transition-colors group"
              >
                {getIcon(item)}
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-medium text-[#1A1A1A] truncate">{item.title}</div>
                  {item.path && (
                    <div className="text-[12px] text-[#888] truncate mt-0.5">— {item.path}</div>
                  )}
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#999] opacity-0 group-hover:opacity-100 transition-opacity" />
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator className="my-2 bg-[#E8E6E1]" />

          <CommandGroup heading={<span className="text-[12px] font-medium text-[#888] px-2">Yesterday</span>}>
            {yesterdayResults.map((item) => (
              <CommandItem 
                key={item.id} 
                className="flex items-center gap-3 py-2.5 px-3 cursor-pointer rounded-lg hover:bg-[#F5F4F2] transition-colors group"
              >
                {getIcon(item)}
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-medium text-[#1A1A1A] truncate">{item.title}</div>
                  {item.path && (
                    <div className="text-[12px] text-[#888] truncate mt-0.5">— {item.path}</div>
                  )}
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#999] opacity-0 group-hover:opacity-100 transition-opacity" />
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-[#E8E6E1] bg-[#FAFAFA]">
          <div className="flex items-center gap-1.5 text-[11px] text-[#888]">
            <kbd className="px-1.5 py-0.5 bg-white border border-[#E0E0E0] rounded text-[10px] font-mono">⌘</kbd>
            <kbd className="px-1.5 py-0.5 bg-white border border-[#E0E0E0] rounded text-[10px] font-mono">↵</kbd>
            <span className="ml-1">Open in new tab</span>
          </div>
          <button className="hover:text-[#1A1A1A] text-[#888]">
            <Settings className="h-3.5 w-3.5" />
          </button>
        </div>
      </Command>
    </CommandDialog>
  )
}
