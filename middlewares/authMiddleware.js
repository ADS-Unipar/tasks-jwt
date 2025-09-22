const jwt = require('jsonwebtoken');
require('dotenv').config();

const generateToken = (user) => {
  const payload = {
    id: user.id,
    username: user.username,
    name: user.name,
  };

  // Gera o token com um tempo de expiração de 1 hora
  return jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: '1h' });
};

const authMiddleware = (req, res, next) => {
    let token = req.cookies.auth_token;

   if (!token) {
    const authHeader = req.headers['authorization'];
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1]; 
    }
  }

 
  if (!token) {
    return res.status(401).send({ error: 'No token provided' });
  }

  
  jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).send({ error: 'Invalid or expired token' });
    }

   
    req.user = decoded;
    next(); 
  });
};

module.exports = {
  generateToken,
  authMiddleware,
};