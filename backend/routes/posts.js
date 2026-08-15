const router = require('express').Router();
const multer = require('multer');
const { auth } = require('../middleware/auth');
const ctrl = require('../controllers/postController');
const commentCtrl = require('../controllers/commentController');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.get ('/',         ctrl.getPosts);
router.get ('/my',  auth, ctrl.getMyPosts);
router.get ('/:id',      ctrl.getPostById);
// Comments
router.get('/:id/comments', commentCtrl.getComments);
router.post('/:id/comments', auth, commentCtrl.addComment);
router.delete('/:postId/comments/:commentId', auth, commentCtrl.deleteComment);
router.post('/',    auth, upload.array('images', 5), ctrl.createPost);
router.put('/:id', auth, upload.array('images', 5), ctrl.updatePost)
router.delete('/:id', auth, ctrl.deletePost);

module.exports = router;