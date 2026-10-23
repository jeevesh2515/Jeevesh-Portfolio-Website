import { useState, useEffect, useRef } from 'react';
import { useReveal } from '@/hooks/useReveal';
import NeuralNetworkHologram from '@/components/NeuralNetworkHologram';
import { Github, Linkedin, ExternalLink } from 'lucide-react';

const HIGHLIGHT_TERMS: Record<string, string> = {
  'AI Engineer': 'text-primary font-bold',
  '3.5 years of Python': 'text-on-surface font-bold',
  'stateful agentic workflows': 'text-secondary-container font-semibold',
  'real-time voice agent': 'text-neon-green font-semibold',
  'VoxFlow Voice Agent': 'text-secondary-container font-bold',
  'Clinical Evidence RAG Agent': 'text-primary font-bold',
  'FinSentinel AML Engine': 'text-neon-green font-bold',
  'World War B': 'text-amber-float font-bold',
  'Pre-Push-Verify': 'text-error font-bold',
  '0.98 Faithfulness': 'text-neon-green font-bold',
  '43.86ms p50': 'text-secondary-container font-bold',
  '963 backend tests': 'text-secondary-container font-bold',
  '771 tests': 'text-neon-green font-bold',
  '250+ automated tests': 'text-primary font-bold',
  'MSc Information Systems': 'text-primary font-semibold',
  'Risidio': 'text-neon-green font-semibold',
  'LangGraph': 'text-secondary-container',
  'Model Context Protocol (MCP)': 'text-secondary-container',
};

const SPECIALIZATIONS = [
  { label: 'STATEFUL AGENTS & LANGGRAPH (DAGs)', color: 'border-secondary-container/30 text-secondary-container' },
  { label: 'VOICE AI & TELEPHONY (<380ms)', color: 'border-neon-green/30 text-neon-green' },
  { label: 'GUARDRAILED HEALTHCARE & AML RAG', color: 'border-primary/30 text-primary' },
  { label: 'SAFETY EVALS & CI GATES (RAGAS)', color: 'border-cyber-purple/30 text-cyber-purple' },
];

function HighlightText({ text }: { text: string }) {
  const parts: { text: string; className?: string }[] = [];
  let remaining = text;

  while (remaining.length > 0) {
    let found = false;
    for (const [term, className] of Object.entries(HIGHLIGHT_TERMS)) {
      if (remaining.startsWith(term)) {
        parts.push({ text: term, className });
        remaining = remaining.slice(term.length);
        found = true;
        break;
      }
    }
    if (!found) {
      let nextSpecial = remaining.length;
      for (const term of Object.keys(HIGHLIGHT_TERMS)) {
        const idx = remaining.indexOf(term);
        if (idx > 0 && idx < nextSpecial) nextSpecial = idx;
      }
      parts.push({ text: remaining.slice(0, nextSpecial) });
      remaining = remaining.slice(nextSpecial);
    }
  }

  return (
    <>
      {parts.map((p, i) =>
        p.className ? <span key={i} className={p.className}>{p.text}</span> : <span key={i}>{p.text}</span>
      )}
    </>
  );
}

