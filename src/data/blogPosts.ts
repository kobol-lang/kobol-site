export interface BlogSection {
  heading?: string
  paragraphs: string[]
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
    datePublished: '2026-12-22',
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
    datePublished: '2026-12-23',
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
    datePublished: '2026-12-24',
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
