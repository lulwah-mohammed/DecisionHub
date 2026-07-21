import { Compass, FileBarChart, LineChart } from 'lucide-react'
import { Logo } from '@/components/layout/Logo'
import { cn } from '@/lib/utils'

export type PlatformPage = 'overview' | 'commercial' | 'reports'

interface SidebarProps {
  page: PlatformPage
  onNavigate: (page: PlatformPage) => void
}

const navItems: { page: PlatformPage; label: string; icon: typeof Compass }[] = [
  { page: 'overview', label: 'Overview', icon: Compass },
  { page: 'commercial', label: 'Commercial Analysis', icon: LineChart },
  { page: 'reports', label: 'Reports', icon: FileBarChart },
]

export function Sidebar({ page, onNavigate }: SidebarProps) {
  return (
    <aside className="sticky top-0 flex h-svh w-60 shrink-0 flex-col border-r border-border bg-card">
      <div className="flex h-16 items-center border-b border-border px-5">
        <Logo />
      </div>
      <nav className="flex flex-col gap-1 p-3">
        {navItems.map(({ page: itemPage, label, icon: Icon }) => {
          const isActive = page === itemPage
          return (
            <button
              key={itemPage}
              type="button"
              onClick={() => onNavigate(itemPage)}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
