const router = require('express').Router();
const { auth } = require('../middleware/auth');
const ctrl = require('../controllers/messageController');

router.post('/', auth, ctrl.sendMessage);
router.get('/conversations', auth, ctrl.getConversations);
router.get('/:userId', auth, ctrl.getMessagesWith);

module.exports = router;
