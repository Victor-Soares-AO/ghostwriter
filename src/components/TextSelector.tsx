import { useEffect, useRef, useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import type { TextOption } from "@/data/textOptions";
import { cn } from "@/lib/utils";

interface TextSelectorProps {
  options: TextOption[];
  value: string;
  onChange: (id: string) => void;
}

export function TextSelector({ options, value, onChange }: TextSelectorProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((option) => option.id === value) ?? options[0];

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
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex h-[44px] max-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-neutral-900 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
      >
        {selected.label}
        <IconChevronDown
          className={cn("size-4 transition-transform", open && "rotate-180")}
          stroke={2}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Textos"
          className="absolute top-full right-0 z-20 mt-2 min-w-[220px] rounded-2xl border border-neutral-200 bg-white p-2 shadow-lg"
        >
          {options.map((option) => {
            const isActive = option.id === value;
            return (
              <li key={option.id} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center rounded-xl px-3 py-2.5 text-left text-sm font-medium text-neutral-800 transition-colors",
                    isActive ? "bg-neutral-100" : "hover:bg-neutral-50",
                  )}
                >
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
