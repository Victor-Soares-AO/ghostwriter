import { TextSelector } from "@/components/TextSelector";
import type { TextOption } from "@/data/textOptions";

interface TopBarProps {
  textOptions: TextOption[];
  selectedTextId: string;
  onTextChange: (id: string) => void;
}

export function TopBar({
  textOptions,
  selectedTextId,
  onTextChange,
}: TopBarProps) {
  return (
    <header className="shrink-0 pt-4">
      <div className="flex h-[44px] max-h-[44px] items-center justify-between px-6">
        <h1 className="text-lg font-semibold tracking-tight text-neutral-900">
          Ghostwriter
        </h1>

        <TextSelector
          options={textOptions}
          value={selectedTextId}
          onChange={onTextChange}
        />
      </div>
    </header>
  );
}
