import Image from "next/image";
import { notFound } from "next/navigation";
import apartments from "../apartments.json";
import type { Apartment } from "@/types/apartment";
import Link from "next/link";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  const items = apartments as Apartment[];
  return items.map((apt) => ({ id: String(apt.id) }));
}

export default async function ApartmentDetailPage({ params }: PageProps) {
  const items = apartments as Apartment[];
  const { id } = await params;
  const numericId = Number(id);
  const apartment = items.find((a) => a.id === numericId);

  if (!apartment) {
    notFound();
  }

  const imageSrc = apartment.image.replace(/^\/public/, "");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full max-w-5xl flex-col gap-8 py-16 px-6 sm:px-10">
        <nav className="text-sm text-zinc-600">
          <Link href="/apartments" className="hover:underline">
            Apartments
          </Link>{" "}
          / <span className="text-zinc-900">{apartment.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 lg:col-span-3">
            <Image
              src={imageSrc || "/images/apartment.jpg"}
              alt={apartment.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />
          </div>

          <div className="space-y-4 lg:col-span-2">
            <h1 className="text-3xl font-semibold text-zinc-900">{apartment.name}</h1>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-zinc-200 bg-white p-3">
                <div className="text-zinc-500">Rooms</div>
                <div className="text-lg font-medium text-zinc-900">{apartment.rooms}</div>
              </div>
              <div className="rounded-lg border border-zinc-200 bg-white p-3">
                <div className="text-zinc-500">Area</div>
                <div className="text-lg font-medium text-zinc-900">{apartment.area} m²</div>
              </div>
              <div className="rounded-lg border border-zinc-200 bg-white p-3">
                <div className="text-zinc-500">Floor</div>
                <div className="text-lg font-medium text-zinc-900">{apartment.floor}</div>
              </div>
              <div className="rounded-lg border border-zinc-200 bg-white p-3">
                <div className="text-zinc-500">Price</div>
                <div className="text-lg font-medium text-zinc-900">
                  ${apartment.price.toLocaleString()}
                </div>
              </div>
            </div>
            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
              >
                Contact about this apartment
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


