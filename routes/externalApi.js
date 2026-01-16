const express = require("express");
const router = express.Router();
const externalApiController = require("../controllers/externalApiController");

router.get("/daily-quote", externalApiController.getDailyQuote);

module.exports = router;
