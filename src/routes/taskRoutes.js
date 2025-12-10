const express = require('express');
const router = express.Router();
const { authRequired } = require('../middleware/authMiddleware');
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

router.use(authRequired); // all routes below are protected

router.post('/', createTask);       // POST /api/tasks
router.get('/', getTasks);         // GET /api/tasks
router.get('/:id', getTaskById);   // GET /api/tasks/:id
router.put('/:id', updateTask);    // PUT /api/tasks/:id
router.delete('/:id', deleteTask); // DELETE /api/tasks/:id

module.exports = router;
