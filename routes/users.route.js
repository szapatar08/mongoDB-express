const express = require("express");
const router = express.Router();
const {
  getUsers,
  getUser,
  postUsers,
  updateUsers,
  deleteUsers,
} = require("../controllers/users.controller.js");

router.get("/", getUsers);
router.get("/:id", getUser);

router.post("/", postUsers);

router.patch("/:id", updateUsers);

router.delete("/:id", deleteUsers);

module.exports = router;