export default function AboutSection() {
  const sectionRef = useReveal<HTMLElement>();
  const scrollRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll progress calculation
  useEffect(() => {
    const handleScroll = () => {
      const section = scrollRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;

      const start = vh * 0.80;
      const end = vh * -0.20;
      const total = start - end;
      const current = start - rect.top;

      setScrollProgress(Math.max(0, Math.min(1, current / total)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={(el) => {
        if (el) {
          (sectionRef as React.MutableRefObject<HTMLElement | null>).current = el;
          (scrollRef as React.MutableRefObject<HTMLElement | null>).current = el;
        }
      }}
      id="about"
      className="relative py-section-gap"
    >
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-12 reveal-up">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary led-indicator shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
            <div className="w-12 h-px bg-glass-border" />
          </div>
          <span className="font-terminal text-label-mono text-on-surface-variant tracking-widest uppercase">// 01 &mdash; SYSTEM ARCHITECTURE PROFILE</span>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: Neural Network Hologram */}
          <div className="lg:col-span-2 flex justify-center items-center mb-10 lg:mb-0 lg:block">
            <div className="sticky top-24 md:top-32 reveal-scale w-full max-w-[320px] xs:max-w-[360px] md:max-w-[400px] aspect-square">
              <NeuralNetworkHologram scrollProgress={scrollProgress} />
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-3">
            <h2 className="reveal-up font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-6">
              ENGINEERING AUDITABLE AI SYSTEMS
            </h2>

            <div
              className="reveal-up module-housing rounded-xl p-6 lg:p-8 relative overflow-hidden group"
              style={{ transitionDelay: '0.15s' }}
            >
              <div className="heatsink-pattern absolute inset-0 opacity-20 pointer-events-none" />
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-50" />
              <div className="flex justify-between items-start border-b border-glass-border pb-4 mb-6">
                <h3 className="font-display text-headline-lg-mobile text-primary uppercase">Engineering Profile</h3>
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse led-indicator" />
              </div>
              <div className="font-body text-body-md text-on-surface-variant leading-relaxed space-y-4 relative z-10">
                <p>
                  <HighlightText text="AI Engineer with 3.5 years of Python across machine learning, data engineering, and production software, focused on owning Generative AI applications and agents end to end. Built three agentic systems with live demos, including a guardrailed healthcare RAG agent, a real-time voice agent with tool-calling workflow automation, and an AML investigation agent with human sign-off." />
                </p>
                <p>
                  <HighlightText text="Experienced with retrieval, evaluation harnesses (Ragas, LangSmith), zero-invention grounding, refusal paths, audit trails, and regression benchmark gates. Creator of flagship architectures: VoxFlow Voice Agent (telephony pipeline with 963 backend tests and <380ms turnaround), Clinical Evidence RAG Agent (0.98 Faithfulness, 250+ automated tests, deterministic MCP calculators), FinSentinel AML Engine (43.86ms p50 assembly, 771 tests, PG16 RLS), World War B (3D FPS with Rapier WASM physics), and Pre-Push-Verify (pre-push security firewall)." />
                </p>
                <p>
                  <HighlightText text="MSc Information Systems and Operations Management (University of Nottingham) and BEng Information Technology (Mumbai University, GPA 9.2/10). Currently AI-First Software Engineer and Data Analyst at Risidio (London). Nottingham, UK based — open to relocate and seeking sponsorship for AI engineering roles across the UK." />
                </p>
              </div>

              {/* Profile Quick Links */}
              <div className="flex flex-wrap items-center gap-4 pt-4 mt-6 border-t border-glass-border/60 relative z-10">
                <a
                  href="https://github.com/jeevesh2515"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label text-label-mono text-primary-container hover:text-primary transition-colors text-xs"
                >
                  <Github size={14} /> github.com/jeevesh2515 <ExternalLink size={11} />
                </a>
                <a
                  href="https://www.linkedin.com/in/jeevesh-singale07/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label text-label-mono text-secondary-container hover:text-secondary transition-colors text-xs"
                >
                  <Linkedin size={14} /> linkedin.com/in/jeevesh-singale07 <ExternalLink size={11} />
                </a>
              </div>

              {/* Corner Decorations */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-primary/50 transition-all duration-300 group-hover:border-primary" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-primary/50 transition-all duration-300 group-hover:border-primary" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-primary/50 transition-all duration-300 group-hover:border-primary" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-primary/50 transition-all duration-300 group-hover:border-primary" />
            </div>

            {/* Specializations */}
            <div className="flex flex-wrap gap-3 mt-6 reveal-up" style={{ transitionDelay: '0.3s' }}>
              {SPECIALIZATIONS.map((spec, i) => (
                <div
                  key={i}
                  className={`px-4 py-2 border ${spec.color} rounded-md font-label text-xs tracking-widest uppercase bg-surface-container/50 font-semibold`}
                >
                  {spec.label}
                </div>
              ))}
            </div>

            {/* Current Focus */}
            <div className="flex items-center gap-3 mt-8 reveal-up" style={{ transitionDelay: '0.45s' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse led-indicator" />
              <p className="font-terminal text-sm text-on-surface-variant">
                Core Focus: Grounded output, bounded tool safety, tenant isolation (RLS), and regression evaluation suites published with verified benchmarks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
