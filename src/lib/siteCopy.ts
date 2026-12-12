export function cleanPunctuation(text: string) {
  return text
    .replace(/^[ \t]*\u2014[ \t]*/gm, "")
    .replace(/([,.!?;:…])[ \t]*\u2014[ \t]*/g, "$1 ")
    .replace(/(\d)[ \t]*\u2014[ \t]*(?=\d)/g, "$1–")
    .replace(/[ \t]*\u2014[ \t]*/g, ", ");
}

export function formatSiteCopy(text: string) {
  return cleanPunctuation(text)
    .replace(/\bPitt[ \t]+MSA\b/gi, "MSA at Pitt")
    .replace(/^Revert Resources$/i, "New to Islam")
    .replace(/\b(halaqa)(s?)\b/gi, (word, root: string, plural: string) =>
      root + (word === word.toUpperCase() ? "H" : "h") + plural)
    .replace(/\b(?:tarawee|tarawih)\b/gi, word =>
      word === word.toUpperCase() ? "TARAWEEH" : word[0] === "T" ? "Taraweeh" : "taraweeh");
}
