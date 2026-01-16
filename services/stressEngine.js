/**
 * BalanceUp Stress Engine (v2)
 *
 * Goal: user does NOT manually input "stress level".
 * Instead, the engine calculates stress via short questions (answers).
 *
 * Backward compatible:
 * - If `data.answers` is missing, it falls back to the original v1 logic
 *   (mood + stress_level_input + activity_minutes).
 */

function scoreAnswer(value, mapping, fallback = 0) {
  const v = String(value ?? "").trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(mapping, v) ? mapping[v] : fallback;
}

function scoreActivity(activityMinutes) {
  const m = Number(activityMinutes);
  if (!Number.isFinite(m)) return 0;
  if (m < 30) return 2;
  if (m < 60) return 1;
  return 0;
}

function calculateStressV2(data) {
  const answers = data.answers || {};

  // 6 short questions, 0-2 points each
  const breakdown = {
    sleep_quality: scoreAnswer(answers.sleep_quality, { good: 0, ok: 1, poor: 2 }),
    overwhelmed: scoreAnswer(answers.overwhelmed, { no: 0, sometimes: 1, often: 2 }),
    irritability: scoreAnswer(answers.irritability, { low: 0, medium: 1, high: 2 }),
    focus: scoreAnswer(answers.focus, { good: 0, sometimes: 1, hard: 2 }),
    physical: scoreAnswer(answers.physical, { none: 0, mild: 1, strong: 2 }),
    // inverse (less support => more stress)
    support: scoreAnswer(answers.support, { strong: 0, some: 1, none: 2 }),
    activity: scoreActivity(data.activity_minutes)
  };

  const score = Object.values(breakdown).reduce((a, b) => a + b, 0);

  // Max score = 14
  let level = "LOW";
  let recommendation = "Keep up the good balance!";

  if (score >= 9) {
    level = "HIGH";
    recommendation = "Pause for 10 minutes, breathe slowly, and do light movement. Consider reducing tasks for today.";
  } else if (score >= 5) {
    level = "MEDIUM";
    recommendation = "Try a short walk, drink water, and break your tasks into small steps.";
  }

  return {
    stress_score: score,
    stress_result: level,
    recommendation,
    breakdown
  };
}

function calculateStressV1(data) {
  let score = 0;

  // mood
  if (data.mood === "bad") score += 2;
  if (data.mood === "neutral") score += 1;

  // stress level input
  if (data.stress_level_input === "high") score += 2;
  if (data.stress_level_input === "medium") score += 1;

  // activity
  score += scoreActivity(data.activity_minutes);

  let level = "LOW";
  let recommendation = "Keep up the good balance!";

  if (score >= 4) {
    level = "HIGH";
    recommendation = "Take a break and do light physical activity.";
  } else if (score >= 2) {
    level = "MEDIUM";
    recommendation = "Try a short walk or stretching.";
  }

  return {
    stress_score: score,
    stress_result: level,
    recommendation
  };
}

function calculateStress(data) {
  if (data && data.answers && typeof data.answers === "object") {
    return calculateStressV2(data);
  }
  return calculateStressV1(data || {});
}

module.exports = { calculateStress };
