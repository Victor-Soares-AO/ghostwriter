export type KeyAction =
  | { type: "char"; char: string }
  | { type: "backspace" };

function isPrintableKey(key: string): boolean {
  return key.length === 1 && key !== "Dead" && key !== "Process";
}

export function keyEventToAction(code: string, key?: string): KeyAction | null {
  if (code === "Backspace") {
    return { type: "backspace" };
  }

  if (key && isPrintableKey(key)) {
    return { type: "char", char: key };
  }

  if (code === "Space") {
    return { type: "char", char: " " };
  }

  if (code.startsWith("Key") && code.length === 4) {
    return { type: "char", char: code.slice(3).toLowerCase() };
  }

  if (code === "Comma") {
    return { type: "char", char: "," };
  }

  if (code === "Period") {
    return { type: "char", char: "." };
  }

  if (code === "Semicolon") {
    return { type: "char", char: ";" };
  }

  return null;
}
