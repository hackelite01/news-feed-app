const jwt = require("jsonwebtoken");
const { Constants } = require("../constants");

module.exports = {
  // Middleware for authentication of the user token.
  authenticateToken: (req, res, next) => {
    // Get the desired format of token from request headers.
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
    // No token means not Authorized!!
    if (token == null) {
      console.log("No token provided");
      return res.status(401).json({ error: "No token provided" });
    }

    // If verified, proceed with the request..
    jwt.verify(token, Constants.secretKey, (err, user) => {
      if (err) {
        console.log("Token verification failed:", err.message);
        return res.status(403).json({ error: "Invalid or expired token" });
      }
      req.user = user;
      next();
    });
  },
};
