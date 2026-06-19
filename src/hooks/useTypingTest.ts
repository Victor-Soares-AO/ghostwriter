import { useCallback, useEffect, useReducer } from "react";
import type { KeyboardInteractionEvent } from "@/components/ui/keyboard";
import { keyEventToAction } from "@/lib/keyCodeToChar";
import { charsMatch } from "@/lib/normalizeChar";

export type CharState = "pending" | "correct" | "incorrect" | "skipped";

type TypingState = {
  charStates: CharState[];
  cursorIndex: number;
};

type TypingAction =
  | { type: "backspace" }
  | { type: "char"; char: string }
  | { type: "reset" };

function getWordEnd(target: string, from: number): number {
  let index = from;
  while (index < target.length && target[index] !== " ") {
    index++;
  }
  return index;
}

function createInitialStates(length: number): CharState[] {
  return Array.from({ length }, () => "pending");
}

function typingReducer(
  state: TypingState,
  action: TypingAction,
  targetText: string,
): TypingState {
  if (action.type === "reset") {
    return createInitialState(targetText);
  }

  if (action.type === "backspace") {
    if (state.cursorIndex === 0) {
      return state;
    }

    const previousIndex = state.cursorIndex - 1;
    const nextStates = [...state.charStates];
    nextStates[previousIndex] = "pending";

    return {
      charStates: nextStates,
      cursorIndex: previousIndex,
    };
  }

  if (action.type !== "char") {
    return state;
  }

  if (state.cursorIndex >= targetText.length) {
    return state;
  }

  const { cursorIndex } = state;
  const nextStates = [...state.charStates];
  let nextIndex = cursorIndex;

  if (action.char === " ") {
    if (targetText[cursorIndex] === " ") {
      nextStates[cursorIndex] = "correct";
      nextIndex = cursorIndex + 1;
    } else {
      const wordEnd = getWordEnd(targetText, cursorIndex);
      for (let index = cursorIndex; index < wordEnd; index++) {
        if (nextStates[index] === "pending") {
          nextStates[index] = "skipped";
        }
      }

      if (wordEnd < targetText.length && targetText[wordEnd] === " ") {
        nextStates[wordEnd] = "correct";
        nextIndex = wordEnd + 1;
      } else {
        nextIndex = wordEnd;
      }
    }
  } else if (targetText[cursorIndex] === " ") {
    return state;
  } else {
    nextStates[cursorIndex] = charsMatch(action.char, targetText[cursorIndex])
      ? "correct"
      : "incorrect";
    nextIndex = cursorIndex + 1;
  }

  return {
    charStates: nextStates,
    cursorIndex: nextIndex,
  };
}

function createInitialState(targetText: string): TypingState {
  return {
    charStates: createInitialStates(targetText.length),
    cursorIndex: 0,
  };
}

export function useTypingTest(targetText: string) {
  const [state, dispatch] = useReducer(
    (currentState: TypingState, action: TypingAction) =>
      typingReducer(currentState, action, targetText),
    targetText,
    (text) => createInitialState(text),
  );

  useEffect(() => {
    dispatch({ type: "reset" });
  }, [targetText]);

  const handleKeyEvent = useCallback((event: KeyboardInteractionEvent) => {
    if (event.phase !== "down") {
      return;
    }

    const action = keyEventToAction(event.code, event.key);
    if (!action) {
      return;
    }

    if (action.type === "backspace") {
      dispatch({ type: "backspace" });
      return;
    }

    dispatch({ type: "char", char: action.char });
  }, []);

  return {
    charStates: state.charStates,
    cursorIndex: state.cursorIndex,
    handleKeyEvent,
  };
}
