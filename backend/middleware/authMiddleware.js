const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

  if (!token) return res.status(401).json({ error: "Access denied" });

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    req.user = user; // store user info in request
    next(); // allow request to proceed
  } catch (err) {
    res.status(403).json({ error: "Invalid token" });
  }
}

module.exports = authenticateToken;