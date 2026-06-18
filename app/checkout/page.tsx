'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface Pedido {
  producto: string
  colorNombre: string
  colorHex: string
  precio: number
}

export default function CheckoutPage() {
  // Lazy initializer: lee sessionStorage una sola vez al montar (evita setState síncrono en useEffect)
  const [pedido]                    = useState<Pedido | null>(() => {
    if (typeof window === 'undefined') return null
    const data = sessionStorage.getItem('pedido')
    return data ? (JSON.parse(data) as Pedido) : null
  })
  const [procesando, setProcesando] = useState(false)
  const [exitoso, setExitoso]       = useState(false)
  const router = useRouter()

  // Solo redirige si no hay pedido (side-effect puro, sin setState)
  useEffect(() => {
    if (!pedido) router.push('/tienda')
  }, [pedido, router])

  const handlePagar = () => {
    setProcesando(true)
    /*
      SIMULACIÓN: setTimeout de 2 segundos imita el tiempo de respuesta de MercadoPago
      En producción esto sería:
      1. POST a /api/crear-preferencia con los datos del pedido
      2. Recibir el preferenceId de MercadoPago
      3. Redirigir al usuario a la URL de pago de MercadoPago
      4. MercadoPago redirige de vuelta a back_urls.success con el resultado
    */
    setTimeout(() => {
      setProcesando(false)
      setExitoso(true)
      sessionStorage.removeItem('pedido') // Limpiamos el pedido al pagar
    }, 2000)
  }

  // Pantalla de éxito después del pago
  if (exitoso) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl border border-gray-200 p-10 max-w-md w-full text-center">
          <div className="text-6xl mb-5">✅</div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">
            ¡Pago exitoso!
          </h1>
          <p className="text-gray-500 mb-2">
            Tu pedido fue recibido.
          </p>
          <p className="text-gray-400 text-sm mb-8">
            Te contactaremos pronto para confirmar los detalles.
          </p>
          <button
            onClick={() => router.push('/tienda')}
            className="bg-gray-900 text-white px-8 py-3 rounded-full
                       hover:bg-gray-700 transition-colors"
          >
            Volver a la tienda
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-md mx-auto">

        <h1 className="text-2xl font-semibold text-gray-900 mb-6">
          Finalizar compra
        </h1>

        {/* Resumen del pedido */}
        {pedido && (
          <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-5">
            <h2 className="text-sm font-medium text-gray-700 mb-3">
              Resumen del pedido
            </h2>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">{pedido.producto}</span>
              <span className="font-semibold">
                ${pedido.precio.toLocaleString('es-CO')} COP
              </span>
            </div>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
              <span>Color:</span>
              {/* Muestra el círculo con el color elegido */}
              <span
                className="w-4 h-4 rounded-full border border-gray-300 inline-block"
                style={{ backgroundColor: pedido.colorHex }}
              />
              <span>{pedido.colorNombre}</span>
            </div>
          </div>
        )}

        {/* Formulario de pago simulado */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-gray-700">Datos de pago</h2>
            {/* Badge que indica que es simulado */}
            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full">
              Modo simulado
            </span>
          </div>

          <input
            type="text"
            placeholder="Número de tarjeta"
            maxLength={19}
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm
                       focus:outline-none focus:border-gray-400 transition-colors"
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="MM/AA"
              maxLength={5}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm
                         focus:outline-none focus:border-gray-400 transition-colors"
            />
            <input
              placeholder="CVV"
              maxLength={4}
              type="password"
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm
                         focus:outline-none focus:border-gray-400 transition-colors"
            />
          </div>

          <input
            placeholder="Nombre en la tarjeta"
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm
                       focus:outline-none focus:border-gray-400 transition-colors"
          />
        </div>

        {/* Botón de pago */}
        <button
          onClick={handlePagar}
          disabled={procesando || !pedido}
          className="w-full mt-5 bg-gray-900 text-white py-4 rounded-2xl
                     font-medium hover:bg-gray-700 active:scale-95
                     transition-all duration-200 disabled:opacity-50
                     disabled:cursor-not-allowed"
        >
          {procesando
            ? 'Procesando pago...'
            : `Pagar $${pedido?.precio.toLocaleString('es-CO')} COP`
          }
        </button>

        <p className="text-center text-xs text-gray-400 mt-4">
          🔒 En producción este flujo se integra con MercadoPago
        </p>
      </div>
    </main>
  )
}