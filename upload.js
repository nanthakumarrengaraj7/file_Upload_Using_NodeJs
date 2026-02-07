const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

let fileSize = 5 * 1024 * 1024;

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './uploads')
    },
    filename: (req, file, cb) => {
        const extention = path.extname(file.originalname);
        // const dateWithExtension = `${Date.now()}-${Math.round(Math.random() * 1e9)}-${extention}`
        const dateWithExtension = `${uuidv4()}-${extention}`
        cb(null, dateWithExtension);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|pdf|png/;
    const isAllowed = allowedTypes.test(file.mimetype);

    if (isAllowed) {
        cb(null, true);
    } else {
        cb(new Error("Only JPEG,JPG,PNG or PDF files are allowed"), false)
    }
}

exports.upload = multer({
    storage: storage,
    limits: {
        fileSize: fileSize
    },
    fileFilter: fileFilter
})