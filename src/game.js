export const SOLUTION = 'CRANE';
export const ROWS = 6;
export const COLUMNS = 5;

// Consume exact matches first, then allocate remaining duplicate letters.
export function evaluateGuess(guess, solution = SOLUTION) {
  const result = Array(COLUMNS).fill('absent');
  const remaining = {};
  for (let i = 0; i < COLUMNS; i += 1) {
    if (guess[i] === solution[i]) result[i] = 'correct';
    else remaining[solution[i]] = (remaining[solution[i]] || 0) + 1;
  }
  for (let i = 0; i < COLUMNS; i += 1) {
    if (result[i] === 'correct') continue;
    if (remaining[guess[i]] > 0) {
      result[i] = 'present';
      remaining[guess[i]] -= 1;
    }
  }
  return result;
}

export function mergeKeyStatuses(pastGuesses, solution = SOLUTION) {
  const rank = { absent: 1, present: 2, correct: 3 };
  const statuses = {};
  pastGuesses.forEach((guess) => evaluateGuess(guess, solution).forEach((status, index) => {
    const letter = guess[index];
    if (!statuses[letter] || rank[status] > rank[statuses[letter]]) statuses[letter] = status;
  }));
  return statuses;
}
