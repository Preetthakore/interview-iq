const User = require("../models/User.model.js");
const genToken = require("../config/token.js");

const googleAuth = async (req, res) => {
    try {
        const { name, email } = req.body;

        let user = await User.findOne({ email });

        if (!user) {
            user = await User.create({ name, email });
        }

        let token = await genToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json(user); // ⚠️ also fixed: "return" was on its own line

    } catch (error) {
        res.status(500).json({ message: "Google authentication failed", error: error.message });
    }
};

const logOut = async (req, res) => {
    try {
        res.clearCookie("token"); // ⚠️ also fixed: no "await" needed here
        res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
        res.status(500).json({ message: "Logout failed", error: error.message });
    }
};

module.exports = { googleAuth, logOut };