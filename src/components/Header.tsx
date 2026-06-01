import { Menu as MenuIcon, Search, Plus } from 'lucide-react'

interface HeaderProps {
  t: any
  searchValue: string
  setSearchValue: (v: string) => void
  setIsMobileMenuOpen: (o: boolean) => void
  setIsCreateModalOpen: (o: boolean) => void
}

export const Header = ({ t, searchValue, setSearchValue, setIsMobileMenuOpen, setIsCreateModalOpen }: HeaderProps) => {
  return (
    <header className="p-4 lg:p-6 border-b border-rose-overlay bg-rose-base/50 backdrop-blur-md flex items-center gap-2 lg:gap-4 shrink-0">
      <button 
        className="lg:hidden p-2 text-rose-subtle hover:bg-rose-surface rounded-xl transition-colors"
        onClick={() => setIsMobileMenuOpen(true)}
        aria-label={t.menu}
      >
        <MenuIcon size={24} />
      </button>

      <div className="relative flex-1">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-rose-muted">
          <Search size={18} />
        </div>
        <input
          type="text"
          placeholder={t.searchPlaceholder}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-rose-surface border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors text-sm shadow-sm"
        />
      </div>
      <button
        onClick={() => setIsCreateModalOpen(true)}
        aria-label={t.newTask}
        className="p-2.5 bg-rose-pine text-rose-base rounded-xl hover:bg-rose-foam transition-colors shadow-lg shadow-rose-pine/20 flex items-center gap-2 font-bold px-4 lg:px-6 shrink-0"
      >
        <Plus size={20} />
        <span className="hidden md:inline">{t.newTask}</span>
      </button>
    </header>
  )
}
