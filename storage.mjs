export const PREFERENCES_KEY = "nanastudy:preferences:v1";

function browserStorage() {
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
}

export function readJson(key, storage = browserStorage()) {
  if (!storage) return null;
  try {
    const value = storage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export function writeJson(key, value, storage = browserStorage()) {
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function sessionStorageKey({ date, free = false, mode, topic, difficulty, type }) {
  const scope = free ? "free" : `daily:${date}`;
  return `nanastudy:session:v1:${scope}:${mode}:${topic}:${difficulty}:${type}`;
}

export function loadPreferences(storage) {
  const preferences = readJson(PREFERENCES_KEY, storage);
  return preferences && typeof preferences === "object" ? preferences : {};
}

export function savePreferences(preferences, storage) {
  return writeJson(PREFERENCES_KEY, preferences, storage);
}