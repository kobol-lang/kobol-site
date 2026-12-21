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
    title: 'Why Kobol Is Not COBOL',
    description:
      'Kobol is inspired by COBOL readability, but it is a new JVM language with explicit control flow and modern safety.',
    summary: 'The familiar prose stays. Fall-through, ambient state, and weak typing do not.',
    datePublished: '2026-12-22',
    sections: [
      {
        paragraphs: [
          'Kobol keeps the useful idea behind early business languages: code should read like the work it describes. It does not copy the entire COBOL runtime or programming model.',
          'Kobol is not source-compatible with COBOL. Existing programs need a deliberate rewrite, with their business rules preserved and their implicit behavior made explicit.',
        ],
      },
      {
        heading: 'What stays',
        paragraphs: [
          'Readable verbs, records, exact decimal arithmetic, named conditions, and data-oriented thinking remain useful.',
        ],
      },
      {
        heading: 'What stays out',
        paragraphs: [
          'Kobol rejects hidden control flow, fall-through paragraphs, ambient mutable state, and weak type conversions. Modern explicit modules, immutable values where practical, and clear errors matter more than cosmetic compatibility.',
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
