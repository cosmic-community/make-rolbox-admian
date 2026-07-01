export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-16 border-t border-surface-border py-8">
      <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500 sm:px-6 lg:px-8">
        <p>&copy; {year} Roblox Admin Hub. Built for game administrators.</p>
      </div>
    </footer>
  )
}