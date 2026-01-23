"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { NewAIView } from "@/components/views/new-ai-view"
import { NewKnowledgeView } from "@/components/views/new-knowledge-view"
import { FilesHomeView } from "@/components/views/files-home-view"
import { FileDetailView } from "@/components/views/file-detail-view"
import { FolderView } from "@/components/views/folder-view"
import { KnowledgeHomeView } from "@/components/views/knowledge-home-view"
import { KnowledgeSpaceView } from "@/components/views/knowledge-space-view"
import { TasksView } from "@/components/views/tasks-view"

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

export default function HomePage() {
  const [currentView, setCurrentView] = useState<View>("workspace")
  const [selectedWorkspace, setSelectedWorkspace] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null)
  const [selectedTask, setSelectedTask] = useState<string | null>(null)

  const handleViewChange = (view: View) => {
    // When switching to tasks, auto-select first task and show detail
    if (view === "tasks") {
      setSelectedTask("1")
      setCurrentView("tasks-detail")
    } else {
      setCurrentView(view)
    }
  }

  const renderView = () => {
    switch (currentView) {
      case "new":
        return (
          <NewAIView 
            onCreateWorkspace={() => setCurrentView("new-workspace")}
            onCreateTask={() => {
              setSelectedTask(null)
              setCurrentView("tasks")
            }}
            onSelectChat={(chatId) => {
              setSelectedTask(chatId)
              setCurrentView("tasks-detail")
            }}
            onSelectTask={(taskId) => {
              setSelectedTask(taskId)
              setCurrentView("tasks-detail")
            }}
            onSelectFile={(fileId) => {
              setSelectedFile(fileId)
              setCurrentView("vault-files-detail")
            }}
          />
        )
      case "new-workspace":
        return (
          <NewKnowledgeView 
            onBack={() => setCurrentView("workspace")}
            onCreate={(workspaceId) => {
              setSelectedWorkspace(workspaceId)
              setCurrentView("workspace-detail")
            }}
          />
        )
      case "vault-files":
        return (
          <FilesHomeView
            onSelectFile={(fileId) => {
              setSelectedFile(fileId)
              setCurrentView("vault-files-detail")
            }}
          />
        )
      case "vault-files-detail":
        return (
          <FileDetailView
            fileId={selectedFile || ""}
            mode="split"
            onClose={() => {
              setSelectedFile(null)
              setCurrentView("vault-files")
            }}
            onSelectFile={(fileId) => {
              setSelectedFile(fileId)
            }}
          />
        )
      case "vault-files-detail-full":
        return (
          <FileDetailView
            fileId={selectedFile || ""}
            mode="full"
            onClose={() => {
              setSelectedFile(null)
              setCurrentView("vault-files")
            }}
            onSelectFile={(fileId) => {
              setSelectedFile(fileId)
            }}
          />
        )
      case "vault-files-folder":
        return (
          <FolderView
            folderId={selectedFolder || ""}
            onSelectFile={(fileId) => {
              setSelectedFile(fileId)
              setCurrentView("vault-files-detail")
            }}
            onBack={() => {
              setSelectedFolder(null)
              setCurrentView("vault-files")
            }}
          />
        )
      case "workspace":
        return (
          <KnowledgeHomeView
            onSelectNotebook={(id) => {
              setSelectedWorkspace(id)
              setCurrentView("workspace-detail")
            }}
            onCreateNew={() => setCurrentView("new-workspace")}
          />
        )
      case "workspace-detail":
        return (
          <KnowledgeSpaceView 
            notebookId={selectedWorkspace || ""} 
            onBack={() => setCurrentView("workspace")}
            onSelectFile={(fileId) => {
              setSelectedFile(fileId)
              setCurrentView("vault-files-detail")
            }}
          />
        )
      case "tasks":
      case "tasks-detail":
        return (
          <TasksView
            taskId={selectedTask}
            onSelectTask={(id) => {
              setSelectedTask(id)
              setCurrentView("tasks-detail")
            }}
            onSelectFile={(fileId) => {
              setSelectedFile(fileId)
              setCurrentView("vault-files-detail")
            }}
          />
        )
      default:
        return <KnowledgeHomeView onSelectNotebook={() => {}} onCreateNew={() => {}} />
    }
  }

  return (
    <AppShell
      currentView={currentView}
      onViewChange={handleViewChange}
      selectedWorkspace={selectedWorkspace}
      onSelectWorkspace={setSelectedWorkspace}
      selectedFile={selectedFile}
      onSelectFile={setSelectedFile}
      selectedFolder={selectedFolder}
      onSelectFolder={setSelectedFolder}
      selectedTask={selectedTask}
      onSelectTask={setSelectedTask}
    >
      {renderView()}
    </AppShell>
  )
}
