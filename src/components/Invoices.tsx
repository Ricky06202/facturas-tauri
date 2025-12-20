import { ReceiptText } from 'lucide-react'

function Invoices() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500 bg-white dark:bg-neutral-900">
      <div className="w-24 h-24 bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center mb-6 border border-neutral-200 dark:border-neutral-700 shadow-sm">
        <ReceiptText className="w-10 h-10 text-blue-600 dark:text-blue-500" />
      </div>
      <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
        Mis Facturas
      </h2>
      <p className="text-neutral-500 dark:text-neutral-400 max-w-xs mb-8 transition-colors duration-300">
        No tienes facturas guardadas todavía. Escanea una para verla aquí.
      </p>

      {/* Search/Filter UI Placeholder */}
      <div className="w-full max-w-sm space-y-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-neutral-50 dark:bg-neutral-800/50 p-4 rounded-xl border border-neutral-200 dark:border-neutral-700/50 flex items-center space-x-4 animate-pulse"
          >
            <div className="w-10 h-10 bg-neutral-200 dark:bg-neutral-700 rounded-lg"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-1/2"></div>
              <div className="h-3 bg-neutral-200 dark:bg-neutral-700 rounded w-1/3"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Invoices
