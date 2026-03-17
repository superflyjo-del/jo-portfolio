export default function JoannePortfolioSite() {
  const expertise = [
    'AI product and platform design',
    'Executive experience strategy',
    'DesignOps and organisational transformation',
    'Healthcare and regulated service innovation',
    'Financial services and enterprise ecosystems',
    'Brand, creative direction, and digital storytelling',
  ];

  const stats = [
    { value: '5+', label: 'AI-led products shaped across finance, pharma, and automotive' },
    { value: '3', label: 'platform-scale AI experiences architected with GPT and predictive systems' },
    { value: '+30%', label: 'faster MVP delivery through AI-enabled design workflows' },
    { value: '10+', label: 'major client accounts spanning healthcare, media, retail, and banking' },
  ];

  const caseStudies = [
    {
      title: 'Publicis Groupe, CoreAI',
      category: 'Flagship AI platform',
      summary:
        'Led strategic design for Publicis Groupe’s flagship AI platform, shaping the experience system and turning complex technical capability into intuitive, human-centred tools across media, creative, software, and operations.',
      impact: [
        'Defined cross-business experience patterns',
        'Directed MVPs including media planning and generative review tools',
        'Helped shape GenCanvas, a real-time collaborative creative workflow experience',
      ],
    },
    {
      title: 'AXA, AI Insurance Platform Prototype',
      category: 'AI product strategy',
      summary:
        'Led the strategic vision and UX for a hyper-personalised insurance experience for underserved UK micro-SMEs, combining LLMs, CRM and CDP signals, generative content, chatbot support, and quote tooling.',
      impact: [
        'Reframed SME insurance as a clearer digital journey',
        'Used real-time data to personalise acquisition',
        'Positioned AXA as a more progressive AI-led insurer',
      ],
    },
    {
      title: 'HCA, Future Vision',
      category: 'Healthcare transformation',
      summary:
        'Directed the creative and strategic vision for a connected healthcare experience, grounded in research, stakeholder workshops, service mapping, and operating model design.',
      impact: [
        'Identified digital gaps across 100+ sites',
        'Defined the MyHCA personalised platform concept',
        'Proposed governance, CMS architecture, and digital service model',
      ],
    },
    {
      title: 'ViiV, Health Edu AI',
      category: 'Conversational healthcare AI',
      summary:
        'Led the strategic design of a personalised AI-powered discovery platform for healthcare professionals, replacing friction-heavy search with a dialogue-based content experience.',
      impact: [
        'Enabled natural language access to medical content',
        'Designed for localisation and scalability',
        'Improved relevance and speed of content discovery',
      ],
    },
    {
      title: 'UBS, Prospect Engine',
      category: 'Wealth experience design',
      summary:
        'Designed an empathetic profiling and decision-support experience for HNW and UHNW clients, using behavioural, psychographic, and life-stage insight to shift advisory conversations from products to purpose.',
      impact: [
        'Created modular profiling journeys',
        'Enabled more tailored wealth recommendations',
        'Differentiated the digital advisory experience through emotional intelligence',
      ],
    },
    {
      title: 'NatWest, Mortgage Platform',
      category: 'Financial services platform',
      summary:
        'Reimagined the home-buying journey for first-time buyers through experience mapping, emotional journey design, and proactive service concepts that reduced complexity and improved confidence.',
      impact: [
        'Mapped major decision points end to end',
        'Introduced concepts like License to House Hunt',
        'Made the mortgage process feel more supportive and intuitive',
      ],
    },
  ];

  const principles = [
    {
      title: 'Strategic by default',
      text: 'Works at the intersection of product, experience, operations, and AI, helping organisations turn technical ambition into usable systems and meaningful customer outcomes.',
    },
    {
      title: 'Built for complexity',
      text: 'Translates fragmented ecosystems, regulation, and technical depth into experiences that feel coherent, elegant, and commercially grounded.',
    },
    {
      title: 'Exec-ready leadership',
      text: 'Moves comfortably from C-suite conversations to hands-on experience direction, building alignment, momentum, and quality across teams.',
    },
    {
      title: 'Designs for scale',
      text: 'Creates modular systems, operating models, and repeatable methods that raise the bar while making delivery faster and more resilient.',
    },
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#f5f1ea] selection:bg-[#f5f1ea] selection:text-[#0a0a0a]">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.08),transparent_25%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow">Joanne Hippolyte</p>
              <h1 className="hero-title">
                Executive design leadership for AI, enterprise transformation, and category-defining digital experiences.
              </h1>
              <p className="hero-copy">
                Multi-vertical design leader with a track record spanning AI innovation, healthcare, financial services, DesignOps, media, and brand-led transformation.
              </p>

              <div className="chip-wrap">
                {expertise.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:pl-10">
              <div className="perspective-box">
                <p className="eyebrow">Perspective</p>
                <p className="perspective-copy">
                  I work where strategy, systems, and experience meet, helping organisations turn emerging technology and operational complexity into products people can actually use, trust, and value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-alt border-b border-white/10">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="container section-pad">
          <div className="work-grid">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="section-title">
                Strategic work across AI, healthcare, banking, and platform transformation.
              </h2>
              <p className="section-copy">
                A curated edit of portfolio work that shows range, leadership, and the ability to turn ambiguity into momentum.
              </p>
            </div>

            <div className="cards-stack">
              {caseStudies.map((study) => (
                <article key={study.title} className="case-card">
                  <div className="case-layout">
                    <div className="case-main">
                      <p className="eyebrow">{study.category}</p>
                      <h3 className="case-title">{study.title}</h3>
                      <p className="case-summary">{study.summary}</p>
                    </div>
                    <div className="case-impact">
                      <p className="impact-title">Key impact</p>
                      <div className="impact-list">
                        {study.impact.map((item) => (
                          <div key={item} className="impact-item">
                            <span className="impact-dot" />
                            <p>{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-alt border-b border-white/10">
        <div className="container section-pad">
          <div className="work-grid">
            <div>
              <p className="eyebrow">Leadership lens</p>
              <h2 className="section-title">
                A point of view shaped by systems, people, and possibility.
              </h2>
            </div>
            <div className="principles-grid">
              {principles.map((item) => (
                <div key={item.title} className="principle-card">
                  <h3 className="principle-title">{item.title}</h3>
                  <p className="principle-copy">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container section-pad">
          <div className="contact-card">
            <p className="eyebrow">Contact</p>
            <div className="contact-grid">
              <div>
                <h2 className="section-title">
                  Available for senior design leadership, AI innovation, and experience transformation roles.
                </h2>
                <p className="section-copy">
                  For opportunities spanning executive design, enterprise product strategy, DesignOps, and future-facing digital transformation.
                </p>
              </div>
              <div className="contact-meta">
                <p>jhippolyte@btinternet.com</p>
                <p>0774 389 5941</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
