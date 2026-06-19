import { useEffect, useRef, useState } from "react";
import { Keyboard, type KeyboardThemeName } from "@/components/ui/keyboard";
import { ThemeSelector } from "@/components/ThemeSelector";
import { TopBar } from "@/components/TopBar";
import { TypingArea } from "@/components/TypingArea";
import { TEXT_OPTIONS } from "@/data/textOptions";
import { useTypingTest } from "@/hooks/useTypingTest";

function App() {
  const [theme, setTheme] = useState<KeyboardThemeName>("classic");
  const [selectedTextId, setSelectedTextId] = useState(TEXT_OPTIONS[0].id);
  const selectedText =
    TEXT_OPTIONS.find((option) => option.id === selectedTextId) ??
    TEXT_OPTIONS[0];
  const { charStates, cursorIndex, handleKeyEvent } = useTypingTest(
    selectedText.text,
  );
  const keyboardRef = useRef<HTMLDivElement>(null);
  const [stackWidth, setStackWidth] = useState<number>();

  useEffect(() => {
    const node = keyboardRef.current;
    if (!node) {
      return;
    }

    const updateWidth = () => {
      setStackWidth(node.offsetWidth);
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <main className="flex h-dvh w-full flex-col overflow-hidden bg-[#F5F5F5]">
      <TopBar
        textOptions={TEXT_OPTIONS}
        selectedTextId={selectedTextId}
        onTextChange={setSelectedTextId}
      />

      <div className="flex min-h-0 flex-1 justify-center overflow-hidden px-4">
        <div
          className="flex min-h-0 flex-col"
          style={stackWidth ? { width: stackWidth } : undefined}
        >
          <div className="flex min-h-0 flex-1 flex-col justify-end overflow-y-auto pb-6">
            <TypingArea
              text={selectedText.text}
              charStates={charStates}
              cursorIndex={cursorIndex}
            />
          </div>

          <div className="flex shrink-0 flex-col gap-6 pb-6">
            <div ref={keyboardRef} className="w-fit">
              <Keyboard
                theme={theme}
                enableHaptics
                enableSound
                onKeyEvent={handleKeyEvent}
              />
            </div>

            <ThemeSelector value={theme} onChange={setTheme} />
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
