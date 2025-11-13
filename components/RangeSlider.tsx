"use client";

import * as Slider from "@radix-ui/react-slider";
import { useId } from "react";

type RangeSliderProps = {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onChange: (next: [number, number]) => void;
  formatValue?: (n: number) => string;
};

export default function RangeSlider({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
  formatValue,
}: RangeSliderProps) {
  const id = useId();
  const display = (n: number) => (formatValue ? formatValue(n) : String(n));

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-zinc-800">
        {label}
      </label>
      <Slider.Root
        id={id}
        className="relative flex h-5 w-full touch-none select-none items-center"
        min={min}
        max={max}
        step={step}
        value={value}
        onValueChange={(v: number[]) => onChange([v[0], v[1]] as [number, number])}
      >
        <Slider.Track className="relative h-1.5 w-full grow rounded bg-zinc-200">
          <Slider.Range className="absolute h-1.5 rounded bg-zinc-900" />
        </Slider.Track>
        <Slider.Thumb
          className="block h-4 w-4 rounded-full border border-zinc-300 bg-white shadow-sm outline-none transition hover:shadow focus-visible:ring-2 focus-visible:ring-zinc-400"
          aria-label={`${label} minimum`}
        />
        <Slider.Thumb
          className="block h-4 w-4 rounded-full border border-zinc-300 bg-white shadow-sm outline-none transition hover:shadow focus-visible:ring-2 focus-visible:ring-zinc-400"
          aria-label={`${label} maximum`}
        />
      </Slider.Root>
      <div className="flex justify-between text-xs text-zinc-600">
        <span>{display(value[0])}</span>
        <span>{display(value[1])}</span>
      </div>
    </div>
  );
}


