import { useEffect, useState } from "react";
import { findSpellingIssues, getSpellChecker, matchWordCase } from "../../utils/spelling.js";

const CHECK_DELAY_MS = 2000;

const SpellcheckSuggestions = ({ text, onChange, inputRef }) => {
  const [issues, setIssues] = useState([]);
  const [ignoredWords, setIgnoredWords] = useState(() => new Set());
  const [status, setStatus] = useState("idle");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    if (text.trim().length < 2) {
      setIssues([]);
      setStatus("idle");
      return () => {
        cancelled = true;
      };
    }

    setIssues([]);
    setStatus("checking");
    const timeoutId = setTimeout(async () => {
      try {
        const spellChecker = await getSpellChecker();
        if (!cancelled) {
          setIssues(findSpellingIssues(text, spellChecker, ignoredWords));
          setStatus("ready");
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Spell-check dictionary failed to load:", error);
          setStatus("error");
        }
      }
    }, CHECK_DELAY_MS);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [text, ignoredWords, retryCount]);

  const handleApplySuggestion = (issue, suggestion) => {
    const replacement = matchWordCase(suggestion, issue.word);
    const updatedText = text.slice(0, issue.start) + replacement + text.slice(issue.end);
    onChange(updatedText);

    requestAnimationFrame(() => {
      const input = inputRef?.current;
      if (input) {
        const cursor = issue.start + replacement.length;
        input.focus();
        input.setSelectionRange(cursor, cursor);
      }
    });
  };

  const handleIgnore = (word) => {
    setIgnoredWords((currentWords) => new Set(currentWords).add(word.toLocaleLowerCase()));
  };

  if (status === "idle" || (status === "ready" && issues.length === 0)) {
    return null;
  }

  return (
    <div aria-live="polite" className="mt-2 text-xs">
      {status === "checking" && <p className="text-gray-500">Checking spelling locally…</p>}
      {status === "error" && (
        <div className="flex items-center gap-2 text-red-600">
          <span>Couldn’t load the local spelling dictionary.</span>
          <button type="button" className="underline" onClick={() => setRetryCount((count) => count + 1)}>Retry</button>
        </div>
      )}
      {status === "ready" && issues.length > 0 && (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-white/10 dark:bg-white/[0.04]">
          <p className="mb-2 font-medium text-gray-700 dark:text-gray-200">Spelling suggestions</p>
          <ul className="space-y-2">
            {issues.slice(0, 5).map((issue) => (
              <li key={`${issue.start}-${issue.word}`} className="flex flex-wrap items-center gap-2">
                <span className="text-gray-600 dark:text-gray-300">{issue.word}:</span>
                {issue.suggestions.length > 0
                  ? issue.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      className="rounded-full bg-white px-2.5 py-1 font-medium text-violet-700 shadow-sm hover:bg-violet-50 dark:bg-white/10 dark:text-violet-300 dark:hover:bg-white/15"
                      onClick={() => handleApplySuggestion(issue, suggestion)}
                    >
                      {matchWordCase(suggestion, issue.word)}
                    </button>
                  ))
                  : <span className="text-gray-500">No suggestions available</span>}
                <button type="button" className="text-gray-500 underline hover:text-gray-700 dark:hover:text-gray-300" onClick={() => handleIgnore(issue.word)}>Ignore</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SpellcheckSuggestions;
