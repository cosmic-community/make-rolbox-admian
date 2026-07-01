import Link from 'next/link'

export default function Header() {
  const links = [
    { href: '/', label: 'Dashboard' },
    { href: '/players', label: 'Players' },
    { href: '/game-passes', label: 'Game Passes' },
    { href: '/admin-commands', label: 'Commands' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-surface/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-brand text-lg font-bold text-white">
            R
          </div>
          <span className="text-lg font-bold text-white">
            Roblox Admin <span className="text-gradient">Hub</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-surface-hover hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}