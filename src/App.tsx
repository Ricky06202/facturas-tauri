import { useState, useEffect } from 'react'
import { Camera as CameraIcon, ReceiptText, Sun, Moon } from 'lucide-react'
import './App.css'
import Camera from './components/Camera'
import Invoices from './components/Invoices'

function App() {
  const [activeTab, setActiveTab] = useState<'camera' | 'invoices'>('camera')
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <div
      className={`flex flex-col min-h-screen font-sans transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-neutral-900 text-white'
          : 'bg-white text-neutral-900'
      }`}
    >
      {/* Header */}
      <header className="flex justify-between items-center p-4 pt-[calc(1rem+env(safe-area-inset-top))] bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md sticky top-0 z-10 border-b border-neutral-100 dark:border-neutral-800 transition-all duration-300">
        <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent">
          FactuScan
        </h1>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700 shadow-sm transition-all active:scale-95"
          aria-label="Toggle Theme"
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5" />
          )}
        </button>
      </header>

      {/* Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {activeTab === 'camera' ? <Camera /> : <Invoices />}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white/80 dark:bg-neutral-800/80 backdrop-blur-md border-t border-neutral-100 dark:border-neutral-700 pb-[env(safe-area-inset-bottom)] shadow-lg transition-all duration-300">
        <div className="flex justify-around items-center h-20 max-w-sm mx-auto px-4">
          <button
            onClick={() => setActiveTab('camera')}
            className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 w-full rounded-2xl ${
              activeTab === 'camera'
                ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/30 py-2'
                : 'text-neutral-500 hover:text-neutral-300 py-2'
            }`}
          >
            <CameraIcon className="w-6 h-6" />
            <span className="text-xs font-bold">Cámara</span>
          </button>

          <button
            onClick={() => setActiveTab('invoices')}
            className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 w-full rounded-2xl ${
              activeTab === 'invoices'
                ? 'text-blue-600 dark:text-blue-500 bg-blue-50 dark:bg-blue-950/30 py-2'
                : 'text-neutral-500 hover:text-neutral-300 py-2'
            }`}
          >
            <ReceiptText className="w-6 h-6" />
            <span className="text-xs font-bold">Facturas</span>
          </button>
        </div>
      </nav>
    </div>
  )
}

export default App
