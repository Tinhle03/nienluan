const router = require('express').Router();
const multer = require('multer');
const { auth } = require('../middleware/auth');
const ctrl = require('../controllers/authController');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.post('/register',         ctrl.register);
router.post('/login',            ctrl.login);
router.get ('/me',    auth,      ctrl.getMe);
router.put ('/me',    auth, upload.single('avatar'), ctrl.updateProfile);
router.put ('/change-password', auth, ctrl.changePassword);

module.exports = router;