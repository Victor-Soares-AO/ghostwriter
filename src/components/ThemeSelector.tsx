import { useEffect, useRef, useState } from "react";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import type { KeyboardThemeName } from "@/components/ui/keyboard";
import { cn } from "@/lib/utils";

export const THEME_OPTIONS: {
  value: KeyboardThemeName;
  label: string;
  swatch: string;
}[] = [
  { value: "classic", label: "Clássico", swatch: "#F57644" },
  { value: "mint", label: "Menta", swatch: "#86C8AC" },
  { value: "royal", label: "Real", swatch: "#E4D440" },
  { value: "dolch", label: "Dolch", swatch: "#D73E42" },
  { value: "sand", label: "Areia", swatch: "#C94E41" },
  { value: "scarlet", label: "Escarlate", swatch: "#8F4246" },
];

interface ThemeSelectorProps {
  value: KeyboardThemeName;
  onChange: (theme: KeyboardThemeName) => void;
}

function ThemeSwatch({ color }: { color: string }) {
  return (
    <span
      className="inline-flex size-4 shrink-0 items-center justify-center rounded-[4px]"
      style={{ backgroundColor: color }}
      aria-hidden
    >
      <span className="text-[10px] font-bold leading-none text-white/90">
        +
      </span>
    </span>
  );
}

export function ThemeSelector({ value, onChange }: ThemeSelectorProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected =
    THEME_OPTIONS.find((option) => option.value === value) ?? THEME_OPTIONS[0];

  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open]);

  return (
    <div ref={containerRef} className="relative flex items-center gap-3">
      <span className="text-sm text-neutral-500">Temas</span>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex cursor-pointer items-center gap-2.5 rounded-full bg-[#EBEBEB] px-4 py-2 text-sm font-medium text-neutral-800 shadow-sm transition-colors hover:bg-[#E3E3E3]"
      >
        <ThemeSwatch color={selected.swatch} />
        {selected.label}
        {open ? (
          <IconChevronUp className="size-4 text-neutral-500" stroke={2} />
        ) : (
          <IconChevronDown className="size-4 text-neutral-500" stroke={2} />
        )}
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Temas"
          className="absolute bottom-full left-[calc(3.5rem+0.75rem)] z-10 mb-2 min-w-[200px] rounded-2xl border border-neutral-200 bg-white p-2 shadow-lg"
        >
          {THEME_OPTIONS.map((option) => {
            const isActive = option.value === value;
            return (
              <li key={option.value} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-neutral-800 transition-colors",
                    isActive
                      ? "bg-neutral-100"
                      : "hover:bg-neutral-50",
                  )}
                >
                  <ThemeSwatch color={option.swatch} />
                  {option.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
