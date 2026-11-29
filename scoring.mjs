export const pointValues = Object.freeze({ word: 100, mistake: -10, hint: -25, perfectHint: 50 });

export function pointsForMove({ completedWords, wrong, hint, clearedWithoutHints }) {
  return completedWords * pointValues.word
    + (wrong ? pointValues.mistake : 0)
    + (hint ? pointValues.hint : 0)
    + (clearedWithoutHints ? pointValues.perfectHint : 0);
}
