import { site } from '../../config/contact'

interface MapEmbedProps {
  className?: string
  height?: string
  zoom?: number
}

export function MapEmbed({ className = '', height = 'h-64', zoom = 15 }: MapEmbedProps) {
  const { geoLatitude: lat, geoLongitude: lon } = site

  // Google Maps embed URL (não requer API key para este formato básico)
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${lat}%2C${lon}&z=${zoom}&output=embed`

  const mapsLink = site.googleMapsUrl

  return (
    <div className={`relative overflow-hidden rounded-sm border border-charcoal-100/50 ${height} ${className}`}>
      <iframe
        title="Localização Ateliê da Doçura"
        src={googleMapsEmbedUrl}
        className="w-full h-full"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-center gap-2 pointer-events-none">
        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto bg-white/90 backdrop-blur-sm hover:bg-white text-charcoal-800 text-xs px-3 py-1.5 rounded-sm shadow-sm transition-all hover:shadow-md flex items-center gap-1.5"
        >
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Ampliar mapa
        </a>
      </div>
    </div>
  )
}
