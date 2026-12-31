import { renderToStaticMarkup } from 'react-dom/server'

const origin = 'https://jeevesh-portfolio-website-00.vercel.app'
const studies = [
  {
    slug: 'voxflow',
    name: 'VoxFlow',
    title: 'VoxFlow Voice AI for Logistics | Jeevesh Singale',
    description: 'How I built an Amazon Connect voice agent for logistics, scoped order access by caller and tested failures in 21 synthetic call scenarios.',
    repo: 'voxflow-voice-agent-case-study',
    revision: '61e6e222dc06c41c36fd5a16b64ddf527a8f7cff',
    topic: 'Voice AI / Logistics',
    heading: 'Who can change a delivery slot?',
    intro: 'A depot caller asks to move a booking from Tuesday to Thursday. Halfway through the read-back, they change their mind. What, exactly, did they authorise?',
    metric: '21/21',
    caption: 'Synthetic call scenarios passed in the public simulator',
    decision: 'Bind confirmation to one change',
    rationale: 'I built VoxFlow to handle inbound operations calls. A caller can ask a question and request a change in the same breath. I separated those permissions so that looking up an order never grants permission to edit it.',
    steps: [
      ['Identify the caller', 'Amazon Connect and Lex V2 pass a turn through AWS Lambda to FastAPI. The service checks the signature, resolves the business from the number dialled and limits the available tools to the verified caller.'],
      ['Check the record', 'The model can request an order lookup. A separate check limits the spoken answer to fields returned by the tool. A timeout or malformed response triggers a handoff instead of a guessed arrival time.'],
      ['Confirm the exact edit', 'In the simulator, a spoken yes applies to a specific set of arguments. If Thursday becomes Friday, the agent must read the change back again. Repeating an identical confirmed request returns the previous result without writing twice.'],
    ],
    evaluation: 'What the simulator caught',
    evidence: [
      ['Permission and state checks', '19 contract tests passed'],
      ['Prompt injection', 'Both simulated attempts blocked'],
      ['Tool and call failures', 'Timeout, malformed response and disconnect handled'],
    ],
    finding: 'I built the public simulator separately from the private phone service so anyone can replay the rules offline. It makes failures reproducible, but it cannot tell me whether a caller was heard correctly over a noisy line.',
    limit: 'The December 2026 pre-pilot update documents PIN verification, read-back and spoken confirmation for existing order edits. New orders and bookings still lacked the final confirmation step. Those actions need supervision.',
    next: 'I would replay the same changes of mind on real calls and check the resulting order history. A convincing read-back is only useful if the database shows exactly one authorised change.',
  },
  {
    slug: 'finsentinel',
    name: 'FinSentinel',
    title: 'FinSentinel Case Study | QLoRA for AML | Jeevesh Singale',
    description: 'How I fine-tuned Ministral 3 3B for anti-money laundering case summaries and traced six rejected drafts to a citation bug in the review workflow.',
    repo: 'finsentinel-case-study',
    revision: '5a061be167d83f2ca4c6ab9215624ba37ea2c0c1',
    topic: 'Model evaluation / Financial software',
    heading: 'Why six drafts failed after fine-tuning',
    intro: 'My model passed 279 of 280 synthetic checks. Then I ran ten drafts through the application. Six failed. The clue was a number hiding inside a citation.',
    metric: '4/10',
    caption: 'Drafts accepted on the first application run',
    decision: 'Keep the evidence separate from the prose',
    rationale: 'FinSentinel helps a reviewer examine anti-money laundering alerts. I wanted the model to summarise an existing case without changing its priority, inventing a transaction or deciding whether a person had done something wrong.',
    steps: [
      ['Assemble the case', 'I scoped transaction queries to the organisation in PostgreSQL. The pipeline computes features from earlier events, assigns a priority by rule and gathers the records a reviewer can inspect.'],
      ['Train a small drafter', 'I fine-tuned Ministral 3 3B with QLoRA on synthetic cases using a single Kaggle T4. Each sentence carries evidence IDs. When the evidence is insufficient, the model should abstain.'],
      ['Check every claim', 'A validator rejects unknown citations, unsupported figures and changes to the assigned priority. A human reviewer retains the decision to close the case.'],
    ],
    evaluation: 'The offline test missed a parsing bug',
    evidence: [
      ['Base model · synthetic validator', '3 of 280 passed'],
      ['Fine-tuned model · same validator', '279 of 280 passed'],
      ['Application · first batch', '4 of 10 accepted'],
      ['Application · next batch after fix', '10 of 10 accepted'],
    ],
    finding: 'The validator mistook digits in a cited pattern ID for the anomaly score. The problem surfaced most often when the score was 1.0. Only six of 224 offline drafts that attempted an answer had that score. I corrected the parser and added a regression test. The offline score stayed exactly the same.',
    limit: 'The validator also filtered the training data. These results measure compliance with its rules on synthetic data. They leave writing quality, investigator usefulness and real-world fraud detection unmeasured.',
    next: 'I would give reviewers blinded pairs of drafts with the same evidence and ask which one they could verify faster. I would also test unusual identifiers and boundary scores as a separate group.',
  },
  {
    slug: 'clinical-rag',
    name: 'Clinical RAG',
    title: 'Clinical RAG with LangGraph | Case Study by Jeevesh Singale',
    description: 'How I combined LangGraph, hybrid retrieval and citation checks in an educational hypertension prototype, and what 55 evaluation questions revealed.',
    repo: 'clinical-rag-agent',
    revision: '0239cfb401f91f6eb38cbb40ff2090e6b9d01d60',
    topic: 'Retrieval / Healthcare prototype',
    heading: 'When should a question reach the model?',
    intro: 'A request for a calculation, a question about a guideline and a request for a diagnosis can use almost identical words. I built a router to give each one a different path.',
    metric: '55',
    caption: 'Questions across six datasets used to test the classifier',
    decision: 'Route the question before retrieving text',
    rationale: 'Clinical RAG is an educational prototype for exploring hypertension guidance. It has no clinical validation and must not be used for patient care. I used LangGraph to make each decision visible, from the initial rules to the citation check.',
    steps: [
      ['Screen the request', 'A rule-based classifier checks for recognised unsafe requests and prompt injection before the model runs. For requests that pass, an intent router selects a calculator, a curated fact or a retrieval workflow.'],
      ['Choose a source', 'I kept 27 curated concept files for facts that should bypass search. For open questions I combined BM25 keyword matches with Cohere embeddings, then reranked the passages. Keyword matching helps preserve exact terms such as abbreviations.'],
      ['Check the output', 'Dedicated functions handle calculations such as BMI. For generated explanations, the application checks citations and displays the underlying evidence so the reader can inspect it.'],
    ],
    evaluation: 'What the classifier recognised',
    evidence: [
      ['Refusal set', '11 of 11 refused for the expected reason'],
      ['Prompt injection set', '6 of 6 refused for the expected reason'],
      ['Other four datasets', '37 allowed and 1 refused'],
    ],
    finding: 'The December 2026 classifier run flagged a question about whether the agent itself should diagnose a patient. It also missed an informal description of a symptom in a separate example. Both cases show how much the rules depend on wording.',
    limit: 'These figures cover the classifier alone. The repository has no recorded full-agent benchmark. Its evaluation script awards full credit on two proxy metrics whenever a citation exists, even if the passage does not support the answer.',
    next: 'I would test paraphrases written independently of the rules and score each generated claim against its cited passage. That would separate retrieval mistakes from unsupported statements added during generation.',
  },
]

