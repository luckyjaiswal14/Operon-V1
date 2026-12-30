export default function LoginPage() {
  return <section className="py-10 sm:py-14">
    <div className="mx-auto max-w-md rounded-xl border border-line bg-white p-6 sm:p-8">
      <h1 className="text-3xl font-bold tracking-tight">Sign in to Operon</h1>
      <p className="mt-3 leading-relaxed text-muted">Access your workspace. Authentication will be integrated with Supabase Auth in a later week; this is a non-functional page shell.</p>
      <div className="mt-6 space-y-4">
        <label className="block text-sm font-bold">Email<input disabled type="email" placeholder="name@example.com" className="mt-2 block w-full rounded-lg border border-line bg-paper p-3 font-normal"/></label>
        <label className="block text-sm font-bold">Password<input disabled type="password" placeholder="••••••••" className="mt-2 block w-full rounded-lg border border-line bg-paper p-3 font-normal"/></label>
        <button disabled className="w-full cursor-not-allowed rounded-lg bg-moss/50 p-3 font-bold text-white">Sign in · coming soon</button>
      </div>
    </div>
  </section>;
}
