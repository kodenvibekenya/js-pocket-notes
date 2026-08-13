const STORAGE_KEY = "kode-n-vibe-pocket-notes-v1";

export function loadNotes(storage = window.localStorage) {
  // TODO: Read STORAGE_KEY, parse JSON in a try block, and return an array.
  // Missing or malformed data should return [].
  return [];
}

export function saveNotes(notes, storage = window.localStorage) {
  // TODO: JSON.stringify notes and store them. Return true on success
  // and false if storage throws.
  return false;
}
