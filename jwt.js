const jwt = require('jsonwebtoken');

const jwtAuthMiddleware = (req, res, next) => {
  
  //first check request header has authorization or not 
  const authorization = req.haeders.authorization
  if (!authorization) return res.status(401).json({ error: "Token Not found" });

  //Extract the jwt token from the request headers
  const token = req.headers.authorization.split(' ')[1];
  if (!token) return res.status(401).json({ errir: 'unauthorized' });

  try {
    //verfiy the JWT token 
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //Attach user information to the request object
    req.user = decoded
    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: 'Invalid token' });
  }
}