import express from 'express';
// import {uploadImage} from '../controllers/imageController.js';
import multer from 'multer';
import{
    uploadImage,
    getImages,
    deleteImage
}  from '../controllers/imageController.js';

const router=express.Router();
const storage=multer.memoryStorage();

const upload=multer({
    storage,
})

router.post("/upload",upload.single("image"),uploadImage);
router.get("/",getImages);
router.delete("/test", (req, res) => {
  console.log("DELETE TEST HIT");
  res.send("working");
});
router.delete("/:id", (req, res, next) => {
  console.log("Route hit:", req.params.id);
  next();
}, deleteImage);
export default router;
