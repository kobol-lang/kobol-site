import { Seo } from '../components/Seo'
import { SiteShell } from '../components/SiteShell'

const capabilities = [
  ['Post-Quantum Cryptography', 'ML-KEM hybrid and PQC-only protection, ML-DSA signing, rotation, and key custody', 'https://github.com/kobol-lang/kobol-crypto'],
  ['Flow', 'State machines, jobs, batch, and durable workflows', 'https://github.com/kobol-lang/kobol-flow'],
  ['Data', 'JDBC, messaging, RabbitMQ, Kafka, and persistence', 'https://github.com/kobol-lang/kobol-data'],
  ['Observe', 'Tracing and OpenTelemetry', 'https://github.com/kobol-lang/kobol-observe'],
  ['Rules', 'Policy evaluation and Drools', 'https://github.com/kobol-lang/kobol-rules'],
  ['API', 'Token security, CORS, and OpenAPI', 'https://github.com/kobol-lang/kobol-api'],
  ['Resilience', 'Timeout, retry, circuit breaker, and bulkhead', 'https://github.com/kobol-lang/kobol-resilience'],
]

export default function Capabilities() {
  return (
    <SiteShell>
      <Seo
        title="Kobol Enterprise Capabilities"
        description="Published Kobol modules for flow, data, messaging, rules, APIs, resilience, observability, and post-quantum cryptography."
        path="/capabilities"
      />
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold text-clay-900 mb-4">Kobol capabilities</h1>
          <p className="text-lg text-clay-600 mb-10 max-w-3xl">
            Production modules remain independent and publish stable artifacts. Choose only the capabilities your application needs.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map(([name, description, url], index) => (
              index === 0 ? (
                <div
                  key={name}
                  className="sm:col-span-2 lg:col-span-3 rounded-2xl border-2 border-clay-700 bg-clay-900 p-7 text-white"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-clay-100">
                      KOBOL CRYPTO 0.1.7
                    </span>
                    <span className="rounded-full bg-emerald-300 px-3 py-1 text-xs font-bold text-emerald-950">
                      PQC
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-3">{name}</h2>
                  <p className="max-w-3xl text-clay-100 leading-relaxed">{description}</p>
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                    <a className="font-semibold text-white underline underline-offset-4" href="/blog/post-quantum-cryptography-kobol">
                      Read what Kobol Crypto ships
                    </a>
                    <a className="font-semibold text-clay-100 underline underline-offset-4" href={url}>
                      View repository
                    </a>
                  </div>
                </div>
              ) : (
                <a
                  key={name}
                  href={url}
                  className="rounded-xl border border-clay-200 bg-warm-panel p-6 hover:border-clay-400 transition-colors"
                >
                  <h2 className="text-xl font-semibold text-clay-900 mb-2">{name}</h2>
                  <p className="text-sm leading-relaxed text-clay-600">{description}</p>
                </a>
              )
            ))}
          </div>
          <div className="mt-10 rounded-xl border border-clay-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-clay-900 mb-2">Post-quantum cryptography</h2>
            <p className="text-clay-600 mb-4">
              Use explicit hybrid, PQC-only, classical, and signing policies for long-lived data and documents.
              Key names and authenticated purpose stay visible in Kobol; provider and custody details remain adapters.
            </p>
            <a className="font-medium text-clay-700 underline" href="/blog/post-quantum-cryptography-kobol">
              Read the Kobol Crypto PQC guide
            </a>
          </div>
          <div className="mt-10 rounded-xl border border-clay-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-clay-900 mb-2">Native Kobol, explicit behavior</h2>
            <p className="text-clay-600 mb-4">
              Use Kobol terms for record storage, scopes, CORS, health, audit, bulkheads, and circuit breakers.
              Adapters stay in Java; capability examples execute the business flow and assert each native boundary.
            </p>
            <pre className="overflow-x-auto rounded-lg bg-clay-900 p-4 text-sm text-white">
              <code>{`SAVE RECORD account USING store GIVING saved-account
REQUIRE SCOPE "orders:read" USING principal
CHECK CORS request USING policy GIVING decision
CHECK HEALTH USING registry GIVING report
WRITE AUDIT event USING sink

WITH CIRCUIT BREAKER "orders.payment" USING resilience POLICY breaker-policy:
  CALL charge-payment
END-CIRCUIT`}</code>
            </pre>
          </div>
          <div className="mt-10 rounded-xl border border-clay-200 bg-clay-50 p-6">
            <h2 className="text-xl font-semibold text-clay-900 mb-2">See them working together</h2>
            <p className="text-clay-600 mb-4">
              The capability examples cover a complete order-service slice with transactions, messaging, security, resilience, and tracing.
            </p>
            <a className="font-medium text-clay-700 underline" href="https://github.com/kobol-lang/kobol-capability-examples">
              Open capability examples
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
