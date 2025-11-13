import apartments from "./apartments.json";
import type { Apartment } from "@/types/apartment";
import ApartmentFilters from "@/components/ApartmentFilters";

export default function ApartmentsPage() {
  const items = apartments as Apartment[];

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full max-w-6xl flex-col gap-8 py-20 px-6 sm:px-10">
        <section className="w-full space-y-3">
          <h1 className="text-4xl font-bold">Apartments</h1>
          <p className="max-w-3xl text-neutral-700">
            Discover a curated selection of modern apartments tailored for every lifestyle.
          </p>
        </section>
        <section className="w-full">
          <ApartmentFilters items={items} />
        </section>
      </main>
    </div>
  );
}


