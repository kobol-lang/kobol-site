export interface BlogSection {
  heading?: string
  paragraphs: string[]
  code?: string
}

export interface BlogPost {
  slug: string
  title: string
  description: string
  summary: string
  datePublished: string
  sections: BlogSection[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'post-quantum-cryptography-kobol',
    title: 'Post-Quantum Cryptography in Kobol: Prepare Now, Migrate Without Guesswork',
    description:
      'Why harvest-now, decrypt-later risk matters, what NIST standardized, and how Kobol 0.1.7 exposes explicit hybrid, PQC-only, and signing terms.',
    summary:
      'A practical migration path for teams that need quantum-resistant data protection without hiding policy or vendor choices.',
    datePublished: '2026-12-30',
    sections: [
      {
        paragraphs: [
          'Post-quantum cryptography (PQC) is not a promise that quantum computers are available today. It is a response to a concrete migration risk: encrypted data can be recorded now and decrypted later by a future cryptographically relevant quantum computer.',
          'That threat matters when confidentiality must last for years. Customer records, health data, contracts, source artifacts, and regulated archives can outlive the public-key algorithms protecting them today.',
        ],
      },
      {
        heading: 'The standards moved from experiment to implementation',
        paragraphs: [
          'In August 2024, NIST approved FIPS 203 for ML-KEM key encapsulation, FIPS 204 for ML-DSA digital signatures, and FIPS 205 for SLH-DSA signatures. These standards provide concrete algorithms that implementers can select instead of waiting for a hypothetical future suite.',
          'NIST also published SP 800-227 in September 2025 to define KEM properties and secure-use recommendations. In March 2025, NIST selected HQC as another KEM for future standardization, but ML-KEM remains the finalized KEM standard available to implement today.',
          'For transport migration, RFC 10024 standardized TLS 1.3 hybrid groups that combine ML-KEM with classical ECDHE. Hybrid design keeps a classical security component while the PQC ecosystem matures.',
        ],
      },
      {
        heading: 'Start with inventory, not a global algorithm swap',
        paragraphs: [
          'CISA guidance starts with cryptographic discovery and inventory. Teams must identify key establishment, encrypted connections, signatures, data-at-rest protection, software dependencies, and long-lived secrets before changing algorithms.',
          'A useful inventory records what data is protected, how long confidentiality matters, where keys live, which protocol terminates encryption, and which application or vendor owns each decision. A repository-wide string replacement is not a migration.',
          'The Kobol position follows that boundary: business code names its mechanism, policy, key, and purpose. Adapter code owns provider and custody details. No hidden fallback decides the protection level.',
        ],
      },
      {
        heading: 'Hybrid protection is a transition strategy',
        paragraphs: [
          'Hybrid is useful when a system must retain a well-tested classical component while adding quantum-resistant key establishment. Kobol Crypto combines ML-KEM-768 and X25519, derives content protection through HKDF, and uses AES-256-GCM for authenticated data encryption.',
          'Hybrid is not magic compatibility. It increases key sizes, envelope sizes, dependency review, and lifecycle work. Use it where the data lifetime and migration risk justify those costs.',
          'Kobol also exposes a PQC-only ML-KEM-768 path for deployments whose policy requires no classical key-establishment component. The policy is explicit, so an application cannot silently move between hybrid and PQC-only.',
        ],
        code: `RETURN ENCRYPT customer-id
  USING KEY "orders-customer-key"
  MECHANISM HYBRID-PQC
  POLICY REQUIRE-HYBRID
  PURPOSE "orders:customer-id"

RETURN DECRYPT envelope
  USING KEY "orders-customer-key"
  MECHANISM HYBRID-PQC
  POLICY REQUIRE-HYBRID
  PURPOSE "orders:customer-id"`,
      },
      {
        heading: 'PQC signing protects a different risk',
        paragraphs: [
          'Key establishment protects future confidentiality. Signatures protect integrity, origin, and verification over time. Those are different threats and should not share one loose policy label.',
          'Kobol signing uses ECDSA P-256 plus ML-DSA-65. Both signatures must verify. This is a Kobol envelope for application documents, not an X.509 composite-certificate format or a claim of universal signature interoperability.',
        ],
        code: `LET signature = SIGN DOCUMENT content
  USING KEY "release-signing-key"
  PURPOSE "release:manifest"

LET valid = VERIFY DOCUMENT content
  SIGNATURE signature
  USING KEY "release-signing-key"
  PURPOSE "release:manifest"`,
      },
      {
        heading: 'A safe adoption sequence',
        paragraphs: [
          '1. Inventory quantum-vulnerable key exchange, certificates, signatures, encrypted files, and long-lived archives.',
          '2. Assign retention and migration priority. Long-lived confidential data moves ahead of short-lived data.',
          '3. Add crypto agility and test vectors before changing production data.',
          '4. Pilot hybrid protection where PQC readiness matters; keep the policy explicit.',
          '5. Exercise rotation, backup, recovery, and old-envelope reads before production rollout.',
          '6. Add signing only where verified document origin is required.',
          'Do not claim FIPS validation merely because an algorithm name appears in code. Validate the actual provider, module, build, and deployment profile. Keep cloud, HSM, and vault credentials outside the Kobol repository and behind adapter contracts.',
        ],
      },
      {
        heading: 'Do developers manage public and private keys?',
        paragraphs: [
          'Encryption and key establishment still use asymmetric key pairs, but ordinary Kobol application code does not handle their raw bytes. A developer supplies a stable key name such as orders-customer-key. The configured HybridKeyStore owns the public and private key versions.',
          'Protection uses the current public key bundle and records the key version in the envelope. Opening uses the matching private key bundle from the store. Rotation creates the next version while preserving older private keys so existing envelopes still open.',
          'Signing has the same boundary: signing uses the private signing key, verification uses the public signing key, and Kobol code supplies the key name, content, and authenticated purpose.',
        ],
      },
      {
        heading: 'What Kobol Crypto does today',
        paragraphs: [
          'Kobol Crypto 0.1.7 provides Java 8 provider-neutral contracts plus a Bouncy Castle adapter. It supports AES-256-GCM classical protection, ML-KEM-768 with X25519 hybrid protection, ML-KEM-768 PQC-only protection, ECDSA plus ML-DSA hybrid signing, named key rotation, encrypted local key stores, and fail-closed TLS/FIPS capability guards.',
          'It is application-level envelope encryption. It is not a TLS implementation, certificate authority, password hasher, or automatic cloud key-management service.',
          'Source: https://github.com/kobol-lang/kobol-crypto',
          'Reference example: https://github.com/kobol-lang/kobol-capability-examples',
        ],
      },
      {
        heading: 'Primary references',
        paragraphs: [
          'NIST, approved FIPS 203, 204, and 205: https://www.nist.gov/news-events/news/2024/08/announcing-approval-three-federal-information-processing-standards-fips',
          'NIST SP 800-227, Recommendations for Key-Encapsulation Mechanisms: https://csrc.nist.gov/pubs/sp/800/227/final',
          'NIST HQC fourth-round selection: https://csrc.nist.gov/News/2025/hqc-announced-as-a-4th-round-selection',
          'CISA automated PQC discovery and inventory strategy: https://www.cisa.gov/resources-tools/resources/strategy-migrating-automated-post-quantum-cryptography-discovery-and-inventory-tools',
          'OMB M-23-02, including harvest-now/decrypt-later risk and the 2035 federal mitigation goal: https://www.whitehouse.gov/wp-content/uploads/2022/11/M-23-02-M-Memo-on-Migrating-to-Post-Quantum-Cryptography.pdf',
          'IETF RFC 10024, hybrid ML-KEM and ECDHE groups for TLS 1.3: https://www.rfc-editor.org/rfc/rfc10024',
        ],
      },
    ],
  },
  {
    slug: 'kobol-capabilities',
    title: 'The Kobol Capability Model: Small Modules for Real Business Work',
    description:
      'How Kobol Flow, Data, Observe, Rules, API, Resilience, and Crypto keep business behavior readable while each module owns its adapter boundary.',
    summary: 'Choose the capabilities an application needs without growing one monolithic runtime.',
    datePublished: '2026-12-21',
    sections: [
      {
        paragraphs: [
          'A language compiler is not enough for production business software. Teams still need workflows, transactions, messaging, policies, APIs, failure controls, and observability.',
          'Kobol keeps those concerns in focused modules. The core language stays small. Each capability publishes its own artifacts and owns its vendor integrations.',
        ],
      },
      {
        heading: 'Seven modules, explicit boundaries',
        paragraphs: [
          'Flow owns state machines, jobs, batch, and durable workflows. Data owns database and messaging boundaries. Observe owns tracing and metrics. Rules owns policy evaluation. API owns security and OpenAPI. Resilience owns timeout, retry, circuit-breaker, and bulkhead behavior. Crypto owns classical, hybrid, post-quantum, signing, and key-lifecycle boundaries.',
          'Kobol procedures express the business action. Java adapters remain available for vendor setup, infrastructure lifecycle, and framework details that do not belong in business prose.',
        ],
      },
      {
        heading: 'One real-world path',
        paragraphs: [
          'Consider an order service. It validates input, records the order and outbox message in one transaction, publishes an event, projects that event in a consumer, applies rules, and records traces. Each operation remains owned by the module that understands it.',
          'That is why the public order-service example is useful: it proves composition, not only isolated module APIs.',
        ],
        code: `TRANSACTION USING transactions AS unit:
  CALL operations.update USING unit, order-sql, order-id, total-cents
  CALL outbox.append USING unit, outbox-message
END-TRANSACTION`,
      },
      {
        heading: 'Choose only what the application needs',
        paragraphs: [
          'A small batch job can use Flow and Data without API or Observe. An HTTP service can add API and Resilience. A regulated workflow can add Rules and Observe. The application owns the composition.',
          'Stable artifacts are published independently, which keeps release and dependency boundaries visible.',
        ],
      },
      {
        heading: 'Continue with focused guides',
        paragraphs: [
          'Flow guide: https://kobol-lang.org/blog/kobol-flow-business-workflows',
          'Data guide: https://kobol-lang.org/blog/kobol-data-transactions-and-messaging',
          'Capability page: https://kobol-lang.org/capabilities',
          'Post-quantum guide: https://kobol-lang.org/blog/post-quantum-cryptography-kobol',
          'Source example: https://github.com/kobol-lang/kobol-capability-examples',
        ],
      },
    ],
  },
  {
    slug: 'kobol-flow-business-workflows',
    title: 'Kobol Flow: Business Workflows Without Hidden Control',
    description:
      'Use Kobol Flow for state machines, jobs, batch work, and durable events with explicit transitions and runtime boundaries.',
    summary: 'Model long-lived business movement with states, events, jobs, and durable waits.',
    datePublished: '2026-12-21',
    sections: [
      {
        paragraphs: [
          'Business workflows fail when the code and the business process drift apart. A flow diagram may say that an order moves from new to paid to shipped, while the implementation hides those transitions across unrelated services.',
          'Kobol Flow keeps the state and event model near the procedure that drives it. The workflow remains explicit, typed, and testable.',
        ],
      },
      {
        heading: 'A small order flow',
        paragraphs: [
          'This is the proven tutorial shape. The flow declares its initial, intermediate, and final states. Events name the allowed transitions.',
        ],
        code: `DEFINE FLOW "Order":
  INITIAL STATE "New"
  STATE "Paid"
  FINAL STATE "Done"
  ON "Pay" FROM "New" TO "Paid"
  ON "Ship" FROM "Paid" TO "Done"
END-FLOW`,
      },
      {
        heading: 'Drive the transition explicitly',
        paragraphs: [
          'The caller starts the flow, sends named events, and observes the result. No ambient workflow state decides what happens next.',
        ],
        code: `PROCEDURE Main:
  START FLOW "Order" USING runtime GIVING runtime
  SEND EVENT "Pay" TO runtime GIVING accepted
  SEND EVENT "Ship" TO runtime GIVING accepted
  CALL runtime.currentState GIVING state
  DISPLAY state
END-PROCEDURE`,
      },
      {
        heading: 'Where Flow helps',
        paragraphs: [
          'Use Flow for order fulfillment, payment approval, customer onboarding, claims, reconciliation, background jobs, and long-running business waits. It is most useful when progress has named states and events.',
          'Do not use a workflow engine for a simple sequential procedure. Keep ordinary control flow ordinary.',
        ],
      },
      {
        heading: 'Jobs and durable waits',
        paragraphs: [
          'Flow also exposes explicit jobs, schedules, batch work, and durable workflows. A durable step can pause at an event instead of encoding polling and timeout state into application code.',
        ],
        code: `DEFINE DURABLE WORKFLOW "Order Fulfillment" VERSION "1":
  INITIAL STEP "Await Packed"
  STEP "Await Packed":
    WAIT FOR EVENT "Packed"
END-WORKFLOW`,
      },
      {
        heading: 'Developer workflow',
        paragraphs: [
          'Use the local flow runtime for deterministic unit tests. Add durable infrastructure only when the workflow must survive process restart. Test each invalid event as deliberately as each valid transition.',
          'Maven: org.kobol-lang.flow:kobol-flow-core:0.1.6',
          'Source: https://github.com/kobol-lang/kobol-flow',
          'Example: https://github.com/kobol-lang/kobol-tutorial/tree/main/java-21/flow',
        ],
      },
    ],
  },
  {
    slug: 'kobol-data-transactions-and-messaging',
    title: 'Kobol Data: Transactions, Messaging, and the Outbox Boundary',
    description:
      'Use Kobol Data for explicit JDBC transactions, messaging, and reliable outbox patterns without hidden transaction state.',
    summary: 'Keep database work and event publication inside one visible transaction boundary.',
    datePublished: '2026-12-21',
    sections: [
      {
        paragraphs: [
          'Database writes and outbound events often fail for different reasons. A transaction can commit the row and lose the event, or publish the event and roll back the row. Business code needs one visible boundary for those effects.',
          'Kobol Data uses explicit transaction owners. The procedure names the transaction runtime and writes both the business record and the outbox record inside the same scope.',
        ],
      },
      {
        heading: 'One transaction, two durable writes',
        paragraphs: [
          'This shape comes from the public order-service example. It inserts the order and appends the event through one transaction object.',
        ],
        code: `EXPORT PROCEDURE PersistOrder USING transactions : TransactionRuntime, operations : JdbcOperations, outbox : OutboxStore, order-id : UUID, total-cents : INTEGER, outbox-message : OutboxMessage:
  TRANSACTION USING transactions AS unit:
    CALL operations.update USING unit, "INSERT INTO orders (id, total_cents) VALUES (?, ?)", order-id, total-cents
    CALL outbox.append USING unit, outbox-message
  END-TRANSACTION
END-PROCEDURE`,
      },
      {
        heading: 'Why the outbox boundary matters',
        paragraphs: [
          'Publishing inside the same business transaction can call a broker before the database commit is known. The outbox makes that boundary durable: commit the event record with the order, then relay it after commit.',
          'Consumers can then enforce idempotency through an inbox or processed-event record.',
        ],
      },
      {
        heading: 'Messaging stays explicit',
        paragraphs: [
          'Publishing is a named action with a concrete publisher. Consuming uses the consumer and the received message. Retry, rejection, and acknowledgement remain visible to code review.',
        ],
        code: `PROCEDURE Register USING consumer : MessageConsumer:
  CONSUME USING consumer AS message:
    DISPLAY "banking payment received"
  END-CONSUME
END-PROCEDURE`,
      },
      {
        heading: 'Where Data helps',
        paragraphs: [
          'Use Data for explicit JDBC transactions, connection pools, JPA or Hibernate adapters, messaging, RabbitMQ, Kafka, outbox delivery, and inbox processing.',
          'Choose JDBC for a narrow transaction boundary. Choose JPA or Hibernate when aggregate mapping is the real need. Keep one owner for each transaction.',
        ],
      },
      {
        heading: 'Developer workflow',
        paragraphs: [
          'Run tests against real PostgreSQL, RabbitMQ, and Kafka containers. Verify rollback, replay, idempotency, and timeout behavior. A green unit test without the real adapter boundary is not release evidence.',
          'Maven: org.kobol-lang.data:kobol-data-core:0.1.6',
          'Source: https://github.com/kobol-lang/kobol-data',
          'Order example: https://github.com/kobol-lang/kobol-capability-examples',
        ],
      },
    ],
  },
  {
    slug: 'kobol-observe-production-context',
    title: 'Kobol Observe: Put Production Context Next to the Business Action',
    description:
      'Use Kobol Observe to make operation traces and metrics part of the procedure that owns the business action.',
    summary: 'Measure the operation where it happens, without hiding tracing in unrelated wiring.',
    datePublished: '2026-12-21',
    sections: [
      {
        paragraphs: [
          'A production incident is easier to explain when the trace matches the business operation. Logging only at HTTP or framework boundaries can leave the important transition unnamed.',
          'Kobol Observe gives the procedure a visible operation scope and metric statement. The vendor exporter remains an adapter concern.',
        ],
      },
      {
        heading: 'Name the business operation',
        paragraphs: [
          'Wrap the part of the procedure that represents a real action. The trace name should describe the domain operation, not an internal method call.',
        ],
        code: `WITH OPERATION "banking.payment.accept" USING tracer:
  EVALUATE POLICY "payment-limit" VERSION "1"
    WITH facts
    USING rules
    GIVING decision
  RECORD METRIC "banking.payments.accepted" ADD 1
    USING meter DESCRIPTION "Payments accepted"
END-OPERATION`,
      },
      {
        heading: 'Where Observe helps',
        paragraphs: [
          'Use Observe for operation-level traces, counters, correlation flow, failure status, and adapter-neutral instrumentation. Add OpenTelemetry adapters when the deployment needs an external telemetry backend.',
          'Keep low-level transport metrics in the adapter. Keep domain-level names and status in Kobol.',
        ],
      },
      {
        heading: 'Developer workflow',
        paragraphs: [
          'Test operation names and metric values with in-memory exporters. Then exercise one complete request through the public capability example and confirm traces follow the same correlation ID.',
          'Maven: org.kobol-lang.observe:kobol-observe-core:0.1.6',
          'Source: https://github.com/kobol-lang/kobol-observe',
          'Example: https://github.com/kobol-lang/kobol-tutorial/tree/main/java-21/projects/banking-platform',
        ],
      },
    ],
  },
  {
    slug: 'kobol-rules-business-policies',
    title: 'Kobol Rules: Keep Policy Decisions Visible in the Business Procedure',
    description:
      'Evaluate versioned business policies from Kobol while policy engines and rule formats remain adapter details.',
    summary: 'Name the policy, version it, provide facts, and inspect the result.',
    datePublished: '2026-12-21',
    sections: [
      {
        paragraphs: [
          'Business rules often outlive the code path that invokes them. Limits, eligibility, pricing, and approval criteria change without becoming a new workflow.',
          'Kobol Rules exposes a clear policy call from the procedure while the rule runtime decides how that policy is stored and evaluated.',
        ],
      },
      {
        heading: 'Evaluate a named policy',
        paragraphs: [
          'The caller supplies named facts and receives a typed result. The policy name and version remain visible in code review.',
        ],
        code: `EVALUATE POLICY "payment-limit" VERSION "1"
  WITH facts
  USING rules
  GIVING decision`,
      },
      {
        heading: 'Where Rules helps',
        paragraphs: [
          'Use Rules when policy owners need isolated, versioned decisions without rewriting the surrounding transaction or messaging flow. Keep calculation-heavy domain operations in normal procedures; keep externally governed decisions in policies.',
          'Kobol Rules supports a core registry and vendor-specific adapters such as Drools.',
        ],
      },
      {
        heading: 'Developer workflow',
        paragraphs: [
          'Test the same facts against the registered policy version. Verify matched rules, emitted outputs, warnings, and traces explicitly. Do not hide policy defaults inside infrastructure code.',
          'Maven: org.kobol-lang.rules:kobol-rules-core:0.1.6',
          'Source: https://github.com/kobol-lang/kobol-rules',
        ],
      },
    ],
  },
  {
    slug: 'kobol-api-security-and-openapi',
    title: 'Kobol API: Security and OpenAPI as Explicit Procedure Inputs',
    description:
      'Authenticate access tokens and generate OpenAPI metadata from typed Kobol application procedures.',
    summary: 'Make security and API documentation explicit without moving business rules into the transport layer.',
    datePublished: '2026-12-21',
    sections: [
      {
        paragraphs: [
          'API wiring is often scattered across annotations, middleware, route definitions, and generated documentation. Kobol API keeps authentication and OpenAPI generation visible as operations in the procedure.',
        ],
      },
      {
        heading: 'Authenticate before protected work',
        paragraphs: [
          'The procedure names the token validator and receives a principal. Transport adapters still map HTTP headers and errors; the business procedure consumes the verified identity.',
        ],
        code: `AUTHENTICATE TOKEN access-token USING token-validator GIVING principal`,
      },
      {
        heading: 'Generate API documentation from metadata',
        paragraphs: [
          'OpenAPI generation uses endpoint metadata and a generator rather than duplicating route information in prose.',
        ],
        code: `GENERATE OPENAPI FROM api-metadata
  WITH endpoint-catalog
  USING openapi-generator
  GIVING api-document`,
      },
      {
        heading: 'Where API helps',
        paragraphs: [
          'Use API security for bearer-token validation, CORS policy, scopes, and plain security contracts. Use OpenAPI for endpoint catalogs and generated specifications.',
          'Keep HTTP hosting, serialization, and framework choice at the Java adapter boundary.',
        ],
      },
      {
        heading: 'Developer workflow',
        paragraphs: [
          'Test missing, invalid, and insufficiently scoped tokens separately. Verify generated OpenAPI contains every public route and no hidden internal endpoint.',
          'Maven: org.kobol-lang.api:kobol-api-security:0.1.6',
          'Maven: org.kobol-lang.api:kobol-api-openapi:0.1.6',
          'Source: https://github.com/kobol-lang/kobol-api',
        ],
      },
    ],
  },
  {
    slug: 'kobol-resilience-failure-behavior',
    title: 'Kobol Resilience: Name Failure Behavior Where the Business Operation Runs',
    description:
      'Apply timeout and retry policies in Kobol procedures with explicit names and explicit boundaries.',
    summary: 'Make delay, retry, and failure behavior reviewable beside the operation they protect.',
    datePublished: '2026-12-21',
    sections: [
      {
        paragraphs: [
          'A resilient system is not one that retries everything. It is one that names which operation may take time, which failures may repeat, and which boundaries must stop trying.',
          'Kobol Resilience keeps that decision beside the business operation instead of hiding it in a broad annotation or global policy.',
        ],
      },
      {
        heading: 'Protect authorization with a timeout',
        paragraphs: [
          'The policy name identifies the operation for metrics and configuration. The wrapped block remains the readable unit of work.',
        ],
        code: `WITH TIMEOUT "banking.payment.authorize" USING resilience:
  WITH OPERATION "banking.payment.accept" USING tracer:
    EVALUATE POLICY "payment-limit" VERSION "1"
      WITH facts
      USING rules
      GIVING decision
    RECORD METRIC "banking.payments.accepted" ADD 1
      USING meter DESCRIPTION "Payments accepted"
  END-OPERATION
END-TIMEOUT`,
      },
      {
        heading: 'Retry an idempotent boundary',
        paragraphs: [
          'Retry only when the wrapped operation can safely repeat. Transaction and outbox patterns make that boundary explicit.',
        ],
        code: `WITH RETRY "banking.payment.publish" USING resilience:
  TRANSACTION USING transactions AS unit:
    PUBLISH envelope USING publisher
  END-TRANSACTION
END-RETRY`,
      },
      {
        heading: 'Where Resilience helps',
        paragraphs: [
          'Use the Kobol timeout and retry blocks around slow or failure-prone boundaries. The Java resilience ports also expose circuit-breaker and bulkhead policies for adapter-level composition.',
          'Do not use resilience controls to conceal incorrect business logic or non-idempotent writes.',
        ],
      },
      {
        heading: 'Developer workflow',
        paragraphs: [
          'Test timing, retry count, terminal failure, and policy name. Test the wrapped operation directly and through the adapter. Make sure retries preserve idempotency.',
          'Maven: org.kobol-lang.resilience:kobol-resilience-core:0.1.6',
          'Source: https://github.com/kobol-lang/kobol-resilience',
        ],
      },
    ],
  },
  {
    slug: 'the-kobol-project',
    title: 'The Kobol Project',
    description:
      'Why Kobol favors readable code, exact numbers, and a gentle learning path while keeping the JVM ecosystem available.',
    summary: 'Readable business code, exact arithmetic, and an open door to Java.',
    datePublished: '2026-06-08',
    sections: [
      {
        paragraphs: [
          'When I started Kobol, I was not trying to build the most powerful language in the room. I was trying to build one more people could actually read.',
          'There is a long tradition behind that choice. Early business languages were built on a simple idea: everyday people, not only trained specialists, should be able to describe real work to a computer. Kobol keeps that idea and rebuilds it on a modern JVM foundation.',
        ],
      },
      {
        heading: 'Plain words first',
        paragraphs: [
          'Kobol uses familiar language. You say DISPLAY, ADD, MOVE, or FOR EACH, and the program does the named thing. Thinking should go into the business problem, not into decoding punctuation.',
        ],
      },
      {
        heading: 'Exact by default',
        paragraphs: [
          'Business code needs stable numeric behavior. Kobol uses DECIMAL and MONEY for exact fixed-point work, while Java interop keeps the full JVM ecosystem available.',
        ],
      },
      {
        heading: 'The open door',
        paragraphs: [
          'Readable code gives domain experts and software developers a shared place to work. Clear syntax does not require weak types, hidden flow, or COBOL fall-through. Kobol keeps explicit structure and predictable behavior.',
          'That is the whole project: keep it readable, keep it honest about numbers, and keep the door open.',
        ],
      },
    ],
  },
  {
    slug: 'kobol-016-three-jvm-targets',
    title: 'Kobol 0.1.6: One Language, Three JVM Targets',
    description:
      'Kobol 0.1.6 supports Java 21, Java 17, and Java 8 through one language and target-specific compiler distributions.',
    summary: 'Choose Java 8, 17, or 21 without changing the language you learn.',
    datePublished: '2026-12-21',
    sections: [
      {
        paragraphs: [
          'Kobol now has one public language story across three JVM floors. Kobol 21 uses the core compiler. Kobol Compact targets Java 17 and Java 8.',
          'That split is about runtime compatibility, not three languages. The same readable syntax, records, procedures, tests, and JVM interop remain available across the target lines.',
        ],
      },
      {
        heading: 'Why the target JVM matters',
        paragraphs: [
          'Runtime compatibility shapes more than the first install. It controls dependency selection, bytecode, test execution, container images, and the support floor for production teams.',
          'A project that must run on Java 8 needs those limits enforced across the dependency graph. A Java 21 project can use newer JVM facilities such as virtual threads. A Java 17 project sits between those constraints and capabilities.',
        ],
      },
      {
        heading: 'Choose the floor, not a dialect',
        paragraphs: [
          'Use Java 21 for the newest JVM capabilities. Use Java 17 for modern long-term support environments. Use Java 8 where legacy infrastructure is still part of the real system.',
          'The compact distributions keep target-specific bytecode and dependencies separate, so a Java 8 project does not accidentally pull Java 17-only code.',
        ],
      },
      {
        heading: 'Published as one release family',
        paragraphs: [
          'Core and Compact releases use the same 0.1.6 version, but remain separate products. Core publishes the Java 21 compiler and runtime. Compact publishes Java 8 and Java 17 distributions with target-specific artifacts.',
          'That separation lets teams select the correct JVM floor without forcing all capability modules to move at once.',
        ],
      },
      {
        heading: 'One editor story',
        paragraphs: [
          'The shared kobol-lang.kobol-language-support extension works on all three targets. Set the runtime target to 21, 17, or 8 and the extension selects the matching compiler.',
        ],
      },
      {
        heading: 'Proof before convenience',
        paragraphs: [
          'Each compiler line is tested with its own JVM. Public tutorials compile and run 30 lessons per target, while the banking validation projects prove integration through PostgreSQL, RabbitMQ, and Kafka.',
          'The result is a three-target release model with a single language story and explicit compatibility boundaries.',
        ],
      },
    ],
  },
  {
    slug: 'why-kobol-is-not-cobol',
    title: 'A Third Path for Long-Lived COBOL Systems',
    description:
      'A respectful case for Kobol as a migration option when keeping a legacy language and rewriting into unrelated syntax both carry unacceptable costs.',
    summary: 'Preserve business readability without preserving the legacy runtime model.',
    datePublished: '2026-12-21',
    sections: [
      {
        paragraphs: [
          'A long-lived business system can become trapped between two costly choices. Keeping the old code untouched preserves familiar behavior, but the platform, staffing model, and delivery constraints may no longer match the organization. Rewriting everything in a language with a very different shape can preserve the JVM or cloud target, but domain experts and maintenance teams lose the readable form they already know.',
          'Neither choice is a criticism of COBOL or of modern languages. COBOL remains one of the most consequential business languages ever created. Java, C#, Python, and other languages each solve broad problems well. The hard part is that a migration may need both worlds at once: recognizable business flow and a modern runtime.',
        ],
      },
      {
        heading: 'The migration cost is not only syntax',
        paragraphs: [
          'The expensive part of a business-system migration is rarely changing punctuation. Teams must preserve rules that have accumulated over years, understand hidden assumptions, recreate batch and transaction behavior, and prove that money, dates, files, and records still mean exactly what they meant before.',
          'A rewrite should therefore reduce distance for the people who maintain the rules, not only satisfy a new deployment target. When every business step becomes a different abstraction, review becomes harder and mistakes can hide inside a technically successful migration.',
        ],
      },
      {
        heading: 'Kobol keeps the useful mental model',
        paragraphs: [
          'Kobol keeps readable verbs, records, named conditions, exact decimal arithmetic, explicit procedures, and data-oriented thinking. Business reviewers can still follow the sequence of work, while developers get JVM interoperability and a modern module and tooling ecosystem.',
          'This is representation, not imitation. Kobol does not preserve fall-through paragraphs, hidden control flow, ambient state, or weak conversion behavior. It makes the migrated meaning explicit so the new program can be reviewed and tested on its own terms.',
        ],
      },
      {
        heading: 'Not a claim of automatic compatibility',
        paragraphs: [
          'Kobol is not source-compatible with COBOL. A migration remains engineering work: copybooks, files, records, programs, and operational assumptions still need mapping. The goal is not to rename old source and call it done.',
          'The goal is to move through a language that keeps the business shape recognizable while producing a typed JVM program with clear tests, modules, diagnostics, and deployment paths.',
        ],
      },
      {
        heading: 'A practical third path',
        paragraphs: [
          'Teams can keep COBOL where it remains the right operational choice, migrate suitable components to existing mainstream languages, and use Kobol where readable business logic and the JVM need to meet.',
          'That is a respectful migration strategy. It avoids pretending one language is best for every system, while giving long-lived business software another path forward.',
        ],
      },
      {
        heading: 'A focused migration can prove the case',
        paragraphs: [
          'Begin with one bounded component whose rules matter and whose boundaries are clear. Move records and procedures, preserve transaction and file semantics, write explicit tests, and compare outputs against the existing system.',
          'The public banking tutorial follows that shape on Java 8, 17, and 21. It shows how a real domain can keep readable Kobol behavior while persistence, messaging, and infrastructure remain explicit JVM concerns.',
          'That evidence matters more than a broad modernization promise. A successful narrow path gives a team real cost, risk, and staffing data before it commits the rest of the estate.',
        ],
      },
      {
        heading: 'When Kobol is a good fit',
        paragraphs: [
          'Kobol is a strong option when reviewers need business flow to stay readable, the destination uses the JVM, exact decimal behavior matters, and the team wants a gradual path rather than a wholesale platform change.',
          'It is not the right answer for every system. Teams should still choose the language that best matches their operational constraints. Kobol expands that choice where readable business software and the JVM need to meet.',
        ],
      },
      {
        heading: 'Explore the migration path',
        paragraphs: [
          'Read the public Kobol tutorial and banking projects: https://github.com/kobol-lang/kobol-tutorial',
          'Review the capability examples: https://github.com/kobol-lang/kobol-capability-examples',
          'See published Kobol capabilities: https://kobol-lang.org/capabilities',
          'Start with the target JVM already used in production: https://kobol-lang.org/#install',
        ],
      },
    ],
  },
  {
    slug: 'one-extension-three-targets',
    title: 'One VS Code Extension for Three JVM Targets',
    description:
      'The Kobol extension supports Java 8, 17, and 21 without creating competing editor extensions.',
    summary: 'One extension. One language ID. Three compiler targets.',
    datePublished: '2026-12-21',
    sections: [
      {
        paragraphs: [
          'Editor tooling should not fragment with every runtime line. Kobol ships one extension, kobol-lang.kobol-language-support, for VS Code Marketplace and Open VSX.',
          'Set kobol.runtimeTarget to 8, 17, or 21. The extension resolves the matching compiler, starts the target-compatible language server, and keeps build commands aligned with the project.',
        ],
      },
      {
        heading: 'Different editors, one extension identity',
        paragraphs: [
          'The same package ID is published to the Visual Studio Marketplace and Open VSX. Users get one language identity regardless of which editor marketplace they use.',
        ],
      },
      {
        heading: 'What remains shared',
        paragraphs: [
          'Syntax highlighting, snippets, diagnostics, navigation, tests, and commands use one codebase. The compiler target changes; the editor identity does not.',
        ],
      },
      {
        heading: 'What changes per target',
        paragraphs: [
          'The extension does not pretend that Java 8 and Java 21 are interchangeable. Each target resolves its own compiler release and starts the matching LSP implementation. Java 21 prefers the native compiler with a fat-JAR fallback. Compact uses the matching Java 8 or Java 17 archive.',
        ],
      },
      {
        heading: 'Why this matters for teams',
        paragraphs: [
          'Teams can standardize one editor workflow while projects move across different JVM floors. Training, snippets, diagnostics, and navigation remain stable, and deployment compatibility stays explicit.',
        ],
      },
    ],
  },
  {
    slug: 'banking-flow-with-kobol',
    title: 'Building an End-to-End Banking Flow with Kobol',
    description:
      'A public Kobol banking example covers domain rules, persistence, messaging, observability, and JVM Testcontainers.',
    summary: 'One project proves Kobol across real business flow and infrastructure.',
    datePublished: '2026-12-21',
    sections: [
      {
        paragraphs: [
          'Kobol 0.1.6 includes public banking capability projects for Java 8, 17, and 21. They exercise more than syntax: domain logic, persistence boundaries, messaging, rules, resilience, and observability all have concrete paths.',
        ],
      },
      {
        heading: 'Kobol owns business behavior',
        paragraphs: [
          'Native Kobol source owns the domain rules and orchestration. Java owns infrastructure construction and Testcontainers lifecycle. That boundary keeps production business behavior readable without hiding vendor setup.',
        ],
      },
      {
        heading: 'Infrastructure remains explicit',
        paragraphs: [
          'The sample starts PostgreSQL, RabbitMQ, and Kafka through Testcontainers. Those dependencies make the failure modes visible: transactions must commit correctly, messages must be acknowledged, and retries must not duplicate effects.',
        ],
      },
      {
        heading: 'The proof runs in CI',
        paragraphs: [
          'The tutorial workflow compiles public lessons and runs Testcontainers validation on Java 8, 17, and 21. The capability example separately verifies the order-service slice against stable Maven artifacts.',
        ],
      },
      {
        heading: 'What the example proves',
        paragraphs: [
          'The order service proves one transaction owner, atomic business and outbox writes, idempotent projection, correlation propagation, security checks, and resilience around requests.',
          'The banking tutorial expands that evidence across Java 8, 17, and 21 with flow, jobs, durable workflows, rules, persistence, messaging, and observability.',
        ],
      },
      {
        heading: 'Use it as an integration model',
        paragraphs: [
          'Start with the module that owns the business problem. Add vendor adapters only at the boundary. Keep configuration and infrastructure visible. Then test the full path against real services before treating the example as a reusable design.',
        ],
      },
      {
        heading: 'Explore the code',
        paragraphs: [
          'Capability examples: https://github.com/kobol-lang/kobol-capability-examples',
          'Tutorial projects: https://github.com/kobol-lang/kobol-tutorial',
          'Published capability modules: https://kobol-lang.org/capabilities',
        ],
      },
    ],
  },
]

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug)
}
