import { Component, type ReactNode, type ErrorInfo } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[ErrorBoundary]', error, errorInfo)
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="w-full py-20 px-6 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-6">
            <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h3 className="font-display text-xl text-charcoal-900 mb-2">
            Algo deu errado
          </h3>
          <p className="text-charcoal-500 text-sm max-w-md mb-6">
            Ocorreu um erro inesperado ao carregar esta seção. Tente recarregar a página.
          </p>
          <button
            onClick={this.handleRetry}
            className="px-6 py-2.5 bg-gold-500 text-white text-sm font-medium rounded-full hover:bg-gold-600 transition-colors"
          >
            Tentar novamente
          </button>
          {this.state.error && (
            <details className="mt-6 text-left max-w-lg">
              <summary className="text-xs text-charcoal-400 cursor-pointer hover:text-charcoal-600">
                Detalhes do erro
              </summary>
              <pre className="mt-2 text-xs text-red-500 bg-red-50 p-3 rounded-sm overflow-auto max-h-32">
                {this.state.error.message}
              </pre>
            </details>
          )}
        </div>
      )
    }

    return this.props.children
  }
}
