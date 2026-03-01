export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-96">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full opacity-25 blur-xl"></div>
        <div className="absolute inset-0 border-4 border-transparent border-t-cyan-400 border-r-emerald-400 rounded-full animate-spin"></div>
        <div className="absolute inset-2 border-4 border-transparent border-b-cyan-400 border-l-emerald-400 rounded-full animate-spin animate-reverse" style={{ animationDirection: 'reverse' }}></div>
      </div>
    </div>
  )
}
