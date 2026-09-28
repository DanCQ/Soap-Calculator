import { useEffect, useState, type ButtonHTMLAttributes } from "react";
import * as Slider from "@radix-ui/react-slider";
import { QUALITY_RANGES } from "@/lib/soap/calc";
import type { Qualities } from "@/lib/soap/types";

type ButtonTone = "primary" | "secondary" | "ghost" | "caution";

const TONE: Record<ButtonTone, string> = {
  primary: "bg-accent text-accent-fg",
  secondary: "border border-line bg-surface text-ink",
  ghost: "text-ink",
  caution: "text-caution",
};

export function Button({
  tone = "secondary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: ButtonTone }) {
  return (
    <button
      {...props}
      className={`press inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-3 text-base font-medium disabled:opacity-40 ${TONE[tone]} ${className}`}
    />
  );
}

export function NumericField({
  label,
  value,
  min,
  max,
  digits = 2,
  suffix,
  onChange,
  className = "",
}: {
  label?: string;
  value: number;
  min: number;
  max: number;
  digits?: number;
  suffix?: string;
  onChange: (value: number) => void;
  className?: string;
}) {
  const [text, setText] = useState(() => value.toFixed(digits));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setText(value.toFixed(digits));
  }, [value, digits, focused]);

  return (
    <label className={`block ${className}`}>
      {label ? <span className="mb-1 block text-sm font-medium text-muted">{label}</span> : null}
      <span className="flex h-11 items-center gap-2 rounded-sm border border-line bg-paper px-3">
        <input
          className="w-full min-w-0 bg-transparent tabular-nums text-ink outline-none"
          inputMode="decimal"
          autoComplete="off"
          aria-label={label}
          value={text}
          onFocus={() => setFocused(true)}
          onChange={(event) => {
            const raw = event.target.value.replace(/[^0-9.]/g, "");
            const parts = raw.split(".");
            const clean = parts.length > 2 ? `${parts[0]}.${parts.slice(1).join("")}` : raw;
            setText(clean);
            const next = Number(clean);
            if (clean !== "" && clean !== "." && Number.isFinite(next) && next >= min && next <= max) {
              onChange(next);
            }
          }}
          onBlur={() => {
            setFocused(false);
            const next = Number(text);
            const clamped = Number.isFinite(next) ? Math.min(max, Math.max(min, next)) : value;
            onChange(clamped);
            setText(clamped.toFixed(digits));
          }}
        />
        {suffix ? <span className="shrink-0 text-sm text-muted">{suffix}</span> : null}
      </span>
    </label>
  );
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-sm font-medium text-muted">{label}</span>
      <input
        className="h-11 w-full rounded-sm border border-line bg-paper px-3 text-ink outline-none"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; title: string; detail?: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="grid grid-cols-2 gap-1 rounded-md bg-band p-1">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            className={`press min-h-14 rounded-sm px-2 py-2 text-left ${selected ? "bg-surface text-ink" : "text-muted"}`}
            onClick={() => onChange(option.value)}
          >
            <span className="block font-medium">{option.title}</span>
            {option.detail ? <span className="block text-sm font-normal">{option.detail}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

export function RangeField({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-muted">{label}</span>
        <span className="tabular-nums font-medium">{display}</span>
      </div>
      <Slider.Root
        className="slider"
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([next]) => onChange(next ?? value)}
        aria-label={label}
      >
        <Slider.Track className="slider-track">
          <Slider.Range className="slider-range" />
        </Slider.Track>
        <Slider.Thumb className="slider-thumb" />
      </Slider.Root>
    </div>
  );
}

const METERS: { key: keyof Qualities; label: string; hint: string; cap: number }[] = [
  { key: "hardness", label: "Hardness", hint: "How firm the bar is", cap: 80 },
  { key: "cleansing", label: "Cleansing", hint: "How strongly it grabs oil", cap: 70 },
  { key: "conditioning", label: "Conditioning", hint: "The rich, lotion-like feel", cap: 100 },
  { key: "bubbly", label: "Bubbly lather", hint: "Big, fast bubbles", cap: 80 },
  { key: "creamy", label: "Creamy lather", hint: "Dense, stable foam", cap: 90 },
];

export function QualityMeters({ qualities }: { qualities: Qualities }) {
  return (
    <div className="grid gap-3">
      {METERS.map((meter) => {
        const value = qualities[meter.key];
        const range = QUALITY_RANGES[meter.key as keyof typeof QUALITY_RANGES];
        const number = typeof value === "number" ? value : null;
        const width = number === null ? 0 : Math.min(100, (number / meter.cap) * 100);
        const bandLeft = (range[0] / meter.cap) * 100;
        const bandWidth = ((range[1] - range[0]) / meter.cap) * 100;
        return (
          <div key={meter.key}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
              <span>
                <span className="font-medium">{meter.label}</span>
                <span className="text-muted"> · {meter.hint}</span>
              </span>
              <span className="tabular-nums font-medium">{number === null ? "—" : number.toFixed(0)}</span>
            </div>
            <div className="meter" aria-hidden="true">
              <div className="meter-band" style={{ left: `${bandLeft}%`, width: `${bandWidth}%` }} />
              <div className="meter-fill" style={{ width: `${width}%` }} />
            </div>
            <p className="mt-1 text-sm text-muted">Usual {range[0]}–{range[1]}</p>
          </div>
        );
      })}
    </div>
  );
}
