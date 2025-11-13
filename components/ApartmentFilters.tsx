"use client";

import { useMemo, useState } from "react";
import type { Apartment } from "@/types/apartment";
import ApartmentCard from "@/components/ApartmentCard";
import RangeSlider from "@/components/RangeSlider";

type Props = {
  items: Apartment[];
};

function getMinMax(numbers: number[]): [number, number] {
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  return [min, max];
}

export default function ApartmentFilters({ items }: Props) {
  const [rooms, setRooms] = useState<number | null>(null);
  const [floorRange, setFloorRange] = useState<[number, number]>(() =>
    getMinMax(items.map((i) => i.floor))
  );
  const [areaRange, setAreaRange] = useState<[number, number]>(() =>
    getMinMax(items.map((i) => i.area))
  );
  const [priceRange, setPriceRange] = useState<[number, number]>(() =>
    getMinMax(items.map((i) => i.price))
  );

  const [floorMin, floorMax] = useMemo(
    () => getMinMax(items.map((i) => i.floor)),
    [items]
  );
  const [areaMin, areaMax] = useMemo(
    () => getMinMax(items.map((i) => i.area)),
    [items]
  );
  const [priceMin, priceMax] = useMemo(
    () => getMinMax(items.map((i) => i.price)),
    [items]
  );
  const roomOptions = useMemo(
    () =>
      Array.from(new Set(items.map((i) => i.rooms)))
        .sort((a, b) => a - b),
    [items]
  );

  const filtered = useMemo(() => {
    return items.filter((i) => {
      if (rooms !== null && i.rooms !== rooms) return false;
      if (i.floor < floorRange[0] || i.floor > floorRange[1]) return false;
      if (i.area < areaRange[0] || i.area > areaRange[1]) return false;
      if (i.price < priceRange[0] || i.price > priceRange[1]) return false;
      return true;
    });
  }, [items, rooms, floorRange, areaRange, priceRange]);

  return (
    <div className="w-full space-y-6">
      <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-zinc-800">
              Rooms
            </label>
            <select
              className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-0 focus:border-zinc-400"
              value={rooms ?? ""}
              onChange={(e) =>
                setRooms(e.target.value === "" ? null : Number(e.target.value))
              }
            >
              <option value="">Any</option>
              {roomOptions.map((r) => (
                <option key={r} value={r}>
                  {r} rooms
                </option>
              ))}
            </select>
          </div>

          <RangeSlider
            label="Floor range"
            min={floorMin}
            max={floorMax}
            step={1}
            value={floorRange}
            onChange={setFloorRange}
          />

          <RangeSlider
            label="Area range (m²)"
            min={areaMin}
            max={areaMax}
            step={1}
            value={areaRange}
            onChange={setAreaRange}
            formatValue={(n) => `${n} m²`}
          />

          <RangeSlider
            label="Price range ($)"
            min={priceMin}
            max={priceMax}
            step={1000}
            value={priceRange}
            onChange={setPriceRange}
            formatValue={(n) => `$${n.toLocaleString()}`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((apt) => (
          <ApartmentCard
            key={apt.id}
            id={apt.id}
            name={apt.name}
            floor={apt.floor}
            rooms={apt.rooms}
            area={apt.area}
            price={apt.price}
            image={apt.image}
          />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-lg border border-zinc-200 bg-white p-8 text-center text-zinc-600">
            No apartments match your filters.
          </div>
        )}
      </div>
    </div>
  );
}


