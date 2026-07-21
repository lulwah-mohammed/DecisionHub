import { useState, type RefObject } from 'react'
import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas-pro'
import { Download, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ExportButtonProps {
  targetRef: RefObject<HTMLDivElement | null>
  datasetName: string
}

interface BlockRange {
  top: number
  bottom: number
}

function collectBlockRanges(container: HTMLElement, scale: number): BlockRange[] {
  const containerTop = container.getBoundingClientRect().top
  const blocks = Array.from(container.querySelectorAll<HTMLElement>('[data-pdf-block]'))

  return blocks
    .map((el) => {
      const rect = el.getBoundingClientRect()
      return {
        top: (rect.top - containerTop) * scale,
        bottom: (rect.bottom - containerTop) * scale,
      }
    })
    .sort((a, b) => a.top - b.top)
}

/** Moves a naive page break earlier if it would land inside a block, so no card, chart, or line of text is split across pages. */
function findSafeBreak(currentY: number, idealBreak: number, blocks: BlockRange[]): number {
  for (const block of blocks) {
    if (idealBreak > block.top && idealBreak < block.bottom) {
      return block.top > currentY ? block.top : idealBreak
    }
  }
  return idealBreak
}

export function ExportButton({ targetRef, datasetName }: ExportButtonProps) {
  const [exporting, setExporting] = useState(false)

  async function handleExport() {
    const node = targetRef.current
    if (!node || exporting) return

    setExporting(true)
    try {
      const scale = 2
      const canvas = await html2canvas(node, { scale, backgroundColor: '#ffffff' })
      const blocks = collectBlockRanges(node, scale)

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' })
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = pageWidth
      const canvasPxPerPt = canvas.width / imgWidth
      const pageHeightPx = pageHeight * canvasPxPerPt

      let currentY = 0
      let firstPage = true

      while (currentY < canvas.height) {
        const idealBreak = Math.min(currentY + pageHeightPx, canvas.height)
        const actualBreak =
          idealBreak >= canvas.height ? canvas.height : findSafeBreak(currentY, idealBreak, blocks)
        const sliceHeightPx = Math.max(actualBreak - currentY, 1)

        const sliceCanvas = document.createElement('canvas')
        sliceCanvas.width = canvas.width
        sliceCanvas.height = sliceHeightPx
        const ctx = sliceCanvas.getContext('2d')
        if (!ctx) break
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height)
        ctx.drawImage(canvas, 0, currentY, canvas.width, sliceHeightPx, 0, 0, canvas.width, sliceHeightPx)

        const sliceHeightPt = sliceHeightPx / canvasPxPerPt
        if (!firstPage) pdf.addPage()
        pdf.addImage(sliceCanvas.toDataURL('image/png'), 'PNG', 0, 0, imgWidth, sliceHeightPt)
        firstPage = false

        currentY += sliceHeightPx
      }

      const fileName = `${datasetName.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-executive-report.pdf`
      pdf.save(fileName)
    } finally {
      setExporting(false)
    }
  }

  return (
    <Button onClick={() => void handleExport()} disabled={exporting}>
      {exporting ? <Loader2 className="animate-spin" /> : <Download />}
      {exporting ? 'Generating PDF…' : 'Export Executive Report'}
    </Button>
  )
}
