export default function Header() {
  return (
    <header className="bg-card border-b border-gray-800 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-3xl">🛸</span>
            <h1 className="text-2xl font-bold text-white font-rajdhani tracking-widest uppercase">
              UAV Pest Detection System
            </h1>
          </div>
          <p className="text-gray-400 text-sm mt-1 ml-12">
            
          </p>
        </div>

        <div className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-full border border-gray-700">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
          <span className="text-accent text-sm font-semibold tracking-widest">SYSTEM ONLINE</span>
        </div>
      </div>
    </header>
  )
}