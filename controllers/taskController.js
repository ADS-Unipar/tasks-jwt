const Task = require('../models/Task');
const User = require('../models/User');

const list = async (req, res) => {
  try {
    const tasks = await Task.findAll({
      where: { user_id: req.user.id },
      include: User,
    });
    res.render('tasks', { tasks, user: req.user });
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: 'Falha ao carregar as tarefas' });
  }
};

const showNewForm = (req, res) => {
  const error = req.query.error || null;
  res.render('newTask', { error });
};

const create = async (req, res) => {
  try {
    if (!req.body.title || !req.body.description) {
      return res.redirect('/tasks/new?error=Todos%20os%20campos%20são%20obrigatórios');
    }

    await Task.create({
      ...req.body,
      user_id: req.user.id,
    });

    res.redirect('/tasks');
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: 'Falha ao criar a tarefa' });
  }
};

const showEditForm = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });

    if (!task) {
      return res.status(404).send('Tarefa não encontrada');
    }

    res.render('editTask', { task });
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: 'Falha ao carregar o formulário de edição' });
  }
};

const update = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });

    if (!task) {
      return res.status(404).send('Tarefa não encontrada');
    }

    await task.update(req.body);

    res.redirect('/tasks');
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: 'Falha ao atualizar a tarefa' });
  }
};

const completeTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });

    if (!task) {
      return res.status(404).send('Tarefa não encontrada');
    }

    await task.update({ completed: true });

    res.redirect('/tasks');
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: 'Falha ao completar a tarefa' });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });

    if (!task) {
      return res.status(404).send('Tarefa não encontrada');
    }

    await task.destroy();

    res.redirect('/tasks');
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: 'Falha ao excluir a tarefa' });
  }
};

module.exports = {
  list,
  showNewForm,
  create,
  showEditForm,
  update,
  completeTask,
  deleteTask,
};