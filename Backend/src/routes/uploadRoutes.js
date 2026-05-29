const express = require("express");

const router = express.Router();

const multer = require("multer");

const cloudinary =
  require("../config/cloudinary");

const {
  CloudinaryStorage,
} = require("multer-storage-cloudinary");

const {
  uploadTrip,
  getHistory,
} = require("../controllers/uploadController");

const authMiddleware =
  require("../middlewares/authMiddleware");


// CLOUDINARY STORAGE

const storage = new CloudinaryStorage({

  cloudinary,

  params: {

    folder: "tripai-documents",

    resource_type: "auto",

  },

});

const upload = multer({
  storage,
});


// UPLOAD
router.post(
  "/",
  authMiddleware,
  upload.array("documents", 5),
  uploadTrip
);


// HISTORY
router.get(
  "/my-documents",
  authMiddleware,
  getHistory
);

module.exports = router;