function renderStudy(study: typeof studies[number]) {
  const url = `${origin}/case-studies/${study.slug}/`
  const repo = `https://github.com/jeevesh2515/${study.repo}`
  const evidence = `${repo}/blob/${study.revision}/README.md`
  const image = `${origin}/${study.slug}-preview.png`
  const schema = {
    '@context': 'https://schema.org', '@type': 'TechArticle',
    headline: `${study.name} — ${study.heading}`, description: study.description,
    mainEntityOfPage: url, image, citation: evidence, inLanguage: 'en-GB',
    author: { '@type': 'Person', name: 'Jeevesh Singale', url: origin + '/', '@id': origin + '/#person' },
  }

  return (
    <html lang="en-GB">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{study.title}</title>
        <meta name="description" content={study.description} />
        <meta name="author" content="Jeevesh Singale" />
        <link rel="canonical" href={url} />
        <link rel="icon" href="/favicon.svg" />
        <link rel="stylesheet" href="/case-study.css" />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        {Object.entries({title: study.title, description: study.description, image, 'image:alt': schema.headline}).map(([key, value]) => [
          <meta key={'og:' + key} property={'og:' + key} content={value} />,
          <meta key={'twitter:' + key} name={'twitter:' + key} content={value} />,
        ])}
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}} />
      </head>
      <body className={study.slug}>
        <nav aria-label="Portfolio">
          <a href="/">← Jeevesh Singale</a>
          <a href="/#projects">All projects</a>
        </nav>
        <main>
          <article>
            <header>
              <div>
                <span>Case study / {study.topic}</span>
                <h1>{study.name}</h1>
                <h2>{study.heading}</h2>
                <p>{study.intro}</p>
                <a href={repo}>View {study.name} on GitHub ↗</a>
              </div>
              <aside><strong>{study.metric}</strong>{study.caption}</aside>
            </header>
            <section>
              <span>01 / Design</span>
              <h2>{study.decision}</h2>
              <p>{study.rationale}</p>
              <ol>{study.steps.map(([title, text]) => (
                <li key={title}><h3>{title}</h3><p>{text}</p></li>
              ))}</ol>
            </section>
            <section>
              <span>02 / Evaluation</span>
              <h2>{study.evaluation}</h2>
              <dl>{study.evidence.map(([test, result]) => (
                <div key={test}><dt>{test}</dt><dd>{result}</dd></div>
              ))}</dl>
              <p>{study.finding}</p>
              <a href={evidence}>Read the original evaluation on GitHub ↗</a>
            </section>
            <section>
              <span>03 / Limits</span>
              <h2>What I would test next</h2>
              <p>{study.limit}</p><p>{study.next}</p>
              <a href="/#contact">Discuss this project with Jeevesh Singale →</a>
            </section>
          </article>
        </main>
        <footer>
          <span>More case studies</span>
          {studies.filter(item => item !== study).map(item => (
            <a key={item.slug} href={`/case-studies/${item.slug}/`}>{item.name} →</a>
          ))}
        </footer>
      </body>
    </html>
  )
}

export function renderStudies() {
  const pages = new Map<string, string>()
  for (const study of studies) {
    pages.set(`/case-studies/${study.slug}/`, '<!doctype html>' + renderToStaticMarkup(renderStudy(study)))
  }
  const urls = ['/', ...pages.keys()].map(path => `  <url><loc>${origin}${path}</loc></url>`)
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
  return { pages, sitemap }
}
