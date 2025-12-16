// routes/task.route.js
const express = require("express");
const router = express.Router();

const controller = require("../controllers/task.controller");

// [GET] /api/v1/task
router.get("/", controller.index);

// [GET] /api/v1/tasks/detail/:id
router.get("/detail/:id", controller.detail);

router.patch("/change-status/:id", controller.changeStatus);

router.patch("/change-multi", controller.changeMulti);

router.post("/create", controller.create);

router.patch("/edit/:id", controller.edit);

router.delete("/delete/:id", controller.delete);

module.exports = router;
