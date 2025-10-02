// src/utils/scoring.js

/**
 * Calculates the score for a candidate's answers.
 * @param {Array} answers - Array of answer objects { question, difficulty, answer }
 * @param {Object} pointsPerDifficulty - Optional: points per difficulty level
 * @returns {number} totalScore
 */
export const calculateScore = (answers, pointsPerDifficulty = { Easy: 5, Medium: 10, Hard: 15 }) => {
  if (!answers || !answers.length) return 0;

  return answers.reduce((total, ans) => {
    if (!ans.answer || ans.answer === "(No answer)") return total;
    const points = pointsPerDifficulty[ans.difficulty] || 0;
    return total + points;
  }, 0);
};

/**
 * Generates a simple summary for the candidate.
 * @param {Array} answers - Array of answer objects
 * @param {number} score - Total score
 * @returns {string} summary
 */
export const generateSummary = (answers, score) => {
  const answeredCount = answers.filter((a) => a.answer && a.answer !== "(No answer)").length;
  return `Candidate answered ${answeredCount} out of ${answers.length} questions. Total Score: ${score}`;
};
