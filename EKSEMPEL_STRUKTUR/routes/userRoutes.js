// routes/userRoutes.js
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateUser } = require('../middleware/validation');

// Public routes
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);

// Protected routes
router.post('/', 
  authenticate,           // Check login
  validateUser,          // Validate input
  userController.createUser
);

router.put('/:id',
  authenticate,
  validateUser,
  userController.updateUser
);

// Admin only
router.delete('/:id',
  authenticate,
  authorize('admin'),
  userController.deleteUser
);

module.exports = router;