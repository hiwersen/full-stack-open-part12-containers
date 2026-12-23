const express = require("express");
const router = express.Router();
const redis = require("../redis");

/* GET usage metadata. */
router.get("/", async (_req, res) => {
  const added_todos = Number(await redis.get("todos"));

  res.send({
    added_todos,
  });
});

module.exports = router;
