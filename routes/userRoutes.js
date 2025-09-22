const { Router } = require('express');
const { register, login } = require('../controllers/userController');
const router = Router();


router.get('/register', (req, res) => {
  res.render('register', { error: null });
});


router.post('/register', register);


router.get('/login', (req, res) => {
  res.render('login', { error: null });
});


router.post('/login', login);


router.get('/logout', (req, res) => {
  res.clearCookie('auth_token'); 
  
  res.redirect('/login');
});

module.exports = router;