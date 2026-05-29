const express = require("express");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

const {
    registerUser,
    loginUser,
} = require("../controllers/authController");

router.get(
    "/me",
    protect,
    async (req, res) => {
        res.status(200).json(req.user);
    }
);

// REGISTER
router.post("/register", registerUser);

// LOGIN
router.post("/login", loginUser);


module.exports = router;