const User = require("../models/User");
const bcrypt = require("bcrypt");
const { generateToken } = require('../middlewares/authMiddleware');


const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    
    if (!username || username.trim().length < 3) {
      return res.render('login', { error: 'O nome de usuário deve ter pelo menos 3 caracteres.' });
    }
    if (!password || password.trim().length < 4) {
      return res.render('login', { error: 'A senha deve ter pelo menos 4 caracteres.' });
    }

    
    const user = await User.findOne({ where: { username } });
    if (!user) {
      return res.render('login', { error: 'Usuário não encontrado. Verifique e tente novamente.' });
    }

   
    const passwordIsValid = bcrypt.compareSync(password, user.password);
    if (!passwordIsValid) {
      return res.render('login', { error: 'Senha incorreta. Tente novamente.' });
    }

     const token = generateToken(user);

   
    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', 
      maxAge: 3600000, // 1 hora
    });

    
    res.redirect('/tasks');
  } catch (error) {
    console.error(error);
    res.status(500).render('login', {
      error: 'Erro interno ao tentar fazer login. Tente novamente mais tarde.',
    });
  }
};


const register = async (req, res) => {
  try {
    const { name, username, password } = req.body;

    if (!name || name.trim().length < 3) {
      return res.render('register', { error: 'O nome deve ter pelo menos 3 caracteres.' });
    }

    if (!username || username.trim().length < 3) {
      return res.render('register', { error: 'O nome de usuário deve ter pelo menos 3 caracteres.' });
    }

    if (!password || password.trim().length < 4) {
      return res.render('register', { error: 'A senha deve ter pelo menos 4 caracteres.' });
    }

     const userExists = await User.findOne({ where: { username } });
    if (userExists) {
      return res.render('register', { error: 'Nome de usuário já está em uso.' });
    }

        const hashedPassword = await bcrypt.hash(password, 10);

       await User.create({ name, username, password: hashedPassword });

      res.redirect('/login');
  } catch (error) {
    console.error(error);
    res.render('register', { error: 'Erro interno no servidor. Tente novamente.' });
  }
};


module.exports = {
  login,
  register, 
};