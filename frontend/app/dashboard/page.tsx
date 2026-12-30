import Card from "@/components/Card";

const metrics=[{title:"Recurring revenue",value:"$32.4k",description:"Illustrative monthly recurring revenue."},{title:"Renewals at risk",value:"8",description:"Illustrative accounts due for review."},{title:"Overdue invoices",value:"12",description:"Illustrative outstanding invoices."}];
export default function DashboardPage() {
  return <section className="py-10 sm:py-14">
    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-moss">Workspace / Dashboard</p>
    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Renewal dashboard</h1>
    <p className="mt-3 max-w-2xl leading-relaxed text-muted">Overview of recurring revenue, at-risk accounts and overdue invoices. This is a placeholder screen using fictional values; data ingestion and actions will follow in later weeks.</p>
    <div className="mt-8 grid gap-4 md:grid-cols-3">{metrics.map(metric=><Card key={metric.title} title={metric.title} description={metric.description} image={<p className="text-3xl font-bold text-moss">{metric.value}</p>}/>)}</div>
    <div className="mt-8 rounded-xl border border-line bg-white p-5 sm:p-7">
      <h2 className="text-xl font-bold">Priority accounts</h2><p className="mt-2 text-sm text-muted">Planned action queue · placeholder rows</p>
      <div className="mt-5 grid gap-3">{["Account A · Renewal due","Account B · Invoice overdue","Account C · Review upcoming"].map(name=><div key={name} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-paper p-4"><span className="font-semibold">{name}</span><span className="text-xs text-muted">Pending review</span></div>)}</div>
    </div>
  </section>;
}
