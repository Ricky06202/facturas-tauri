import { useEffect, useRef, useState } from 'react'
import {
  Camera as CameraIcon,
  XCircle,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react'
import { Html5QrcodeScanner, Html5QrcodeScanType } from 'html5-qrcode'

function Camera() {
  const [scanResult, setScanResult] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const scannerRef = useRef<Html5QrcodeScanner | null>(null)

  useEffect(() => {
    // Initialize scanner
    const scanner = new Html5QrcodeScanner(
      'reader',
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        rememberLastUsedCamera: true,
        supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
      },
      /* verbose= */ false
    )

    scanner.render(
      (decodedText) => {
        setScanResult(decodedText)
        scanner
          .clear()
          .catch((error) => console.error('Failed to clear scanner', error))
      },
      (errorMessage) => {
        // We don't want to flood the UI with error messages during scanning
        // purely diagnostic: console.log(errorMessage);
      }
    )

    scannerRef.current = scanner

    return () => {
      if (scannerRef.current) {
        scannerRef.current
          .clear()
          .catch((error) =>
            console.error('Failed to clear scanner on unmount', error)
          )
      }
    }
  }, [])

  const resetScanner = () => {
    setScanResult(null)
    setError(null)
    // Re-render scanner
    if (scannerRef.current) {
      scannerRef.current.render(
        (decodedText) => {
          setScanResult(decodedText)
          scannerRef.current?.clear().catch((e) => console.error(e))
        },
        () => {}
      )
    }
  }

  return (
    <div className="flex-1 flex flex-col items-center p-6 bg-white dark:bg-neutral-900 overflow-y-auto">
      <div className="w-full max-w-sm flex flex-col items-center">
        <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-6 text-center">
          Escáner QR
        </h2>

        <div className="w-full aspect-square relative rounded-3xl overflow-hidden border-2 border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800 shadow-xl mb-6">
          {!scanResult && <div id="reader" className="w-full h-full"></div>}

          {scanResult && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-emerald-50/90 dark:bg-emerald-950/90 backdrop-blur-sm p-6 text-center animate-in zoom-in duration-300">
              <CheckCircle2 className="w-16 h-16 text-emerald-600 dark:text-emerald-400 mb-4" />
              <p className="text-emerald-900 dark:text-emerald-100 font-medium mb-2">
                ¡Código detectado!
              </p>
              <p className="text-xs text-emerald-700/70 dark:text-emerald-300/50 break-all line-clamp-3 mb-6">
                {scanResult}
              </p>
              <button
                onClick={resetScanner}
                className="flex items-center space-x-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-emerald-500/20"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Escanear de nuevo</span>
              </button>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-50/90 dark:bg-red-950/90 backdrop-blur-sm p-6 text-center animate-in zoom-in duration-300">
              <XCircle className="w-16 h-16 text-red-600 dark:text-red-400 mb-4" />
              <p className="text-red-900 dark:text-red-100 font-medium mb-6">
                {error}
              </p>
              <button
                onClick={resetScanner}
                className="flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-red-500/20"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reintentar</span>
              </button>
            </div>
          )}
        </div>

        {!scanResult && !error && (
          <div className="flex items-center space-x-3 text-neutral-500 dark:text-neutral-400 animate-pulse">
            <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
            <p className="text-sm font-medium">Buscando código QR...</p>
          </div>
        )}
      </div>

      <style>{`
        #reader {
          border: none !important;
        }
        #reader video {
          border-radius: 1.5rem;
          object-fit: cover;
        }
        #reader__dashboard {
          padding: 1rem !important;
          background: transparent !important;
        }
        #reader__status_span {
          display: none;
        }
        #reader__camera_selection {
          background: #f4f4f5;
          border: 1px solid #e4e4e7;
          border-radius: 0.5rem;
          padding: 0.25rem;
          font-size: 0.875rem;
        }
        .dark #reader__camera_selection {
          background: #27272a;
          border-color: #3f3f46;
          color: white;
        }
        #reader__scan_region {
           background: transparent !important;
        }
        /* Hide html5-qrcode default UI elements if needed */
        #reader button {
          background-color: #0891b2;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        #reader button:hover {
          background-color: #0e7490;
        }
      `}</style>
    </div>
  )
}

export default Camera
