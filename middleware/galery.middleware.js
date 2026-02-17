const multer = require("multer")
const path = require("path")

const storage = multer.diskStorage({
  destination: "./upload/image",
  filename: (req, file, cb) => {
    const uniqueName = file.fieldname + Date.now()
    const ext = path.extname(file.originalname)
    cb(null, uniqueName + ext)
  },
});

const upload = multer({ storage })

module.exports = upload