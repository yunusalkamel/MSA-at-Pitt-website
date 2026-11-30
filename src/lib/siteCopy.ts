export function cleanPunctuation(text: string) {
  return text
    .replace(/^[ \t]*\u2014[ \t]*/gm, "")
    .replace(/([,.!?;:…])[ \t]*\u2014[ \t]*/g, "$1 ")
    .replace(/(\d)[ \t]*\u2014[ \t]*(?=\d)/g, "$1–")
    .replace(/[ \t]*\u2014[ \t]*/g, ", ");
}

export function formatSiteCopy(text: string) {
  return cleanPunctuation(text)
    .replace(/\b(halaqa)(s?)\b/gi, (word, root: string, plural: string) =>
      root + (word === word.toUpperCase() ? "H" : "h") + plural)
    .replace(/\b(tarawee)h\b/gi, "$1")
    .replace(/\btarawih\b/gi, word =>
      word === word.toUpperCase() ? "TARAWEE" : word[0] === "T" ? "Tarawee" : "tarawee");
}
