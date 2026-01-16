const Checkin = require("../models/Checkin");
const { calculateStress } = require("../services/stressEngine");

exports.createCheckin = (req, res) => {
  const {
    user_id,
    goals,
    activity_minutes,
    answers
  } = req.body;

  if (!user_id) {
    return res.status(400).json({ message: "User ID is required" });
  }

  // v2: stress is calculated from questionnaire answers (no manual input)
  // v1 fallback still works if older UI sends mood/stress_level_input.
  const result = calculateStress({
    activity_minutes,
    answers,
    // fallback fields for backward compatibility
    mood: req.body.mood,
    stress_level_input: req.body.stress_level_input
  });

  Checkin.createCheckin(
    {
      user_id,
      mood: req.body.mood || null,
      goals: JSON.stringify(goals),
      stress_level_input: req.body.stress_level_input || null,
      answers: answers ? JSON.stringify(answers) : null,
      activity_minutes,
      stress_score: result.stress_score,
      stress_result: result.stress_result
    },
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Error saving check-in" });
      }

      res.status(201).json({
        message: "Check-in saved",
        result
      });
    }
  );
};

exports.getCheckins = (req, res) => {
  const userId = req.params.userId;

  Checkin.getCheckinsByUser(userId, (err, rows) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching check-ins" });
    }

    res.json({
      checkins: rows
    });
  });
};

exports.deleteCheckin = (req, res) => {
  const checkinId = req.params.id;

  Checkin.deleteCheckin(checkinId, (err) => {
    if (err) {
      return res.status(500).json({ message: "Error deleting check-in" });
    }

    res.json({ message: "Check-in deleted successfully" });
  });
};


