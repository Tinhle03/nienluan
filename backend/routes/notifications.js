const router = require('express').Router();
const { auth } = require('../middleware/auth');
const ctrl = require('../controllers/notificationController');

router.get('/', auth, ctrl.getNotifications);
router.get('/count', auth, ctrl.getUnreadCount);
router.put('/:id/read', auth, ctrl.markRead);
router.put('/mark-messages/:userId', auth, ctrl.markMessagesFromUserRead);
router.put('/mark-post/:postId', auth, ctrl.markPostCommentsRead);

module.exports = router;
