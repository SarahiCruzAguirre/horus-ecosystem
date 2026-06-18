import { ProductCard } from '@/components/tienda/ProductCard'

const COLORES_MANILLA = [
  { hex: '#a5ccf4' },
  { hex: '#fad957' },
  { hex: '#2D2520' },
  { hex: '#fab2d3' },
  { hex: '#6cc581' },
]

const COLORES_TARJETA = [
  { hex: '#391628' },
  { hex: '#a5ccf4' },
  { hex: '#f6c835' },
  { hex: '#fab2d3' },
  { hex: '#6cc581' },
]


const PRODUCTOS = [
  {
    id: 'manilla',
    nombre: 'Manilla Médica',
    descripcion: 'Correa en cuero genuino · Placa acero inoxidable',
    precio: '29.900',
    href: '/personalizar/manilla',
    modelType: 'manilla' as const,
    defaultColor: '#8B5E3C',
    caracteristicas: [
      'Cuero genuino premium',
      'Placa acero inoxidable 316L',
      'Grabado láser de datos médicos',
      'Resistente al agua IP67',
    ],
    colores: COLORES_MANILLA,
  },
  {
    id: 'tarjeta',
    nombre: 'Tarjeta Personalizada',
    descripcion: 'Ambos lados · Tu imagen en alta resolución',
    precio: '19.900',
    href: '/personalizar/tarjeta',
    modelType: 'tarjeta' as const,
    defaultColor: '#1e3a5f',
    caracteristicas: [
      'Ambos lados personalizados',
      'Tu imagen en alta resolución',
      'Material PVC premium',
      '5 colores de fondo disponibles',
    ],
    colores: COLORES_TARJETA,
  },
]

export default function TiendaPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-14 px-4">
      <div className="max-w-2xl mx-auto">

        <div className="mb-10">
          <p className="text-xs font-medium tracking-widest text-gray-400 uppercase mb-2">
            Catálogo
          </p>
          <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">
            Elige tu producto
          </h1>
          <p className="text-gray-400 mt-1.5 text-sm">
            Personaliza en segundos y recibe en casa
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {PRODUCTOS.map((p) => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>

      </div>
    </main>
  )
}
