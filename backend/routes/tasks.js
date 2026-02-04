const express = require('express');
const { body } = require('express-validator');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { protect, authorize } = require('../middleware/auth');
const handleValidationErrors = require('../middleware/validation');

const router = express.Router();

router.use(protect);

router.get('/', getTasks);

router.get('/:id', getTask);

router.post(
  '/',
  [
    body('title', 'Title is required').not().isEmpty().trim().isLength({ max: 100 }),
    body('description', 'Description is required').not().isEmpty().trim().isLength({ max: 500 }),
    body('status').optional().isIn(['pending', 'in-progress', 'completed']),
    body('priority').optional().isIn(['low', 'medium', 'high'])
  ],
  handleValidationErrors,
  createTask
);

router.put(
  '/:id',
  [
    body('title').optional().not().isEmpty().trim().isLength({ max: 100 }),
    body('description').optional().not().isEmpty().trim().isLength({ max: 500 }),
    body('status').optional().isIn(['pending', 'in-progress', 'completed']),
    body('priority').optional().isIn(['low', 'medium', 'high'])
  ],
  handleValidationErrors,
  updateTask
);

router.delete('/:id', authorize('admin'), deleteTask);

module.exports = router;
