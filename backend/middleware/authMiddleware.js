const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  try {
    const token = req.header("Authorization");

    if (!token) {
      return res.status(401).json({ msg: "No token, access denied" });
    }

    // remove "Bearer "
    const verifiedToken = token.replace("Bearer ", "");

    const decoded = jwt.verify(verifiedToken, process.env.JWT_SECRET);

    req.user = decoded; // attach user info

    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};