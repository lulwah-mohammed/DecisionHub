import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  size?: 'sm' | 'lg'
}

const textSize = {
  sm: 'text-lg',
  lg: 'text-3xl',
}

export function Logo({ className, size = 'sm' }: LogoProps) {
  return (
    <span className={cn('font-bold tracking-tight text-primary', textSize[size], className)}>
      DecisionHub.
    </span>
  )
}
