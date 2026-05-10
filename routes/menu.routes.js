const express = require("express");
const router = express.Router();

const {
  listMenuItems,
  getMenuItem,
  createMenuItem,
  replaceMenuItem,
  updateMenuItem,
  deleteMenuItem,
} = require("../controllers/menu.controller");

router.get("/", listMenuItems);
router.get("/:id", getMenuItem);
router.post("/", createMenuItem);
router.put("/:id", replaceMenuItem);
router.patch("/:id", updateMenuItem);
router.delete("/:id", deleteMenuItem);

module.exports = router;
