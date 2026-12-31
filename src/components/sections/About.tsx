import Icon from "@/components/ui/Icon";

export default function About() {
  return (
    <section id="about" className="py-[90px]">
      <div className="font-mono text-[12px] text-accent tracking-[1.5px] uppercase mb-[14px] flex items-center gap-2.5 before:content-[''] before:w-[22px] before:h-[1px] before:bg-accent">
        How I Work
      </div>
      <h2 className="font-disp font-bold text-[clamp(30px,4vw,44px)] tracking-[-1px] mb-[14px] text-text">
        About Me
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-[50px] mt-10">
        <div className="about-text">
          <p className="text-[15.5px] text-text-dim mb-[18px] max-w-[520px]">
            <b className="text-text font-semibold">Computer Science</b> graduate from <b className="text-text font-semibold">Parul University</b> (CPI 8.21, 2026), a <b className="text-text font-semibold">Software Developer</b> focused on <span className="text-accent">system design, full-stack engineering and AI</span>.
          </p>
          <p className="text-[15.5px] text-text-dim mb-[18px] max-w-[520px]">
            I build <b className="text-text font-semibold">multi-tenant backends</b>, event-driven and pipeline-based systems, and secure APIs — mainly in Python (FastAPI), TypeScript (Node.js) and PostgreSQL — with React/Next.js interfaces, automated tests and CI/CD.
          </p>
          <p className="text-[15.5px] text-text-dim mb-[18px] max-w-[520px]">
            On the AI side I work on <b className="text-text font-semibold">LLM-powered applications</b> — agent orchestration, RAG, prompt engineering and multimodal models — and on the data side I clean, analyse and model data with SQL, Pandas and Scikit-learn to turn it into clear findings and dashboards.
          </p>

          <div className="bg-panel border border-panel-border rounded-lg p-6 mt-8">
            <div className="font-mono text-[11px] text-text-faint uppercase tracking-[1px] mb-2">Education</div>
            <div className="font-disp font-semibold text-[17px] text-text mb-1">Parul University, Vadodara</div>
            <div className="text-text-dim text-[14.5px]">B.Tech, Computer Science Engineering · CPI 8.21 · 2022—2026</div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="bg-panel border border-panel-border rounded-lg p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent-dim">
            <div className="font-disp font-semibold text-[16.5px] text-text mb-2">Ships in production</div>
            <div className="text-[14.5px] text-text-dim leading-[1.6]">AI agent orchestration, GitLab CI/CD, Keycloak and Vault for an enterprise platform — not just demos.</div>
          </div>

          <div className="bg-panel border border-panel-border rounded-lg p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent-dim">
            <div className="font-disp font-semibold text-[16.5px] text-text mb-2">Tested & designed</div>
            <div className="text-[14.5px] text-text-dim leading-[1.6]">RBAC, multi-tenancy, state machines and hash-chained audit logs, covered by automated tests.</div>
          </div>

          <div className="bg-panel border border-panel-border rounded-lg p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent-dim">
            <div className="font-disp font-semibold text-[16.5px] text-text mb-2">Full-stack, AI & data range</div>
            <div className="text-[14.5px] text-text-dim leading-[1.6]">Comfortable from React UIs and FastAPI/Node.js APIs to LLM pipelines, ML models and SQL analytics.</div>
          </div>
          
          <div className="border border-accent-dim bg-[rgba(34,211,238,0.02)] rounded-lg p-6 transition-all duration-200 hover:-translate-y-1">
            <div className="font-disp font-semibold text-[16.5px] text-text mb-2 flex items-center gap-2">
              <Icon name="check" />
              Leadership & Hackathons
            </div>
            <div className="text-[14.5px] text-text-dim leading-[1.6]">
              <ul className="list-none pl-0 flex flex-col gap-1.5 mt-2">
                <li className="relative pl-[14px]"><span className="absolute left-0 text-accent-dim">▹</span> Anchor — CDC (Career Development Cell)</li>
                <li className="relative pl-[14px]"><span className="absolute left-0 text-accent-dim">▹</span> Team Technical — PU AI Society</li>
                <li className="relative pl-[14px]"><span className="absolute left-0 text-accent-dim">▹</span> Team Finance — PU Projections '24</li>
                <li className="relative pl-[14px]"><span className="absolute left-0 text-accent-dim">▹</span> Hackathon: PUCodeHackathon 2.0</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
