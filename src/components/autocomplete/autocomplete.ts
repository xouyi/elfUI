/** A suggestion: plain text, or an object with a `label` (or any shape together with `getLabel`). */
export type AutocompleteSuggestion = string | Record<string, unknown>

/** Text of a suggestion: the string itself, or the `label`, `value` or `name` field of an object. */
export function suggestionLabel(suggestion: AutocompleteSuggestion): string {
  if (typeof suggestion === 'string')
    return suggestion
  return String(suggestion.label ?? suggestion.value ?? suggestion.name ?? '')
}

/** Group heading of an object suggestion (`group` field), or `undefined`. */
export function suggestionGroup(suggestion: AutocompleteSuggestion): string | undefined {
  return typeof suggestion === 'string' || suggestion.group === undefined ? undefined : String(suggestion.group)
}
