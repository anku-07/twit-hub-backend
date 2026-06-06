const express = require("express");
const postController = require("../controllers/post.controller");

const router = express.Router();

router.get("/", postController.getAllPosts);
router.post("/create", postController.createPost);
router.patch("/:id", postController.updatePost);
router.get("/my-posts", postController.getMyPosts);
router.post("/:id/like", postController.toggleLike);

module.exports = router;
