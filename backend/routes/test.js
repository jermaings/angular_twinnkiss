const express = require("express");
checkAuth = require("../middleware/check-auth")
testControllers = require("../controllers/test");

const router = express.Router();

router.put(
    "",
    testControllers.testingRouting
)

module.exports = router;