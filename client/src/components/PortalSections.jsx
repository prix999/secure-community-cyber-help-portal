import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Fingerprint,
  HeartCrack,
  Link2,
  LockKeyhole,
  ShieldAlert,
  Smartphone,
  Wallet,
} from "lucide-react";
import { analyzeUrl } from "../urlChecker";

const issueIcons = {
  financial: Wallet,
  phishing: Link2,
  account: LockKeyhole,
  harassment: HeartCrack,
};

const issueOrder = ["financial", "phishing", "account", "harassment"];

function AwarenessSection({ content }) {
  return (
    <section id="awareness" className="border-y border-slate-100 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[10px] font-extrabold tracking-[0.18em] text-teal-700">{content.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#10364d] sm:text-4xl">{content.title}</h2>
          <p className="mt-3 leading-7 text-slate-500">{content.intro}</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item, index) => {
            const Icon = [Link2, ShieldAlert, Fingerprint, HeartCrack, Smartphone, LockKeyhole][index];
            return (
              <article key={item.title} className="surface-card rounded-2xl border border-slate-200 bg-[#fbfcfe] p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-800"><Icon size={20} /></span>
                <h3 className="mt-4 font-extrabold text-[#10364d]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-7 rounded-2xl bg-[#10364d] p-6 text-white sm:p-7">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-white/10 p-2.5 text-teal-300"><ShieldAlert size={21} /></span>
            <h3 className="text-lg font-extrabold">{content.hygieneTitle}</h3>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {content.hygiene.map((tip) => (
              <li key={tip} className="flex gap-2.5 text-sm leading-6 text-slate-200">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-teal-300" />{tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function GuidanceList({ title, items }) {
  return (
    <div>
      <h4 className="text-sm font-extrabold text-[#10364d]">{title}</h4>
      <ol className="mt-2 space-y-2">
        {items.map((item, index) => (
          <li key={item} className="flex gap-2.5 text-sm leading-6 text-slate-600">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-[10px] font-bold text-teal-800">{index + 1}</span>
            {item}
          </li>
        ))}
      </ol>
    </div>
  );
}

function CyberSathiSection({ content }) {
  const [selectedIssue, setSelectedIssue] = useState(null);
  const active = selectedIssue ? content.issues[selectedIssue] : null;

  return (
    <section id="assistant" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-[10px] font-extrabold tracking-[0.18em] text-teal-700">{content.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#10364d] sm:text-4xl">{content.title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-500">{content.intro}</p>
        </div>

        <h3 className="mt-8 text-sm font-bold text-slate-700">{content.choose}</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {issueOrder.map((key) => {
            const Icon = issueIcons[key];
            return (
              <button
                type="button"
                key={key}
                aria-pressed={selectedIssue === key}
                onClick={() => setSelectedIssue(key)}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-bold transition ${
                  selectedIssue === key
                    ? "border-teal-500 bg-teal-50 text-teal-900 shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-teal-300"
                }`}
              >
                <span className="rounded-lg bg-teal-100 p-2 text-teal-800"><Icon size={19} /></span>
                {content.issues[key].label}
              </button>
            );
          })}
        </div>

        {active && (
          <article className="surface-card mt-5 rounded-2xl border border-slate-200 bg-[#fbfcfe] p-5 sm:p-7">
            <h3 className="text-xl font-black text-[#10364d]">{active.label}</h3>
            <div className="mt-5 grid gap-6 lg:grid-cols-2">
              <div className="space-y-5">
                <div>
                  <h4 className="text-sm font-extrabold text-[#10364d]">{content.meaning}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{active.meaning}</p>
                </div>
                <GuidanceList title={content.immediate} items={active.immediate} />
              </div>
              <div className="space-y-5">
                <GuidanceList title={content.evidence} items={active.evidence} />
                <div>
                  <h4 className="text-sm font-extrabold text-[#10364d]">{content.authority}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{active.authority}</p>
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-[#10364d]">{content.links}</h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {active.links.map((link) => (
                      <a key={link.href} href={link.href} target={link.href.startsWith("tel:") ? undefined : "_blank"} rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-teal-800 hover:border-teal-400">
                        {link.label} {link.href.startsWith("tel:") ? null : <ExternalLink size={13} />}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}
        <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">{content.disclaimer}</p>
      </div>
    </section>
  );
}

function UrlCheckerSection({ content }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    setResult(analyzeUrl(input));
  };

  return (
    <section id="url-checker" className="bg-[#f0f7f7] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <span className="mb-5 inline-flex rounded-xl bg-white p-3 text-teal-700 shadow-sm"><Link2 size={22} /></span>
          <p className="text-[10px] font-extrabold tracking-[0.18em] text-teal-800">{content.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#10364d]">{content.title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{content.intro}</p>
          <p className="mt-4 text-xs leading-5 text-slate-500">{content.limitation}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <form onSubmit={submit}>
            <label htmlFor="url-to-check" className="text-sm font-bold text-slate-700">{content.label}</label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                id="url-to-check"
                type="text"
                inputMode="url"
                autoCapitalize="none"
                spellCheck={false}
                required
                maxLength={2048}
                value={input}
                onChange={(event) => { setInput(event.target.value); setResult(null); }}
                placeholder={content.placeholder}
                className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
              />
              <button type="submit" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#10364d] px-5 py-3 text-sm font-bold text-white hover:bg-teal-800">
                {content.button} <ArrowUpRight size={16} />
              </button>
            </div>
          </form>

          {result && (
            <div className={`mt-5 rounded-xl border p-4 ${!result.valid || result.warnings.length ? "border-amber-200 bg-amber-50" : "border-teal-200 bg-teal-50"}`} role={result.valid ? "status" : "alert"}>
              {!result.valid ? (
                <p className="text-sm font-bold text-amber-900">{content.invalid}</p>
              ) : (
                <>
                  <p className="text-sm font-extrabold text-[#10364d]">
                    {result.warnings.length ? content.warning : content.noWarning}
                  </p>
                  {result.warnings.length ? (
                    <ul className="mt-2 space-y-1.5 text-sm leading-6 text-amber-950">
                      {result.warnings.map((warning) => <li key={warning}>• {content.flags[warning]}</li>)}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm leading-6 text-teal-950">{content.noWarningDetail}</p>
                  )}
                  <p className="mt-3 border-t border-current/10 pt-3 text-xs leading-5 text-slate-600">{content.limitation}</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function OfficialResourcesSection({ content }) {
  return (
    <section id="official-resources" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[10px] font-extrabold tracking-[0.18em] text-teal-700">{content.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#10364d] sm:text-4xl">{content.title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-500">{content.intro}</p>
        </div>
        <aside className="mt-6 flex flex-col gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-extrabold text-[#10364d]">{content.emergency}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{content.emergencyDetail}</p>
          </div>
          <a href="tel:1930" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-orange-600 px-4 py-3 text-sm font-extrabold text-white hover:bg-orange-700">1930</a>
        </aside>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {content.resources.map((resource) => (
            <a key={resource.title} href={resource.href} target={resource.href.startsWith("tel:") ? undefined : "_blank"} rel="noreferrer" className="surface-card group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-teal-300 hover:shadow-lg">
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-3">
                  <span className="rounded-xl bg-teal-50 p-2.5 text-teal-800">{resource.href.startsWith("tel:") ? <Smartphone size={20} /> : <ExternalLink size={20} />}</span>
                  <div>
                    <p className="text-[9px] font-extrabold tracking-[0.15em] text-teal-700">{resource.kind}</p>
                    <h3 className="mt-1 font-extrabold text-[#10364d]">{resource.title}</h3>
                  </div>
                </div>
                <ArrowUpRight size={16} className="shrink-0 text-slate-400 transition group-hover:text-teal-700" />
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-500">{resource.text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export {
  AwarenessSection,
  CyberSathiSection,
  OfficialResourcesSection,
  UrlCheckerSection,
};
