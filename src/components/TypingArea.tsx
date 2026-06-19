import type { CharState } from "@/hooks/useTypingTest";
import { cn } from "@/lib/utils";

const CHAR_STATE_CLASSES: Record<CharState, string> = {
  pending: "text-[#c1c1c1]",
  correct: "text-black",
  incorrect: "text-[#ca4754]",
  skipped: "text-[#e2b1b1]",
};

interface TypingAreaProps {
  text: string;
  charStates: CharState[];
  cursorIndex: number;
}

function Cursor() {
  return (
    <span
      aria-hidden
      className="inline-block w-0.5 animate-pulse bg-[#d17a22] align-middle"
      style={{ height: "1.1em", marginRight: "-0.5px" }}
    />
  );
}

export function TypingArea({ text, charStates, cursorIndex }: TypingAreaProps) {
  return (
    <div className="w-full min-w-0">
      <p className="mb-3 text-sm text-neutral-500">Escreve para ouvir</p>
      <p
        className="font-mono text-[1.65rem] leading-relaxed tracking-tight break-normal select-none"
        aria-label="Teste de digitação"
      >
        {text.split("").map((char, index) => (
          <span key={index}>
            {index === cursorIndex && <Cursor />}
            <span className={cn(CHAR_STATE_CLASSES[charStates[index]])}>
              {char}
            </span>
          </span>
        ))}
        {cursorIndex === text.length && <Cursor />}
      </p>
    </div>
  );
}
