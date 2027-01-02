import { useState, FormEvent, ReactNode } from "react";
import { motion } from "framer-motion";
import { Menu, X, ChevronDown, Check, ArrowUp, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { nav, logos, stats, features, steps, demoTabs, uses, nvidia, flow, plans, team, quotes, faqs } from "./data";

const id = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");
const chip: Record<string, string> = { Operational: "bg-teal-100 text-teal-900", Watch: "bg-yellow-100 text-yellow-900", Critical: "bg-red-100 text-red-900" };
const Wrap = ({ children, className = "" }: { children: ReactNode; className?: string }) => <div className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</div>;
const Sec = ({ i, children, dark }: { i?: string; children: ReactNode; dark?: boolean }) => <section id={i} className={`scroll-mt-16 py-20 ${dark ? "bg-ink text-concrete" : ""}`}><Wrap>{children}</Wrap></section>;
const Head = ({ t, s }: { t: string; s: string }) => <div className="mb-10 max-w-2xl"><h2 className="text-4xl font-semibold md:text-5xl">{t}</h2><p className="mt-3 text-lg opacity-75">{s}</p></div>;
const Btn = ({ href, children, alt }: { href: string; children: ReactNode; alt?: boolean }) => <a href={href} className={`inline-flex items-center gap-2 rounded px-5 py-3 font-semibold transition-colors ${alt ? "border border-ink/30 hover:bg-ink hover:text-concrete" : "bg-signal text-ink hover:bg-yellow-400"}`}>{children}</a>;

function Table({ cols, rows, dark }: { cols: string[]; rows: string[][]; dark?: boolean }) {
  return <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b border-current/20">{cols.map(c => <th key={c} className="py-2 pr-4 font-semibold">{c}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i} className="border-b border-current/10">{r.map((c, j) => <td key={j} className="py-3 pr-4">{chip[c] ? <span className={`rounded px-2 py-0.5 text-xs font-semibold ${chip[c]}`}>{c}</span> : c}</td>)}</tr>)}</tbody></table></div>;
}

function Nav() {
  const [o, setO] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-ink/10 bg-concrete/90 backdrop-blur"><Wrap className="flex h-16 items-center justify-between">
    <a href="#top" className="font-display text-2xl font-bold">Vantira</a>
    <nav aria-label="Main" className="hidden gap-5 text-sm font-medium xl:flex">{nav.map(n => <a key={n} href={`#${id(n)}`} className="hover:text-gauge">{n}</a>)}</nav>
    <div className="hidden xl:block"><Btn href="#contact">Book a demo</Btn></div>
    <button className="xl:hidden" aria-label="Toggle menu" aria-expanded={o} onClick={() => setO(!o)}>{o ? <X /> : <Menu />}</button></Wrap>
    {o && <div className="border-t border-ink/10 bg-concrete xl:hidden"><Wrap className="flex flex-col gap-3 py-4">{nav.map(n => <a key={n} href={`#${id(n)}`} onClick={() => setO(false)}>{n}</a>)}<Btn href="#contact">Book a demo</Btn></Wrap></div>}</header>;
}

function Hero() {
  const rows = demoTabs[0].rows;
  return <section id="top" className="grid-bg"><Wrap className="grid items-center gap-12 py-20 lg:grid-cols-2">
    <div><h1 className="text-5xl font-bold leading-[1.02] md:text-7xl">Every asset, inspection and repair in one record.</h1>
      <p className="mt-6 max-w-lg text-lg">Vantira gives maintenance managers, reliability engineers and plant operators a single place to track equipment condition, schedule maintenance and learn from failures.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Btn href="#contact">Book a demo</Btn><Btn href="#features" alt>See features</Btn></div></div>
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="rounded-lg border border-ink/15 bg-white p-5 shadow-xl">
      <div className="mb-4 flex items-center justify-between"><h3 className="text-xl font-semibold">Asset register</h3><span className="text-xs text-steel">Line 1–4 · Plant A</span></div>
      <Table cols={["Asset ID", "Name", "Line", "Status"]} rows={rows} />
      <div className="mt-5 border-t border-ink/10 pt-4"><p className="mb-2 text-xs font-semibold text-steel">Failures logged per month</p>
        <svg viewBox="0 0 240 60" className="h-16 w-full" role="img" aria-label="Failures per month, trending down">{[34, 40, 28, 36, 22, 18, 14].map((h, i) => <motion.rect key={i} x={i * 34 + 4} width="22" rx="2" fill={i > 4 ? "#0E7C7B" : "#F2A900"} initial={{ height: 0, y: 60 }} animate={{ height: h, y: 60 - h }} transition={{ delay: 0.4 + i * 0.07 }} />)}</svg></div>
    </motion.div></Wrap></section>;
}

function Demo() {
  const [k, setK] = useState(0); const t = demoTabs[k];
  return <Sec i="demo"><Head t="See the platform at work" s="Switch between the main areas of the application. The data shown is sample data." />
    <div role="tablist" className="mb-4 flex flex-wrap gap-2">{demoTabs.map((d, i) => <button key={d.label} role="tab" aria-selected={i === k} onClick={() => setK(i)} className={`rounded px-4 py-2 text-sm font-semibold ${i === k ? "bg-ink text-concrete" : "bg-white hover:bg-ink/10"}`}>{d.label}</button>)}</div>
    <div className="rounded-lg bg-white p-6 shadow"><Table cols={t.cols} rows={t.rows} /></div><div className="mt-6"><Btn href="#contact">Request a live demo</Btn></div></Sec>;
}

function Pricing() {
  const [y, setY] = useState(false);
  return <Sec i="pricing"><Head t="Pricing by assets and users" s="Placeholder prices. Final plans depend on registered assets, users and enterprise reporting." />
    <label className="mb-8 flex items-center gap-3 text-sm font-medium"><input type="checkbox" checked={y} onChange={() => setY(!y)} className="h-4 w-4" /> Bill yearly (save 20%)</label>
    <div className="grid gap-6 md:grid-cols-3">{plans.map(p => <div key={p.n} className={`rounded-lg p-7 ${p.hot ? "bg-ink text-concrete ring-4 ring-signal" : "bg-white"}`}>
      <h3 className="text-2xl font-semibold">{p.n}</h3><p className="mt-1 text-sm opacity-75">{p.d}</p>
      <p className="my-5 font-display text-5xl font-bold">{p.m ? `$${y ? Math.round(p.m * 0.8) : p.m}` : "Custom"}{p.m ? <span className="text-base font-normal opacity-70"> /month</span> : null}</p>
      <ul className="mb-6 space-y-2 text-sm">{p.f.map(f => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-gauge" />{f}</li>)}</ul>
      <Btn href="#contact" alt={!p.hot}>{p.m ? "Start with " + p.n : "Talk to sales"}</Btn></div>)}</div></Sec>;
}

function Faq() {
  const [o, setO] = useState<number | null>(0);
  return <Sec i="faq"><Head t="Questions, answered" s="What teams ask before they start." /><div className="max-w-3xl divide-y divide-ink/15 border-y border-ink/15">{faqs.map(([q, a], i) => <div key={q}>
    <button className="flex w-full items-center justify-between py-4 text-left font-semibold" aria-expanded={o === i} onClick={() => setO(o === i ? null : i)}>{q}<ChevronDown className={`transition-transform ${o === i ? "rotate-180" : ""}`} /></button>
    {o === i && <p className="pb-4 text-steel">{a}</p>}</div>)}</div></Sec>;
}

function Contact() {
  const [sent, setSent] = useState(false); const [err, setErr] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = new FormData(e.currentTarget);
    if (!/^\S+@\S+\.\S+$/.test(String(f.get("email")))) return setErr("Enter a work email like name@company.com."); setErr(""); setSent(true); };
  const inp = "w-full rounded border border-ink/25 bg-white px-3 py-2";
  return <Sec i="contact"><Head t="Book a demo" s="Tell us about your equipment and maintenance setup and we will reply within two working days." />
    <div className="grid gap-10 md:grid-cols-5"><div className="space-y-4 md:col-span-2">
      <p className="flex gap-3"><Mail className="text-gauge" />hello@vantira.net</p><p className="flex gap-3"><Phone className="text-gauge" />+00 000 000 0000</p><p className="flex gap-3"><MapPin className="text-gauge" />00 Example Road, Colombo, Sri Lanka</p>
      <div className="grid-bg flex h-40 items-center justify-center rounded border border-ink/15 text-sm text-steel">Map placeholder</div></div>
      {sent ? <p role="status" className="rounded bg-teal-100 p-6 font-semibold text-teal-900 md:col-span-3">Thanks. Your demo request is in and we will be in touch soon.</p> :
      <form onSubmit={submit} className="grid gap-4 md:col-span-3 md:grid-cols-2">
        <label className="text-sm font-medium">Name<input name="name" required className={inp} /></label>
        <label className="text-sm font-medium">Work email<input name="email" required className={inp} /></label>
        <label className="text-sm font-medium">Company<input name="company" required className={inp} /></label>
        <label className="text-sm font-medium">Phone<input name="phone" className={inp} /></label>
        <label className="text-sm font-medium md:col-span-2">Message<textarea name="message" rows={4} required className={inp} /></label>
        {err && <p role="alert" className="text-sm font-semibold text-red-700 md:col-span-2">{err}</p>}
        <div className="md:col-span-2"><button className="rounded bg-signal px-5 py-3 font-semibold hover:bg-yellow-400">Send request</button></div></form>}</div></Sec>;
}

export default function App() {
  return <>
    <Nav /><main><Hero />
    <div className="border-y border-ink/10 bg-white py-6"><Wrap className="flex flex-wrap justify-between gap-x-8 gap-y-2 text-sm font-medium text-steel">{logos.map(l => <span key={l}>{l}</span>)}</Wrap></div>
    <Sec dark><div className="grid gap-8 md:grid-cols-4">{stats.map(([n, l]) => <div key={l}><p className="font-display text-5xl font-bold text-signal">{n}</p><p className="mt-1 text-sm opacity-80">{l}</p></div>)}</div><p className="mt-6 text-xs opacity-60">Illustrative figures.</p></Sec>
    <Sec><div className="grid gap-10 md:grid-cols-2"><div><h2 className="text-4xl font-semibold md:text-5xl">Records scattered across systems hide the pattern</h2><p className="mt-4 text-lg">Equipment details sit in one file, inspections in another and schedules in a third. Recurring issues go unnoticed and overdue work slips through.</p></div>
      <div className="rounded-lg bg-white p-7 shadow"><h3 className="text-2xl font-semibold">With Vantira</h3><p className="mt-3">One asset record links its specifications, every inspection, every maintenance task and every failure. Dashboards show what is overdue and what keeps breaking.</p></div></div></Sec>
    <Sec i="features"><Head t="Everything a maintenance team needs on record" s="Built around the way assets are registered, inspected, serviced and repaired." />
      <div className="grid gap-px overflow-hidden rounded-lg border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">{features.map(f => <div key={f.t} className="bg-concrete p-6"><f.i className="mb-4 text-gauge" /><h3 className="text-xl font-semibold">{f.t}</h3><p className="mt-2 text-sm text-steel">{f.d}</p></div>)}</div></Sec>
    <Sec dark><Head t="How it works" s="From the first asset to the first report." /><ol className="grid gap-6 md:grid-cols-4">{steps.map(([t, d], i) => <li key={t} className="border-t-2 border-signal pt-4"><p className="font-display text-sm text-signal">Step {i + 1}</p><h3 className="text-2xl font-semibold">{t}</h3><p className="mt-2 text-sm opacity-80">{d}</p></li>)}</ol></Sec>
    <Sec i="about"><div className="grid items-center gap-10 md:grid-cols-2"><div><h2 className="text-4xl font-semibold md:text-5xl">Built to make maintenance visible</h2>
      <p className="mt-4 text-lg">Vantira started from a simple problem: industrial teams keep equipment knowledge in too many places. Our mission is to give them one structured, searchable record of every asset.</p>
      <p className="mt-4">We value plain language, clean data and software that operators will actually use on the plant floor.</p></div>
      <div className="grid-bg grid grid-cols-2 gap-4 rounded-lg border border-ink/15 p-6">{["Mission: one trusted equipment record", "Vision: fewer surprises on the plant floor", "Value: clean data", "Value: simple tools"].map(v => <p key={v} className="rounded bg-white p-4 text-sm font-medium shadow-sm">{v}</p>)}</div></div></Sec>
    <Demo />
    <Sec i="use-cases"><Head t="Where teams use Vantira" s="Any operation with equipment that has to be inspected, serviced and repaired." /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{uses.map(u => <div key={u.t} className="rounded-lg bg-white p-6 shadow-sm"><u.i className="mb-3 text-gauge" /><h3 className="text-xl font-semibold">{u.t}</h3><p className="mt-2 text-sm text-steel">{u.d}</p></div>)}</div></Sec>
    <Sec i="technology" dark><Head t="Proposed technical capabilities" s="A showcase of NVIDIA technologies Vantira could build on for industrial monitoring. They are not part of the current application, which is a PHP/Laravel and SQL management system." />
      <div className="mb-10 flex flex-wrap items-center gap-2 text-sm font-semibold">{flow.map((f, i) => <span key={f} className="flex items-center gap-2"><span className="rounded border border-signal/60 px-3 py-2">{f}</span>{i < flow.length - 1 && <ArrowRight size={16} className="text-signal" />}</span>)}</div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{nvidia.map(n => <div key={n.t} className="rounded-lg border border-concrete/20 p-6"><n.i className="mb-3 text-signal" /><h3 className="text-xl font-semibold">{n.t}</h3><p className="mt-2 text-sm opacity-80">{n.d}</p></div>)}</div></Sec>
    <Sec><Head t="Governance and enterprise readiness" s="Structured records and controlled access from day one." /><div className="grid gap-4 md:grid-cols-3">{["Structured asset and maintenance records", "Role-based access permissions", "Inspection and maintenance activity histories"].map(g => <p key={g} className="flex gap-3 rounded-lg bg-white p-5 font-medium shadow-sm"><Check className="shrink-0 text-gauge" />{g}</p>)}</div></Sec>
    <Pricing />
    <Sec i="team"><Head t="The team" s="Placeholder profiles." /><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{team.map(([n, r]) => <div key={n}><div className="mb-3 flex h-28 w-28 items-center justify-center rounded-full bg-ink font-display text-3xl font-bold text-signal" aria-hidden>{n.split(" ").map(w => w[0]).join("")}</div><h3 className="text-xl font-semibold">{n}</h3><p className="text-sm text-steel">{r}</p></div>)}</div></Sec>
    <Sec i="testimonials" dark><Head t="What teams say" s="Placeholder quotes." /><div className="grid gap-6 md:grid-cols-3">{quotes.map(([q, r, c]) => <figure key={q} className="border-l-4 border-signal pl-5"><blockquote className="text-lg">“{q}”</blockquote><figcaption className="mt-3 text-sm opacity-75">{r}, {c}</figcaption></figure>)}</div></Sec>
    <Faq />
    <section className="bg-signal py-16"><Wrap className="flex flex-wrap items-center justify-between gap-6"><h2 className="max-w-xl text-4xl font-bold">Put your equipment records in order.</h2><a href="#contact" className="rounded bg-ink px-6 py-3 font-semibold text-concrete hover:bg-black">Book a demo</a></Wrap></section>
    <Contact /></main>
    <footer className="bg-ink py-14 text-concrete"><Wrap><div className="grid gap-10 md:grid-cols-4"><div><p className="font-display text-2xl font-bold">Vantira</p><p className="mt-2 text-sm opacity-75">Equipment reliability and maintenance management for industrial teams.</p></div>
      <div><h3 className="mb-2 font-semibold">Product</h3>{["Features", "Demo", "Pricing"].map(n => <a key={n} href={`#${id(n)}`} className="block text-sm opacity-80 hover:opacity-100">{n}</a>)}</div>
      <div><h3 className="mb-2 font-semibold">Company</h3>{["About", "Team", "Contact"].map(n => <a key={n} href={`#${id(n)}`} className="block text-sm opacity-80 hover:opacity-100">{n}</a>)}</div>
      <div><h3 className="mb-2 font-semibold">Newsletter</h3><form onSubmit={e => e.preventDefault()} className="flex gap-2"><input aria-label="Email" type="email" placeholder="Work email" className="w-full rounded px-3 py-2 text-ink" /><button className="rounded bg-signal px-3 font-semibold text-ink">Join</button></form></div></div>
      <p className="mt-10 flex flex-wrap justify-between gap-2 border-t border-concrete/20 pt-6 text-xs opacity-70"><span>© 2026 Vantira. All rights reserved.</span><span>Privacy · Terms</span></p></Wrap></footer>
    <a href="#top" aria-label="Back to top" className="fixed bottom-5 right-5 rounded-full bg-ink p-3 text-concrete shadow-lg"><ArrowUp size={18} /></a></>;
}
