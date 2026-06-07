const express = require("express");
const profileController = require("../controllers/profile.controller");

const router = express.Router();

router.get("/me", profileController.getMyProfile);
router.patch("/edit-profile", profileController.updateProfile);
router.get("/:userId", profileController.getUserProfile);

module.exports = router;
