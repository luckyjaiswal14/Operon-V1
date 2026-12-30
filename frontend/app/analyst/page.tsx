export default function AnalystPage() {
  return <section className="py-10 sm:py-14">
    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-moss">Workspace / AI analyst</p>
    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">AI analyst</h1>
    <p className="mt-3 max-w-2xl leading-relaxed text-muted">Ask natural-language business questions and review evidence. This is a placeholder for the planned Gemini integration; no requests are sent to an AI service yet.</p>
    <div className="mt-8 max-w-3xl rounded-xl border border-line bg-white p-6">
      <label htmlFor="question" className="font-bold">Your business question</label>
      <textarea id="question" placeholder="Which renewals should I prioritise this week?" className="mt-3 block min-h-32 w-full rounded-lg border border-line bg-paper p-4" disabled />
      <button disabled className="mt-3 cursor-not-allowed rounded-lg bg-moss/50 px-5 py-3 text-sm font-bold text-white">Ask analyst · coming soon</button>
      <div className="mt-6 border-t border-line pt-5"><h2 className="font-bold">Response and evidence</h2><p className="mt-2 text-sm text-muted">Validated metrics, source evidence and recommendations will appear here.</p></div>
    </div>
  </section>;
}
