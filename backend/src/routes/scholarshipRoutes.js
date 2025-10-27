const express = require("express");
const router = express.Router();
const { searchScholarships } = require("../controllers/scholarshipController");

router.get("/search", searchScholarships);

module.exports = router;
