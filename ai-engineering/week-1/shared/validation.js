// Small helpers shared by every assignment.

// True only for strings that still have content after trimming spaces.
export function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

// Returns the names of the fields that are missing or blank.
export function findBlankFields(body, fieldNames) {
  return fieldNames.filter((name) => !isNonEmptyString(body[name]));
}
