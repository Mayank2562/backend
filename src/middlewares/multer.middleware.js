import multer from "multer";
import crypto from "crypto";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/temp')
    },
    filename: function (req, file, cb) {
            cb(null, file.originalname) // stay for short time so maybe no issue of multiple same names
    }
})

export const upload = multer({ 
    storage,
})