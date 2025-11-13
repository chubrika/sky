export default function AboutPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
        <section className="w-full space-y-4">
          <h1 className="text-4xl font-bold">About</h1>
          <p className="text-neutral-700">
            Sky is a simple Next.js app showcasing a clean layout with Header and Footer.
          </p>
        </section>
      </main>
    </div>
  );
}


