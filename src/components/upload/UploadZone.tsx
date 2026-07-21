import { useRef, useState, type DragEvent } from 'react'
import { Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useDatasetStore } from '@/store/useDatasetStore'

export function UploadZone() {
  const loadFromFile = useDatasetStore((state) => state.loadFromFile)
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFile = (file: File | undefined) => {
    if (!file) return
    void loadFromFile(file)
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDragging(false)
    handleFile(event.dataTransfer.files?.[0])
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault()
        setIsDragging(true)
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={cn(
        'flex w-full flex-col items-center gap-3 rounded-xl border border-dashed border-border px-10 py-12 text-center transition-colors',
        isDragging ? 'border-ring bg-primary/10' : 'hover:border-primary/40 hover:bg-primary/5',
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        aria-label="Upload CSV file"
        className="hidden"
        onChange={(event) => handleFile(event.target.files?.[0])}
      />
      <Button
        onClick={() => inputRef.current?.click()}
        size="lg"
        className="gap-2 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
      >
        <Upload />
        Upload Dataset
      </Button>
      <p className="text-sm text-muted-foreground">or drag and drop a .csv file here</p>
    </div>
  )
}
