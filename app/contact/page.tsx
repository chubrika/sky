export default function ContactPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
        <section className="w-full space-y-4">
          <h1 className="text-4xl font-bold">Contact</h1>
          <p className="text-neutral-700">
            Have questions or feedback? Reach out at{" "}
            <a href="mailto:hello@example.com" className="text-blue-600 underline">
              hello@example.com
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  );
}


