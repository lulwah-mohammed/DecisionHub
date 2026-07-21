import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useDatasetStore } from '@/store/useDatasetStore'

export function DatasetPicker() {
  const loadDemoDataset = useDatasetStore((state) => state.loadDemoDataset)

  return (
    <Button
      variant="outline"
      size="lg"
      className="gap-2 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
      onClick={() => void loadDemoDataset()}
    >
      <Sparkles />
      Explore Demo Dataset
    </Button>
  )
}
