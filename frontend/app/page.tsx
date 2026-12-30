import Hero from "@/components/Hero";
import Card from "@/components/Card";

function WorkspacePreview() {
  return (
    <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_12px_50px_rgba(29,56,47,0.09)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <div><p className="text-xs font-semibold text-muted">Workspace preview</p><p className="mt-1 font-bold">Renewal overview</p></div>
        <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-muted">Sample data</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {[["Recurring revenue", "$32.4k"],["At-risk renewals", "8"]].map(([label,value])=><div key={label} className="rounded-lg border border-line p-3.5"><p className="text-xs text-muted">{label}</p><p className="mt-2 text-xl font-bold sm:text-2xl">{value}</p></div>)}
      </div>
      <div className="mt-4 rounded-lg border border-line p-4">
        <div className="flex justify-between gap-2"><span className="text-sm font-bold">Renewal activity</span><span className="text-xs text-muted">Last 6 months</span></div>
        <div aria-label="Illustrative renewal activity chart" className="mt-5 flex h-24 items-end gap-2 sm:gap-4">{[35,54,46,68,58,91].map((h,i)=><div key={i} className="flex-1 rounded-t bg-moss/70" style={{height:h+"%"}} />)}</div>
        <div className="mt-2 flex justify-between text-[10px] text-muted"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-lg bg-paper px-4 py-3"><span className="rounded-full bg-[#d9e7da] p-2 text-moss" aria-hidden="true">✓</span><div><p className="text-sm font-bold">Review priority accounts</p><p className="text-xs text-muted">Recommendations await approval</p></div></div>
    </div>
  );
}
const features = [
  { title: "Renewal dashboard", description: "Review recurring revenue, upcoming renewals and overdue invoices from a single workspace.", image: <span className="grid h-10 w-10 place-items-center rounded-lg bg-paper text-xl font-bold text-moss" aria-hidden="true">▥</span>, action: { label: "Explore dashboard", href: "/dashboard" } },
  { title: "AI analyst", description: "Ask business questions and review supporting evidence before coordinating a follow-up.", image: <span className="grid h-10 w-10 place-items-center rounded-lg bg-paper text-xl font-bold text-moss" aria-hidden="true">✳</span>, action: { label: "Explore analyst", href: "/analyst" } },
];
export default function Home() {
  return (
    <>
      <Hero headline="From insight to action." subheadline="Understand your subscription business, prioritise at-risk renewals and coordinate evidence-backed customer follow-ups." ctaLabel="Open dashboard" ctaHref="/dashboard" image={<WorkspacePreview />} />
      <section className="py-8 sm:py-7">
        <h2 className="mb-4 text-2xl font-bold tracking-tight">Explore your workspace</h2>
        <div className="grid gap-4 sm:grid-cols-2">{features.map(feature=><Card key={feature.title} {...feature}/>)}</div>
      </section>
    </>
  );
}
