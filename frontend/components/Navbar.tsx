import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "AI analyst", href: "/analyst" },
];
export default function Navbar() {
  return (
    <header className="border-b border-line bg-white/95">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-xl tracking-tight">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-moss text-sm font-bold text-white">O</span>Operon
        </Link>
        <div className="order-3 flex w-full flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-muted sm:order-none sm:w-auto">
          {links.map(link => <Link key={link.href} href={link.href} className="transition hover:text-moss">{link.label}</Link>)}
        </div>
        <Link href="/login" className="flex items-center gap-2 rounded-full border border-line px-3 py-2 text-sm font-semibold hover:bg-paper" aria-label="Sign in to Operon">
          <span aria-hidden="true" className="flex h-6 w-6 flex-col items-center justify-center gap-0.5 rounded-full bg-paper"><span className="h-1.5 w-1.5 rounded-full bg-moss"/><span className="h-1.5 w-3 rounded-t-full bg-moss"/></span>Sign in
        </Link>
      </nav>
    </header>
  );
}
