import nspell from "nspell";
import englishAffUrl from "../../node_modules/dictionary-en/index.aff?url";
import englishDicUrl from "../../node_modules/dictionary-en/index.dic?url";

let spellCheckerPromise;
const commonSuggestions = new Map([
  ["adn", ["and"]],
  ["definately", ["definitely"]],
  ["gramarly", ["Grammarly"]],
  ["hte", ["the"]],
  ["posssible", ["possible"]],
  ["recieve", ["receive"]],
  ["seperate", ["separate"]],
  ["taht", ["that"]],
  ["teh", ["the"]],
]);

export const getSpellChecker = async () => {
  if (!spellCheckerPromise) {
    spellCheckerPromise = Promise.all([fetch(englishAffUrl), fetch(englishDicUrl)])
      .then(async ([affResponse, dicResponse]) => {
        if (!affResponse.ok || !dicResponse.ok) {
          throw new Error("Unable to load the local English spelling dictionary");
        }

        const [aff, dic] = await Promise.all([
          affResponse.text(),
          dicResponse.text(),
        ]);

        return nspell({ aff, dic });
      });
  }

  try {
    return await spellCheckerPromise;
  } catch (error) {
    spellCheckerPromise = undefined;
    throw error;
  }
};

export const findSpellingIssues = (text, spellChecker, ignoredWords) => {
  const tokenPattern = /https?:\/\/\S+|www\.\S+|[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.[\p{L}]{2,}|@[A-Za-z0-9_]+|[\p{L}]+(?:['’][\p{L}]+)*/giu;
  const issues = [];

  for (const match of text.matchAll(tokenPattern)) {
    const word = match[0];
    const start = match.index;
    const isNonWord = /^https?:\/\//i.test(word)
      || /^www\./i.test(word)
      || word.startsWith("@")
      || word.includes("@");

    if (isNonWord || word.length < 2 || ignoredWords.has(word.toLocaleLowerCase())) {
      continue;
    }

    if (!spellChecker.correct(word)) {
      issues.push({
        word,
        start,
        end: start + word.length,
        suggestions: commonSuggestions.get(word.toLocaleLowerCase())
          || spellChecker.suggest(word).slice(0, 3),
      });
    }
  }

  return issues;
};

export const matchWordCase = (suggestion, original) => {
  if (original === original.toLocaleUpperCase()) {
    return suggestion.toLocaleUpperCase();
  }

  if (original[0] === original[0].toLocaleUpperCase()) {
    return suggestion[0].toLocaleUpperCase() + suggestion.slice(1);
  }

  return suggestion;
};
