"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Upload, FileText, X, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface CSVFile {
  name: string
  size: number
  content: string
  status: "uploading" | "success" | "error"
}

interface CSVUploaderProps {
  onFilesUploaded: (files: CSVFile[]) => void
}

export function CSVUploader({ onFilesUploaded }: CSVUploaderProps) {
  const [files, setFiles] = useState<CSVFile[]>([])
  const [isDragOver, setIsDragOver] = useState(false)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)

    const droppedFiles = Array.from(e.dataTransfer.files)
    processFiles(droppedFiles)
  }, [])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files)
      processFiles(selectedFiles)
    }
  }, [])

  const processFiles = (fileList: File[]) => {
    const csvFiles = fileList.filter((file) => file.name.endsWith(".csv"))

    csvFiles.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        const newFile: CSVFile = {
          name: file.name,
          size: file.size,
          content,
          status: "success",
        }

        setFiles((prev) => {
          const updated = [...prev, newFile]
          onFilesUploaded(updated)
          return updated
        })
      }
      reader.readAsText(file)
    })
  }

  const removeFile = (fileName: string) => {
    setFiles((prev) => {
      const updated = prev.filter((f) => f.name !== fileName)
      onFilesUploaded(updated)
      return updated
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="w-5 h-5" />
          Upload CSV Files
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"
          }`}
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragOver(true)
          }}
          onDragLeave={() => setIsDragOver(false)}
        >
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Drop your CSV files here</h3>
          <p className="text-muted-foreground mb-4">Or click to browse and select multiple CSV files</p>
          <Button asChild>
            <label className="cursor-pointer">
              <input type="file" multiple accept=".csv" className="hidden" onChange={handleFileInput} />
              Choose Files
            </label>
          </Button>
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium">Uploaded Files ({files.length})</h4>
            {files.map((file) => (
              <div key={file.name} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="font-medium text-sm">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => removeFile(file.name)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
