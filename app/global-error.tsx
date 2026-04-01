'use client'

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string }
}) {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : ''

  console.error(error)

  return (
    <html>
      <head>
        <style>{`
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: ui-monospace, monospace;
            padding: 2rem;
            background: #fafafa;
            color: #171717;
            font-size: 14px;
            min-height: 100vh;
            display: flex;
            align-items: flex-start;
          }
          .error-container {
            width: 100%;
            max-width: 560px;
          }
          .error-header {
            display: flex;
            align-items: center;
            gap: 12px;
          }
          .error-icon {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #fef2f2;
            color: #b91c1c;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            font-size: 12px;
            flex-shrink: 0;
          }
          .error-message {
            margin: 0;
            font-weight: 500;
            line-height: 1.5;
          }
          .error-message code {
            background: #e5e5e5;
            padding: 0.1em 0.3em;
          }
          .error-summary {
            margin: 0.25rem 0 0 2rem;
            font-size: 13px;
            color: #b91c1c;
            line-height: 1.5;
          }
          .error-stack {
            margin: 1rem 0 0 2rem;
            padding: 1rem;
            background: #f5f5f5;
            overflow: auto;
            font-size: 11px;
            line-height: 1.5;
            max-height: 320px;
          }
        `}</style>
      </head>
      <body>
        <div className="error-container">
          <div className="error-header">
            <div className="error-icon">!</div>
            <p className="error-message">
              An application error occurred while loading{' '}
              <code>{pathname || '/'}</code>
            </p>
          </div>
          <div className="error-summary">
            {error.message || 'Unknown error'}
          </div>
          {error.stack && (
            <pre className="error-stack">{error.stack}</pre>
          )}
        </div>
      </body>
    </html>
  )
}