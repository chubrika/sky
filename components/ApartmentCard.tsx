import Image from "next/image";
import Link from "next/link";

type ApartmentCardProps = {
  id?: number;
  name: string;
  floor: number;
  rooms: number;
  area: number;
  price: number;
  image: string;
};

export default function ApartmentCard({
  id,
  name,
  floor,
  rooms,
  area,
  price,
  image,
}: ApartmentCardProps) {
  const normalizedSrc = image.replace(/^\/public/, "");

  const Container = ({ children }: { children: React.ReactNode }) =>
    id ? (
      <Link href={`/apartments/${id}`} className="block focus:outline-none">
        {children}
      </Link>
    ) : (
      <div>{children}</div>
    );

  return (
    <div className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md">
      <Container>
      <div className="relative h-44 w-full bg-zinc-100">
        <Image
          src={normalizedSrc || "/images/apartment.jpg"}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={false}
        />
      </div>
      <div className="space-y-2 p-4">
        <h3 className="text-lg font-semibold text-zinc-900">{name}</h3>
        <div className="grid grid-cols-3 gap-2 text-sm text-zinc-600">
          <div className="rounded-md bg-zinc-50 px-2 py-1 text-center">
            <span className="font-medium text-zinc-800">{rooms}</span> rooms
          </div>
          <div className="rounded-md bg-zinc-50 px-2 py-1 text-center">
            <span className="font-medium text-zinc-800">{area}</span> m²
          </div>
          <div className="rounded-md bg-zinc-50 px-2 py-1 text-center">
            Floor <span className="font-medium text-zinc-800">{floor}</span>
          </div>
        </div>
        <div className="pt-2">
          <p className="text-base font-semibold text-zinc-900">
            ${price.toLocaleString()}
          </p>
        </div>
      </div>
      </Container>
    </div>
  );
}


