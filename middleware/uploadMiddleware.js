const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, next) => {
    next(null, 'public/uploads');
  },
  filename: (req, file, next) => {
    const uniqueFileName = file.fieldname + '-' + Date.now();
    const ext = path.extname(file.originalname);
    next(null, uniqueFileName + ext);
  }
});

const upload = multer({ storage });

module.exports = { upload };
