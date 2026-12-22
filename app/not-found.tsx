import Link from "next/link";

export const metadata = { title: "Sayfa bulunamadı — SolarTeklif" };

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center rounded-2xl border border-border bg-card p-8 shadow-sm">
        <p className="text-5xl font-semibold text-primary">404</p>
        <h1 className="mt-3 text-lg font-semibold text-foreground">Sayfa bulunamadı</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Aradığınız sayfa taşınmış, silinmiş ya da adres yanlış yazılmış olabilir.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Link
            href="/dashboard"
            className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Dashboard&apos;a dön
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
          >
            Teklifler
          </Link>
        </div>
      </div>
    </main>
  );
}
