const express = require('express');
const app = express();
const cors = require('cors');
const dotenv = require('dotenv').config();
const path = require('path');
const multer = require('multer');
const { upload } = require('./upload');

const folderLocation = path.join(__dirname, 'uploads');
app.use("/uploads", express.static(folderLocation))

// const upload = multer({ dest: 'uploads/' })

// single File Upload
app.post('/upload/file', upload.single("image"), (req, res) => {
    return res.json({ message: 'File Uploaded Successfully', data: req.file })
})

app.post('/upload/files', upload.array("images", 10), (req, res) => {
    return res.json({ message: 'File Uploaded Successfully', data: req.files })
})

app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        switch (err.code) {
            case 'LIMIT_FILE_SIZE':
                return res.status(400).send("Error: File to Large! Maximum size is 5MB");
            default:
                return res.status(400).send(`${err.message}`)
        }
    } else {
        return res.status(400).json({ error: err.message })
    }
})

app.listen(process.env.PORT, () => {
    console.log(`App listning on the port ${process.env.PORT}`)
})

