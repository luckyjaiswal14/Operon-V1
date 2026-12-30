import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-sm text-muted sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-3"><span className="font-bold text-ink">Operon</span><span>© 2026 Operon</span></div>
        <div className="flex flex-wrap gap-x-5 gap-y-2"><Link href="/">Home</Link><Link href="/dashboard">Dashboard</Link><Link href="/analyst">AI analyst</Link></div>
        <a href="https://github.com/luckyjaiswal14/Operon-V1" className="inline-flex items-center gap-2 font-semibold text-moss" aria-label="Operon on GitHub">
          <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full border border-line text-xs font-bold">GH</span>GitHub
        </a>
      </div>
    </footer>
  );
}
