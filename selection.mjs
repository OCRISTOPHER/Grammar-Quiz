export const DAILY_QUESTION_COUNT = 20;

export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getPreviousDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const previous = new Date(year, month - 1, day - 1);
  return getLocalDateKey(previous);
}

function hashSeed(value) {
  let hash = 2166136261;
  for (const character of value) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededShuffle(items, seed) {
  const result = [...items];
  let value = hashSeed(seed) || 1;
  for (let index = result.length - 1; index > 0; index -= 1) {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    const swapIndex = value % (index + 1);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function createBatch(questions, topics, dateKey, mode, limit) {
  const groups = topics.map(({ id }) => ({
    id,
    questions: seededShuffle(
      questions.filter((question) => (question.mode ?? "practice") === mode && question.topic === id),
      `${mode}:${id}`,
    ),
  })).filter(({ questions: group }) => group.length);
  if (!groups.length || limit <= 0) return [];

  const dayIndex = Math.floor(Date.parse(`${dateKey}T00:00:00Z`) / 86400000);
  const baseAllocation = Math.floor(limit / groups.length);
  const remainder = limit % groups.length;
  const selected = [];
  groups.forEach(({ questions: group }, groupIndex) => {
    const allocation = Math.min(group.length, baseAllocation + (groupIndex < remainder ? 1 : 0));
    const offset = (dayIndex * allocation) % group.length;
    for (let index = 0; index < allocation; index += 1) {
      selected.push(group[(offset + index) % group.length]);
    }
  });
  return selected;
}

export function selectDailyQuestions(questions, topics, { date = new Date(), mode = "practice", limit = DAILY_QUESTION_COUNT } = {}) {
  const dateKey = typeof date === "string" ? date : getLocalDateKey(date);
  return createBatch(questions, topics, dateKey, mode, limit);
}

export function selectDeterministically(items, seed) {
  return seededShuffle(items, seed);
}