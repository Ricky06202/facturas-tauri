import './App.css'

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-900 text-white font-sans">
      <div className="p-8 bg-neutral-800 rounded-2xl shadow-2xl border border-neutral-700 animate-in fade-in zoom-in duration-700">
        <h1 className="text-6xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
          Hello World
        </h1>
        <p className="text-neutral-400 text-lg text-center">
          Tailwind CSS v4 + Tauri + React
        </p>
      </div>
    </div>
  )
}

export default App
