const express = require("express");
const router = express.Router();
const checkinController = require("../controllers/checkinController");

router.post("/checkin", checkinController.createCheckin);

router.get("/checkins/:userId", checkinController.getCheckins);

router.delete("/checkin/:id", checkinController.deleteCheckin);


module.exports = router;
