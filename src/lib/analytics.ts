/**
 * 📊 Google Analytics 4 — Utilitário
 * ====================================
 *
 * Inicializa o GA4 manualmente sem dependências externas.
 * Usa o padrão `arguments` nativo (não spread operator) para compatibilidade.
 */

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

let initialized = false

/** Inicializa o Google Analytics 4 */
export function initGA4(measurementId: string): void {
  // Guard contra dupla inicialização
  if (initialized) return
  if (!measurementId || measurementId === 'G-XXXXXXXXXX') return

  // Adiciona o script do GA4 no head
  const script = document.createElement('script')
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  script.async = true
  document.head.appendChild(script)

  // Inicializa dataLayer e gtag
  window.dataLayer = window.dataLayer || []
  // eslint-disable-next-line prefer-rest-params
  window.gtag = function () { window.dataLayer.push(arguments) }

  // Configuração inicial
  window.gtag('js', new Date())
  window.gtag('config', measurementId, {
    transport_type: 'beacon',
    send_page_view: true,
  })

  if (import.meta.env.DEV) {
    console.log('[GA4] Inicializado:', measurementId)
  }

  initialized = true
}

/** Dispara um evento personalizado no GA4 */
export function sendGA4Event(
  action: string,
  params?: Record<string, string | number | boolean>
): void {
  if (!window.gtag || !initialized) return
  window.gtag('event', action, params)
}
