export function SiteFooter() {
  return (
    <footer className="border-t border-clay-200 bg-clay-50 py-8 px-4">
      <div className="max-w-4xl mx-auto text-center text-clay-500 text-sm">
        <div className="flex items-center justify-center gap-2 mb-3">
          <img src="/logo.svg" alt="Kobol" className="w-6 h-6" />
          <span className="font-semibold text-clay-700" style={{ fontFamily: 'DM Sans, system-ui, sans-serif', letterSpacing: '-0.02em' }}>Kobol</span>
        </div>
        <p>A Modern COBOL-Inspired Language for the JVM</p>
        <p className="mt-1">
          See the full{" "}
          <a href="https://github.com/kobol-lang/kobol" className="text-clay-600 hover:text-clay-500 underline">source code</a>{" "}
          and{" "}
          <a href="https://github.com/kobol-lang/kobol/blob/main/docs/LANGUAGE_SPEC.md" className="text-clay-600 hover:text-clay-500 underline">language spec</a>
          {" "}on GitHub.
        </p>
      </div>
    </footer>
  )
}
