
/* =========================================
   XIDATA SONINKÉ VOICE
   MOTEUR LINGUISTIQUE SONINKÉ V3
========================================= */

"use strict";

const SoninkeEngine = (() => {

  function normalizeText(text) {
    return String(text || "")
      .normalize("NFC")
      .replace(/\r\n/g, "\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  

function tokenize(text) {
  return text.match(
    /-?[\p{L}\p{M}]+(?:\.[\p{L}\p{M}\d]+)*(?:['’][\p{L}\p{M}]+)*|[^\p{L}\p{M}-]+|-/gu
  ) || [];
}



  function prepareText(text, mode = "hybrid") {

    const normalized = normalizeText(text);

    const emptyResult = {
      original: normalized,
      prepared: "",
      knownWords: 0,
      unknownWords: 0,
      unknownList: [],
      knownList: [],
      totalWords: 0
    };

    if (!normalized) return emptyResult;

    const tokens = tokenize(normalized);

    let knownWords = 0;
    let unknownWords = 0;

    const unknownList = [];
    const knownList = [];

    const preparedTokens = tokens.map(token => {

      if (!/^-?[\p{L}\p{M}]/u.test(token)) {
  return token;
      }

      const pronunciation =
        mode === "hybrid" &&
        typeof SoninkeDictionary !== "undefined"
          ? SoninkeDictionary.getPronunciation(token)
          : null;

      if (pronunciation) {
        knownWords++;
        knownList.push(token);

        return pronunciation;
      }

      unknownWords++;
      unknownList.push(token);

      // Aucun remplacement phonétique non validé.
      return token;
    });

    return {
      original: normalized,
      prepared: preparedTokens.join(""),
      knownWords,
      unknownWords,
      unknownList,
      knownList,
      totalWords: knownWords + unknownWords
    };
  }

  function analyzeText(text) {

    const result = prepareText(text, "hybrid");

    const uniqueUnknownWords = [
      ...new Set(
        result.unknownList.map(word =>
          word.toLocaleLowerCase("und")
        )
      )
    ];

    return {
      characters: result.original.length,
      totalWords: result.totalWords,
      knownWords: result.knownWords,
      unknownWords: result.unknownWords,
      uniqueUnknownWords,
      knownList: result.knownList,
      preparedText: result.prepared
    };
  }

  return Object.freeze({
    normalizeText,
    tokenize,
    prepareText,
    analyzeText
  });

})();
