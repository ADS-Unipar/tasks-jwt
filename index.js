const express = require('express');
const path = require('path');
const db = require('./db'); 
const cookieParser = require('cookie-parser');
const cors = require('cors'); 
require('dotenv').config();  

const app = express();
const port = process.env.PORT || 3000;


console.log('SECRET_KEY:', process.env.SECRET_KEY);  


db.sync({ force: false, alter: true, logging: console.log })
  .then(() => {
    console.log('Database synchronized');
  })
  .catch((err) => {
    console.error('Error synchronizing the database:', err);
  });


app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,  
}));

// Configurações do Express
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.use(cookieParser());

// Roteamento para páginas de login e registro (frontend)
app.use('/', require('./routes/userRoutes'));  

// Rota para tarefas
app.use('/tasks', require('./routes/taskRoutes')); 

// Rota para renderizar as tarefas na página principal
app.get('/', (req, res) => {
  
  if (req.cookies.auth_token) {
    return res.redirect('/tasks');
  }

  // Caso o usuário não esteja autenticado, redireciona para o login
  return res.redirect('/login');
});

// Inicia o servidor
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});