const express = require('express');
const cors = require('cors');
const multer = require('multer');
const storage = multer.diskStorage({
    destination: (res, file, cb) => {
        cb(null, 'upload')
    },
    filename: (res, file, cb) => {
        const filename = `${Date.now()}-${file.originalname}`;
        cb(null, filename)
    }
})
const upload = multer({ storage }); 

const app = express();

const port = 3000;
app.use(cors());

app.post('/upload', upload.single('test'), (req, res) => {
    res.json({message: "API OK"});
})

app.listen(port , () => {
    console.log('API Server Strat');
})