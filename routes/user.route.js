const erpress= require("express");
const { signup, signin } = require("../controllers/user.controller");
const router = erpress.Router();

router.post("/register",signup);
router.post("/signin",signin);

module.exports = router;