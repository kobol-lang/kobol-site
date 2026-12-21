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
        heading: 'Start with a migration decision, not a rewrite slogan',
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
        heading: 'Choose the floor, not a dialect',
        paragraphs: [
          'Use Java 21 for the newest JVM capabilities. Use Java 17 for modern long-term support environments. Use Java 8 where legacy infrastructure is still part of the real system.',
          'The compact distributions keep target-specific bytecode and dependencies separate, so a Java 8 project does not accidentally pull Java 17-only code.',
        ],
      },
      {
        heading: 'One editor story',
        paragraphs: [
          'The shared kobol-lang.kobol-language-support extension works on all three targets. Set the runtime target to 21, 17, or 8 and the extension selects the matching compiler.',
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
        heading: 'What remains shared',
        paragraphs: [
          'Syntax highlighting, snippets, diagnostics, navigation, tests, and commands use one codebase. The compiler target changes; the editor identity does not.',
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
        heading: 'The proof runs in CI',
        paragraphs: [
          'The tutorial workflow compiles public lessons and runs Testcontainers validation on Java 8, 17, and 21. The capability example separately verifies the order-service slice against stable Maven artifacts.',
        ],
      },
    ],
  },
]

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug)
}
