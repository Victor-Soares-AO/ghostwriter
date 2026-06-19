export function normalizeChar(char: string): string {
  return char
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("pt-PT");
}

export function charsMatch(typed: string, expected: string): boolean {
  return normalizeChar(typed) === normalizeChar(expected);
}
