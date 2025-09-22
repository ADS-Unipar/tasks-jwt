const { Router } = require('express');
const {
  list,
  create,
  showNewForm,
  showEditForm,
  update,
  completeTask,
  deleteTask
} = require('../controllers/taskController');
const { authMiddleware } = require('../middlewares/authMiddleware');

const router = Router();

router.get('/', authMiddleware, list);

router.get('/new', authMiddleware, showNewForm);

router.post('/', authMiddleware, create);

router.get('/edit/:id', authMiddleware, showEditForm);

router.post('/edit/:id', authMiddleware, update);

router.post('/complete/:id', authMiddleware, completeTask);

router.post('/delete/:id', authMiddleware, deleteTask);

module.exports = router;