import { Cursor } from "@/components/Cursor";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Reveal } from "@/components/Reveal";
import { BookingWidget } from "@/components/BookingWidget";

export default function Landing() {
  return (
    <>
      <Cursor />

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-5 md:px-14 md:py-6 flex justify-between items-center bg-ink/80 backdrop-blur-md border-b border-rule">
        <a href="#hero" className="flex items-center gap-3 group">
          <svg className="w-[32px] md:w-[48px] transition-transform duration-300 group-hover:scale-105" viewBox="0 0 48 54" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="fruitFill" x1="20%" y1="10%" x2="80%" y2="90%">
                <stop offset="0%" stopColor="#E8365D"/>
                <stop offset="60%" stopColor="#C0143C"/>
                <stop offset="100%" stopColor="#8A0E2A"/>
              </linearGradient>
              <linearGradient id="crownFill" x1="30%" y1="0%" x2="70%" y2="100%">
                <stop offset="0%" stopColor="#C0143C"/>
                <stop offset="100%" stopColor="#7A0A22"/>
              </linearGradient>
            </defs>
            <path d="M24 18 C22 18 20 17 19 16 L17 10 L20 13 L21 8 L24 12 L27 8 L28 13 L31 10 L29 16 C28 17 26 18 24 18Z" fill="url(#crownFill)"/>
            <path d="M24 18 C18 18 11 22 8 29 C5 36 7 44 13 49 C16 51.5 20 53 24 53 C28 53 32 51.5 35 49 C41 44 43 36 40 29 C37 22 30 18 24 18Z" fill="url(#fruitFill)"/>
            <ellipse cx="24" cy="18.5" rx="5.5" ry="1.5" fill="#8A0E2A" opacity="0.5"/>
          </svg>
          <span className="font-display italic text-lg md:text-xl text-white tracking-tight">Pomgrenate</span>
        </a>
        <div className="hidden md:flex items-center gap-8 font-mono text-[10px] tracking-[1.5px] uppercase">
          <a href="#about" className="text-dim hover:text-pale transition-colors">About</a>
          <a href="#services" className="text-dim hover:text-pale transition-colors">Strategy</a>
          <a href="#work" className="text-dim hover:text-pale transition-colors">Work</a>
          <a href="#book" className="rb-text font-bold">Book a call</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="relative pt-[160px] pb-16 md:pt-[200px] md:pb-[120px] px-6 md:px-14 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-24 border-b border-rule min-h-[90vh]">
        <div className="flex flex-col justify-center">
          <Reveal>
            <div className="font-mono text-[9px] md:text-[10px] tracking-[2px] uppercase text-mid mb-8 flex flex-wrap items-center gap-2">
              <span className="text-white font-medium">Bilel Bouraoui</span>
              <span className="text-dim">·</span>
              <span>Founder of Pomgrenate · Former Principal PM, Mailchimp</span>
            </div>
            <h1 className="font-display text-[40px] md:text-[64px] lg:text-[84px] leading-[1.05] tracking-[-2px] text-white mb-12">
              <span className="block">The AI strategy</span>
              <span className="block text-pale">that makes your company</span>
              <span className="block">harder to <em className="italic rb-text">compete with</em></span>
            </h1>
            
            <div className="bg-ink-2 p-8 md:p-10 border border-rule relative max-w-[600px]">
              <div className="absolute top-0 left-0 right-0 h-[1px] rb-bg" />
              <div className="font-mono text-[9px] tracking-[2px] text-dim uppercase mb-4">The engagement</div>
              <div className="font-display text-xl md:text-2xl text-white leading-tight tracking-[-0.5px] mb-4">
                Enterprise-grade AI strategy.<br/>Without the enterprise consultancy.
              </div>
              <p className="text-[13px] md:text-sm text-mid leading-relaxed mb-8">
                Pomgrenate works with CEOs and leadership teams to design and execute the full AI transformation of their business — across strategy, products, operations, risk, and talent. The output is a durable competitive advantage, not a slide deck. Bilel leads every engagement personally.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="font-mono text-[9px] text-dim uppercase tracking-wider px-3 py-1 border border-rule">6–12 week engagements</span>
                <span className="font-mono text-[9px] text-dim uppercase tracking-wider px-3 py-1 border border-rule">Senior-only delivery</span>
                <span className="font-mono text-[9px] text-dim uppercase tracking-wider px-3 py-1 border border-rule">By referral only</span>
              </div>
              <a href="#book" className="inline-block px-8 py-4 font-mono text-[10px] tracking-[2px] uppercase text-ink rb-bg transition-opacity hover:opacity-90">
                Book a 15-min discovery call
              </a>
              <p className="text-[10px] text-dim mt-4 italic">Intake is selective — not every inquiry becomes an engagement</p>
            </div>
          </Reveal>
        </div>
        
        <div className="flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-rule pt-12 lg:pt-0 lg:pl-12 gap-8">
          <Reveal delay={0.2} className="grid grid-cols-1 gap-8">
            <div>
              <AnimatedCounter value={10} prefix="$" suffix="M+" className="block font-display text-4xl md:text-[52px] tracking-[-2px] mb-2 rb-text" />
              <div className="text-[12px] text-mid leading-relaxed border-t border-rule pt-3">
                <strong className="block text-pale font-medium mb-1">New revenue identified</strong>
                AI strategy engagement at a $18B company — surfaced and validated in under 90 days
              </div>
            </div>
            <div>
              <AnimatedCounter value={6} suffix="×" className="block font-display text-4xl md:text-[52px] tracking-[-2px] mb-2 rb-text" />
              <div className="text-[12px] text-mid leading-relaxed border-t border-rule pt-3">
                <strong className="block text-pale font-medium mb-1">Enterprise pipeline growth</strong>
                Full company repositioning around AI — from stalled consumer motion to market leader
              </div>
            </div>
            <div>
              <AnimatedCounter value={2} suffix="×" className="block font-display text-4xl md:text-[52px] tracking-[-2px] mb-2 rb-text" />
              <div className="text-[12px] text-mid leading-relaxed border-t border-rule pt-3">
                <strong className="block text-pale font-medium mb-1">Acquired at premium valuation</strong>
                AI-native transformation of a fintech product — from commodity to category winner
              </div>
            </div>
            <div>
              <AnimatedCounter value={15} suffix="+" className="block font-display text-4xl md:text-[52px] tracking-[-2px] mb-2 rb-text" />
              <div className="text-[12px] text-mid leading-relaxed border-t border-rule pt-3">
                <strong className="block text-pale font-medium mb-1">Years building at the frontier</strong>
                From early ML systems to agentic AI — operator experience across 4 companies and 3 continents
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TRUST BAR */}
      <div id="trust" className="px-6 md:px-14 py-8 border-b border-rule flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12 bg-ink-2">
        <span className="font-mono text-[9px] uppercase tracking-[2px] text-dim whitespace-nowrap">Led at · Advised</span>
        <div className="hidden lg:block w-px h-8 bg-rule"></div>
        <div className="flex flex-wrap gap-x-8 gap-y-4 items-center font-serif italic text-lg md:text-xl text-mid">
          <span className="text-white">Intuit Mailchimp</span>
          <span className="text-pale">Schibsted</span>
          <span className="text-pale">Sequans Communications</span>
          <span className="font-sans not-italic text-[13px] text-dim">Series A–C Startups</span>
          <span className="font-sans not-italic text-[13px] text-dim">Fintech & Banking</span>
          <span className="font-sans not-italic text-[13px] text-dim">Enterprise AI Teams</span>
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-14">
        <div className="max-w-[1200px] mx-auto">
          <div className="font-mono text-[10px] uppercase tracking-[2px] text-dim mb-16 relative pl-12 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-8 before:h-[1px] before:bg-rule-hi">The strategist</div>
          
          <Reveal className="grid grid-cols-1 md:grid-cols-[300px_1fr] lg:grid-cols-[360px_1fr] gap-12 lg:gap-24">
            <div>
              <div className="w-full aspect-[3/4] relative overflow-hidden bg-ink-2 border border-rule mb-6 group">
                <img 
                  src={`${import.meta.env.BASE_URL}images/portrait.png`} 
                  alt="Bilel Bouraoui" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-80" />
              </div>
              <div className="border-t border-rule pt-4">
                <div className="font-display text-xl text-white tracking-tight mb-1">Bilel Bouraoui</div>
                <div className="font-mono text-[9px] text-dim tracking-[2px] uppercase">Founder, Pomgrenate · Former Principal PM, Mailchimp</div>
              </div>
            </div>
            
            <div className="flex flex-col justify-center">
              <h2 className="font-display text-3xl md:text-[44px] leading-[1.15] tracking-[-1px] text-white mb-8">
                The strategist companies call<br/>when AI <em className="italic rb-text">actually matters</em>
              </h2>
              <div className="space-y-6 text-[15px] text-mid leading-relaxed mb-12 max-w-[600px]">
                <p>Bilel Bouraoui has spent 15 years at the intersection of AI, competitive strategy, and company building — from <strong className="text-pale font-medium">founding AI companies that were acquired</strong> to leading AI transformation at Intuit Mailchimp, one of the world's largest marketing platforms, reporting directly to the CPO.</p>
                <p>He operates at the level where strategy becomes structure: <strong className="text-pale font-medium">how a company reorganizes itself around AI</strong>, how leadership decides where to move first, how boards get convinced, and how execution actually follows intent.</p>
                <p>Pomgrenate works with a deliberately small number of companies. Every engagement is a genuine partnership — with Bilel's full attention, judgment, and accountability behind it.</p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-rule border border-rule">
                {[
                  { val: "$10M+", label: "new revenue identified" },
                  { val: "6×", label: "pipeline growth driven" },
                  { val: "4", label: "companies built" },
                  { val: "40+", label: "person teams led" }
                ].map(cred => (
                  <div key={cred.label} className="bg-ink p-6 text-center hover:bg-ink-2 transition-colors">
                    <span className="block font-display text-[32px] tracking-[-1px] mb-2 rb-text">{cred.val}</span>
                    <span className="font-mono text-[9px] text-dim tracking-[1.5px] uppercase leading-snug">{cred.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 md:py-32 px-6 md:px-14 border-t border-rule">
        <div className="max-w-[1200px] mx-auto">
          <div className="font-mono text-[10px] uppercase tracking-[2px] text-dim mb-16 relative pl-12 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-8 before:h-[1px] before:bg-rule-hi">The AI Strategy framework</div>
          
          <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-rule border border-rule">
            {[
              {
                num: "01",
                title: "Business & Revenue Strategy",
                desc: "AI is a lever, not a strategy. We map your current business model against AI capabilities to find where you can create durable competitive advantage — expanding margins, unlocking new customer segments, or fundamentally changing unit economics.",
                bullets: ["AI-driven revenue modeling", "Margin expansion analysis", "Defensibility and moat design", "Build vs. buy vs. partner architecture"],
                outcome: "A clear financial case for where AI investment belongs"
              },
              {
                num: "02",
                title: "Product & Experience Architecture",
                desc: "Moving beyond chat interfaces to true agentic workflows and intelligent systems. Bilel helps product teams design AI-native experiences that compound in value, drive retention, and solve the right user problems.",
                bullets: ["Agentic product design", "Data flywheel architecture", "Contextual UX patterns", "Model evaluation frameworks"],
                outcome: "A product roadmap that wins on intelligence, not just features"
              },
              {
                num: "03",
                title: "Internal Operations & Velocity",
                desc: "The fastest companies win. We audit your internal operations — marketing, engineering, support, sales — to deploy AI systems that compress time and cost, changing the velocity at which your organization operates.",
                bullets: ["GTM and marketing automation", "Engineering velocity tooling", "Customer support deflection systems", "Internal knowledge architecture"],
                outcome: "An organization that moves twice as fast with the same headcount"
              },
              {
                num: "04",
                title: "Risk, Governance & Trust",
                desc: "Enterprise buyers require enterprise trust. We build the governance frameworks that allow your company to move aggressively on AI without exposing itself to regulatory, reputational, or security risks.",
                bullets: ["Trust & Safety guardrail architecture", "Regulatory and compliance AI playbook", "AI incident response design"],
                outcome: "AI governance your legal, product, and eng teams can operate with confidence"
              },
              {
                num: "05",
                title: "AI Hiring & Talent Optimization",
                desc: "AI changes who you need, what roles look like, and how teams should be structured. Bilel helps you define the AI-era org — which roles to hire, which to augment, how to upskill existing talent.",
                bullets: ["AI-era org design and role definition", "Hiring strategy for AI-native talent", "Team upskilling and capability building", "PM and leadership coaching for AI"],
                outcome: "A team and culture built to compound on AI — not be disrupted by it"
              }
            ].map(svc => (
              <div key={svc.num} className="bg-ink p-8 md:p-12 flex flex-col hover:bg-ink-2 transition-colors">
                <div className="font-mono text-[10px] tracking-[2px] mb-4 rb-text">{svc.num}</div>
                <h3 className="font-display text-[22px] leading-[1.2] tracking-[-0.3px] text-white mb-4">{svc.title}</h3>
                <p className="text-[13px] text-mid leading-relaxed mb-8 flex-1">{svc.desc}</p>
                <ul className="flex flex-col gap-3 pt-6 border-t border-rule mb-6">
                  {svc.bullets.map(b => (
                    <li key={b} className="text-[12px] text-dim flex gap-3">
                      <span className="rb-text flex-shrink-0">—</span> {b}
                    </li>
                  ))}
                </ul>
                <div className="font-mono text-[10px] tracking-[1px] pt-4 border-t border-rule rb-text">
                  → {svc.outcome}
                </div>
              </div>
            ))}
            
            {/* Full width card */}
            <div className="md:col-span-2 p-8 md:p-12 flex flex-col bg-ink rb-border-hover transition-colors">
              <div className="font-mono text-[10px] tracking-[2px] mb-4 rb-text">Full Engagement</div>
              <h3 className="font-display text-[28px] leading-[1.2] tracking-[-0.5px] text-white mb-4">End-to-End AI Strategy Sprint</h3>
              <p className="text-[14px] text-mid leading-relaxed mb-8 max-w-[800px]">
                All five pillars. One coherent strategy. Delivered in 6–12 weeks with Bilel leading every session. The output is a complete AI transformation playbook — ready to present to your board and execute with your team the following quarter.
              </p>
              <ul className="flex flex-col md:flex-row flex-wrap gap-x-8 gap-y-3 pt-6 border-t border-rule mb-6">
                {["Leadership workshops across all dimensions", "Company-specific roadmap", "Prioritized quick-wins", "Ongoing advisory"].map(b => (
                  <li key={b} className="text-[13px] text-pale flex gap-3">
                    <span className="rb-text flex-shrink-0">—</span> {b}
                  </li>
                ))}
              </ul>
              <div className="font-mono text-[10px] tracking-[1px] pt-4 border-t border-rule rb-text">
                → The AI strategy your company needs to lead — not catch up
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CASES */}
      <section id="work" className="py-24 md:py-32 px-6 md:px-14 border-t border-rule bg-ink-2">
        <div className="max-w-[1200px] mx-auto">
          <div className="font-mono text-[10px] uppercase tracking-[2px] text-dim mb-16 relative pl-12 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-8 before:h-[1px] before:bg-rule-hi">Selected transformations</div>
          
          <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-rule border border-rule">
            {[
              {
                tag: "Global MarTech Platform · $18B Revenue",
                val: "$10M+",
                metric: "New revenue opportunity — validated in 90 days",
                challenge: "Intuit Mailchimp had reached the ceiling of a batch-and-blast model. To compete in the next era, it needed to become an AI-native marketing platform — a transformation that touched product, operations, trust infrastructure, and the company's entire view of what it was selling.",
                approach: "Bilel led the AI strategy across the full business: agentic campaign execution, intelligent content generation, and a recommendation engine that surfaced a $10M+ annual revenue opportunity within a single quarter. In parallel, he designed the GenAI governance framework adopted across the 18,000-person organization."
              },
              {
                tag: "AI Fintech Startup · Acquired",
                val: "Acquired",
                metric: "From commodity to category winner",
                challenge: "A financial services startup had a product that worked but a business that wasn't winning. Its core technology — a rule-based recommendation engine — was structurally incapable of differentiation. Without a fundamental rethink of the AI layer, the company was on a path to irrelevance.",
                approach: "Bilel co-founded and led the strategic repositioning: rebuilding the core product around a continuously learning ML recommendation engine, reframing the value proposition around measurable revenue outcomes, and executing a GTM motion that demonstrated those outcomes at scale."
              },
              {
                tag: "EdTech Platform · YC-Backed",
                val: "6×",
                metric: "Enterprise pipeline growth — Series B followed",
                challenge: "ParagonOne was growing in the wrong direction. Its consumer-facing model was generating noise but not revenue. The question wasn't what feature to build next — it was whether the company had the right product, the right customer, and the right motion to survive.",
                approach: "Bilel led the full strategic pivot: repositioning the platform around enterprise ESG mandates, rebuilding the AI and data layer to serve the Chief Sustainability Officer, and designing a new GTM motion. Enterprise pipeline grew sixfold, closing their Series B."
              }
            ].map((caseItem, i) => (
              <div key={i} className="bg-ink p-8 md:p-10 flex flex-col hover:bg-ink-3 transition-colors">
                <div className="font-mono text-[9px] tracking-[3px] uppercase text-dim mb-8">{caseItem.tag}</div>
                <div className="mb-8">
                  <div className="font-display text-[48px] tracking-[-2px] leading-none mb-3 rb-text">{caseItem.val}</div>
                  <div className="font-mono text-[9px] tracking-[2px] uppercase text-mid">{caseItem.metric}</div>
                </div>
                <div className="h-[1px] bg-rule mb-8 w-full" />
                <div className="mb-8">
                  <div className="font-mono text-[9px] tracking-[2px] uppercase text-dim mb-3">The strategic challenge</div>
                  <div className="text-[13px] text-mid leading-[1.7]">{caseItem.challenge}</div>
                </div>
                <div className="relative pl-4 border-l-2 border-rule-hi before:absolute before:top-0 before:-left-[2px] before:bottom-0 before:w-[2px] before:bg-gradient-to-b before:from-[#C0143C] before:to-transparent before:opacity-60">
                  <div className="font-mono text-[9px] tracking-[2px] uppercase mb-3 rb-text">The transformation</div>
                  <div className="text-[13px] text-mid leading-[1.7]">{caseItem.approach}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* WHY DIFFERENT */}
      <section id="why" className="py-24 md:py-32 px-6 md:px-14 border-t border-rule">
        <div className="max-w-[1200px] mx-auto">
          <div className="font-mono text-[10px] uppercase tracking-[2px] text-dim mb-16 relative pl-12 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-8 before:h-[1px] before:bg-rule-hi">Why different</div>
          
          <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
            <div>
              <h2 className="font-display text-[32px] md:text-[44px] leading-[1.15] tracking-[-1.5px] text-white mb-6">
                Not a consultancy.<br/>Not a framework.<br/><em className="italic rb-text">A strategic partner.</em>
              </h2>
              <p className="text-[15px] text-mid leading-[1.8]">
                The large consultancies sell process. Pomgrenate sells judgment — the kind that comes from having been the person accountable for the outcome, at companies where getting it wrong meant existential risk.
              </p>
            </div>
            
            <div className="flex flex-col gap-[1px] bg-rule border border-rule">
              {[
                { icon: "⌘", title: "Operator credibility, not advisory distance", desc: "Bilel has founded AI companies from zero and led AI strategy inside an $18B public company. He brings the perspective of someone who has been accountable for outcomes." },
                { icon: "◈", title: "Strategy that reaches the architecture", desc: "An MSc in Electrical Engineering, hands-on ML systems experience, and deep LLM product work means Bilel's strategic recommendations are grounded in what is technically achievable." },
                { icon: "◎", title: "Whole-company transformation", desc: "Most AI advisors improve a product. Pomgrenate transforms a company — across strategy, products, operations, risk, and talent." },
                { icon: "⬡", title: "Deliberate scarcity", desc: "Pomgrenate takes very few engagements. This is not a positioning choice — it is how quality is protected. Every client gets Bilel's direct attention." }
              ].map(pt => (
                <div key={pt.title} className="bg-ink p-8 flex gap-6 hover:bg-ink-2 transition-colors">
                  <span className="font-mono text-lg rb-text mt-[2px]">{pt.icon}</span>
                  <div>
                    <div className="text-[14px] text-white font-medium mb-2">{pt.title}</div>
                    <div className="text-[13px] text-mid leading-[1.65]">{pt.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32 px-6 md:px-14 border-t border-rule bg-ink-2">
        <div className="max-w-[1200px] mx-auto">
          <div className="font-mono text-[10px] uppercase tracking-[2px] text-dim mb-16 relative pl-12 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-8 before:h-[1px] before:bg-rule-hi">Client feedback</div>
          
          <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-rule border border-rule">
            {[
              {
                q: "Most strategy engagements produce analysis. This one produced decisions. Within a quarter our board had a clear AI story, our product had a new direction, and our revenue model had a path it didn't have before.",
                init: "K", name: "Karim B.", title: "CEO · Series B Fintech", result: "Strategic exit secured", resultSub: "acquired at premium valuation post-transformation"
              },
              {
                q: "What surprised me was how quickly the thinking reached every level of the company — not just the product roadmap, but how we hire, how we manage risk, how we talk to investors. It changed the whole frame.",
                init: "P", name: "Priya M.", title: "CTO · Growth-Stage SaaS", result: "Board confidence secured", resultSub: "AI governance and product strategy aligned"
              },
              {
                q: "We came in with a product problem. We left with a company strategy. Six months later our enterprise pipeline had grown sixfold and we had closed our Series B. I don't think that happens without this work.",
                init: "S", name: "Sarah L.", title: "CEO · YC-Backed EdTech", result: "Series B closed", resultSub: "6× enterprise pipeline growth, one cycle"
              }
            ].map((t, i) => (
              <div key={i} className="bg-ink p-10 flex flex-col">
                <p className="font-serif text-[15px] leading-[1.7] text-pale mb-8 italic relative before:content-['❝_'] before:text-xl before:not-italic before:rb-text">
                  {t.q}
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-10 h-10 rounded-full border border-rule-hi bg-ink-2 flex items-center justify-center font-serif italic text-base rb-text shrink-0">
                    {t.init}
                  </div>
                  <div>
                    <span className="block text-[13px] text-white font-medium">{t.name}</span>
                    <span className="font-mono text-[9px] text-dim tracking-[1.5px] uppercase">{t.title}</span>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-rule text-[11px] text-mid tracking-[0.5px]">
                  <strong className="block font-serif text-xl tracking-[-0.5px] mb-1 rb-text">{t.result}</strong>
                  {t.resultSub}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* BOOKING */}
      <section id="book" className="py-24 md:py-32 px-6 md:px-14 border-t border-rule">
        <div className="max-w-[1200px] mx-auto">
          <div className="font-mono text-[10px] uppercase tracking-[2px] text-dim mb-16 relative pl-12 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-8 before:h-[1px] before:bg-rule-hi">Get started</div>
          
          <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <h2 className="font-display text-[34px] md:text-[52px] leading-[1.1] tracking-[-1.5px] text-white mb-6">
                The conversation<br/>that starts a <em className="italic rb-text">transformation</em>
              </h2>
              <p className="text-[14px] text-mid leading-[1.75] mb-10 max-w-[500px]">
                The discovery call is a working session — not a sales call. Bilel comes prepared, asks the questions that matter, and you leave with a clear view of where AI represents the highest-leverage opportunity for your company. We take very few engagements. The call determines fit on both sides.
              </p>
              <ul className="flex flex-col gap-4">
                {[
                  "Strategic diagnostic across all five transformation dimensions",
                  "The highest-leverage AI opportunity for your company identified",
                  "Engagement structure and scope defined",
                  "One strategic move you can make before we begin"
                ].map((item, i) => (
                  <li key={i} className="text-[13px] text-mid flex gap-4 items-start">
                    <span className="font-mono rb-text flex-shrink-0">—</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="w-full">
              <BookingWidget />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-14 py-12 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-rule bg-ink-2">
        <div className="flex items-center gap-3 font-display italic text-lg text-pale">
          <svg width="20" height="22" viewBox="0 0 48 54" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-60">
            <path d="M24 18 C22 18 20 17 19 16 L17 10 L20 13 L21 8 L24 12 L27 8 L28 13 L31 10 L29 16 C28 17 26 18 24 18Z" fill="#8A0E2A"/>
            <path d="M24 18 C18 18 11 22 8 29 C5 36 7 44 13 49 C16 51.5 20 53 24 53 C28 53 32 51.5 35 49 C41 44 43 36 40 29 C37 22 30 18 24 18Z" fill="#C0143C"/>
            <ellipse cx="24" cy="18.5" rx="5.5" ry="1.5" fill="#6A0818" opacity="0.5"/>
          </svg>
          Pomgrenate<span className="not-italic rb-text"> · AI Strategy</span>
        </div>
        <div className="font-mono text-[10px] text-dim tracking-[1.5px] uppercase text-center md:text-right">
          © {new Date().getFullYear()} · Bilel Bouraoui · All rights reserved
        </div>
      </footer>
    </>
  );
}
